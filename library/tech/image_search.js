#!/usr/bin/env node
/**
 * image_search.js — Automātiska foto meklēšana no Pexels
 *
 * Lietošana:
 *   node library/tech/image_search.js "microgreens organic"
 *   node library/tech/image_search.js "microgreens organic" --count=5
 *   node library/tech/image_search.js "microgreens organic" --orientation=landscape
 *
 * F5 integrācija:
 *   Izsauc ar blueprint.tags + style tagi → atdod URL sarakstu → direktors izvēlas
 */

const API_KEY = process.env.PEXELS_API_KEY || "IEVIETO_ŠEIT";
const BASE_URL = "https://api.pexels.com/v1/search";

// Argumenti
const args = process.argv.slice(2);
const query = args.filter(a => !a.startsWith("--")).join(" ");
const count = parseInt(args.find(a => a.startsWith("--count="))?.split("=")[1] || "5");
const orientation = args.find(a => a.startsWith("--orientation="))?.split("=")[1] || "landscape";

if (!query) {
  console.error("❌  Nav meklēšanas vaicājuma. Piemērs: node image_search.js \"microgreens organic\"");
  process.exit(1);
}

if (API_KEY === "IEVIETO_ŠEIT") {
  console.error("❌  PEXELS_API_KEY nav iestatīts.");
  console.error("    Palaid: export PEXELS_API_KEY=tava_atslēga");
  console.error("    Vai rediģē šo failu un ievieto API_KEY mainīgajā.");
  process.exit(1);
}

async function search(query, count, orientation) {
  const url = `${BASE_URL}?query=${encodeURIComponent(query)}&per_page=${count}&orientation=${orientation}`;

  const res = await fetch(url, {
    headers: { Authorization: API_KEY }
  });

  if (!res.ok) {
    throw new Error(`Pexels API kļūda: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();

  if (!data.photos?.length) {
    console.log(`⚠️  Nav rezultātu vaicājumam: "${query}"`);
    return;
  }

  console.log(`\n🔍 Vaicājums: "${query}" | ${data.photos.length} rezultāti\n`);
  console.log("─".repeat(60));

  data.photos.forEach((photo, i) => {
    console.log(`\n[${i + 1}] ${photo.photographer}`);
    console.log(`    Izmērs:  ${photo.width} × ${photo.height}px`);
    console.log(`    Krāsa:   ${photo.avg_color}`);
    console.log(`    Pexels:  ${photo.url}`);
    console.log(`    ──`);
    console.log(`    Original: ${photo.src.original}`);
    console.log(`    Large:    ${photo.src.large2x}`);
    console.log(`    Medium:   ${photo.src.medium}`);
    console.log(`    ──`);
    console.log(`    HTML:    <img src="${photo.src.large2x}" alt="${query}">`);
  });

  console.log("\n─".repeat(60));
  console.log(`\nAtribūcija (ieteicama): "Foto: Pexels.com"\n`);
}

search(query, count, orientation).catch(err => {
  console.error("❌ Kļūda:", err.message);
  process.exit(1);
});
