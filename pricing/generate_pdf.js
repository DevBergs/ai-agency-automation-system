#!/usr/bin/env node
/**
 * generate_pdf.js — Proposal PDF Generator
 * AI_OS 2.0 — Pricing & Proposal System
 *
 * Usage:
 *   node pricing/generate_pdf.js ~/Documents/Web/[slug]/[slug]-proposal.json
 *
 * Output:
 *   ~/Documents/Web/[slug]/[slug]-proposal.pdf
 *
 * Requirements:
 *   npm install puppeteer   (one-time, in AI_OS_2.0 directory)
 */

'use strict';

const fs   = require('fs');
const path = require('path');

// ─── 1. ARGUMENTS ─────────────────────────────────────────────────────────────

const proposalPath = process.argv[2];

if (!proposalPath) {
  console.error('Kļūda: nav norādīts ceļš uz proposal.json');
  console.error('Lietošana: node pricing/generate_pdf.js ~/Documents/Web/[slug]/[slug]-proposal.json');
  process.exit(1);
}

const resolvedProposalPath = path.resolve(proposalPath);

if (!fs.existsSync(resolvedProposalPath)) {
  console.error(`Kļūda: fails nav atrasts — ${resolvedProposalPath}`);
  process.exit(1);
}

// ─── 2. LOAD DATA ─────────────────────────────────────────────────────────────

let proposal;
try {
  proposal = JSON.parse(fs.readFileSync(resolvedProposalPath, 'utf8'));
} catch (e) {
  console.error(`Kļūda lasot proposal.json: ${e.message}`);
  process.exit(1);
}

// Try to also load blueprint.json for extra tech fields
const proposalDir  = path.dirname(resolvedProposalPath);
const slug         = proposal.PROJECT_META?.slug || '';
const blueprintPath = path.join(proposalDir, 'blueprint.json');
let blueprint = {};
if (fs.existsSync(blueprintPath)) {
  try { blueprint = JSON.parse(fs.readFileSync(blueprintPath, 'utf8')); } catch (_) {}
}

// ─── 3. LOAD TEMPLATE ─────────────────────────────────────────────────────────

const templatePath = path.join(__dirname, 'proposal_template.html');
if (!fs.existsSync(templatePath)) {
  console.error(`Kļūda: nav atrasts templāts — ${templatePath}`);
  process.exit(1);
}

let html = fs.readFileSync(templatePath, 'utf8');

// ─── 4. HELPERS ───────────────────────────────────────────────────────────────

function esc(str) {
  if (str == null) return '—';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmt(num) {
  if (num == null) return '—';
  return Number(num).toLocaleString('lv-LV');
}

function fmtDate(isoStr) {
  if (!isoStr) return '—';
  const d = new Date(isoStr);
  if (isNaN(d)) return esc(isoStr);
  return d.toLocaleDateString('lv-LV', { year: 'numeric', month: 'long', day: 'numeric' });
}

// ─── 5. EXTRACT FIELDS ────────────────────────────────────────────────────────

const meta     = proposal.PROJECT_META     || {};
const client   = proposal.CLIENT_INFO      || {};
const scope    = proposal.SCOPE_ANALYSIS   || {};
const pricing  = proposal.PRICING_BREAKDOWN || {};
const content  = proposal.PROPOSAL_CONTENT || {};

// Blueprint extras (optional)
const tech     = blueprint.TECH_REQUIREMENTS || {};
const bp_meta  = blueprint.PROJECT_META      || {};
const bp_ec    = blueprint.ECOMMERCE_CONFIG  || {};
const bp_goal  = blueprint.GOAL_MODEL        || {};
const bp_target = blueprint.TARGET_PROFILE   || {};

// ─── 6. PLATFORM LABEL ────────────────────────────────────────────────────────

const platformMap = {
  nextjs_react : 'Next.js / React',
  shopify      : 'Shopify',
  wordpress    : 'WordPress',
  webflow      : 'Webflow',
  wix          : 'Wix',
  custom       : 'Custom izstrāde',
};

const platformKey  = tech.platform || '';
const platformLabel = platformMap[platformKey] || esc(platformKey) || '—';

// ─── 7. BUILD INCLUDED / EXCLUDED LISTS ───────────────────────────────────────

function buildList(items, cls) {
  if (!Array.isArray(items) || items.length === 0) return `<li>—</li>`;
  return items.map(item => `<li>${esc(item)}</li>`).join('\n        ');
}

const includedHtml = buildList(content.what_is_included, 'check');
const excludedHtml = buildList(content.what_is_excluded, 'cross');

// ─── 8. SCOPE FACTORS TABLE ROWS ──────────────────────────────────────────────

function buildScopeRows(factors) {
  if (!Array.isArray(factors) || factors.length === 0) {
    return `<tr><td colspan="3" style="color:var(--text-2); font-style:italic;">Nav sarežģītības faktoru</td></tr>`;
  }
  return factors.map(f => `
      <tr>
        <td>${esc(f)}</td>
        <td><span class="badge">Aktīvs</span></td>
        <td>+pts</td>
      </tr>`).join('');
}

const scopeRowsHtml = buildScopeRows(scope.complexity_factors);

// ─── 9. ADDON LINES ───────────────────────────────────────────────────────────

function buildAddonLines(addons) {
  if (!Array.isArray(addons) || addons.length === 0) return '';
  return addons.map(a => `
  <div class="price-line">
    <span class="price-line-label">+ ${esc(a.item)}</span>
    <span class="price-line-value">${fmt(a.price)} €</span>
  </div>`).join('');
}

const addonLinesHtml = buildAddonLines(pricing.addons);

// ─── 10. MULTIPLIER LINES ─────────────────────────────────────────────────────

function buildMultiplierLines(multipliers) {
  if (!Array.isArray(multipliers) || multipliers.length === 0) return '';
  return multipliers.map(m => `
  <div class="price-multiplier">
    <span>× ${esc(m.name)}</span>
    <span>×${Number(m.factor).toFixed(2)}</span>
  </div>`).join('');
}

const multiplierLinesHtml = buildMultiplierLines(pricing.multipliers);

// ─── 11. TECH FIELDS ──────────────────────────────────────────────────────────

function techVal(val) {
  if (!val || val === '' || val === 'nav' || val === 'none') return '—';
  if (Array.isArray(val)) return val.length ? val.join(', ') : '—';
  return esc(String(val));
}

const hostingLabel = (() => {
  const h = tech.hosting || tech.platform || '';
  if (h.includes('vercel'))   return 'Vercel';
  if (h.includes('netlify'))  return 'Netlify';
  if (h.includes('shopify'))  return 'Shopify Hosting (iekļauts)';
  if (h.includes('siteground')) return 'SiteGround';
  if (h.includes('wordpress')) return 'Jebkurš WordPress hostings';
  if (h.includes('webflow'))  return 'Webflow Hosting';
  return techVal(tech.hosting) !== '—' ? techVal(tech.hosting) : 'Pēc vienošanās';
})();

const cmsLabel = (() => {
  if (platformKey === 'shopify')   return 'Shopify Admin';
  if (platformKey === 'wordpress') return 'WordPress Admin';
  if (platformKey === 'webflow')   return 'Webflow CMS';
  if (platformKey === 'nextjs_react') return 'Headless CMS (pēc vajadzības)';
  return '—';
})();

const ecommerceTech = (() => {
  if (!bp_ec._active) return '—';
  if (platformKey === 'shopify')      return 'Shopify E-commerce';
  if (platformKey === 'nextjs_react') return 'Custom E-commerce (Stripe)';
  if (platformKey === 'wordpress')    return 'WooCommerce';
  return 'E-commerce modulis';
})();

const paymentMethods = (() => {
  const pm = bp_ec.payment_methods;
  if (Array.isArray(pm) && pm.length) return pm.join(', ');
  if (bp_ec._active) return 'Stripe / banku pārskaitījums';
  return '—';
})();

const integrationsLabel = techVal(tech.existing_systems);

const analyticsLabel = techVal(tech.analytics) !== '—'
  ? techVal(tech.analytics)
  : 'Google Analytics 4';

const seoLabel = 'Tehniskie meta-tagi, Open Graph, Sitemap, robots.txt, Core Web Vitals';

// PROJECT_TYPE label
const projectTypeMap = {
  fizisks_produkts   : 'E-komercijas veikals',
  digitals_produkts  : 'Digitālā produkta lapa',
  pakalpojums        : 'Pakalpojumu lapa',
  saas_platforma     : 'SaaS platforma',
  apmacibas_kurss    : 'Apmācību kurss',
  portfolio          : 'Portfolio / prezentācija',
  blogs              : 'Blogs / satura portāls',
};
const projectTypeLabel = projectTypeMap[blueprint.PROJECT_TYPE] || esc(blueprint.PROJECT_TYPE) || '—';

// PROJECT_GOAL & TARGET_PROFILE
const projectGoal = (() => {
  if (typeof bp_goal === 'string') return esc(bp_goal);
  if (bp_goal.main_goal || bp_goal.goal) return esc(bp_goal.main_goal || bp_goal.goal);
  return '—';
})();

const targetProfile = (() => {
  if (typeof bp_target === 'string') return esc(bp_target);
  if (bp_target.description || bp_target.profile) return esc(bp_target.description || bp_target.profile);
  return '—';
})();

// ─── 12. REPLACE ALL PLACEHOLDERS ─────────────────────────────────────────────

const replacements = {
  '{{PROJECT_NAME}}'      : esc(meta.name),
  '{{CLIENT_NAME}}'       : esc(client.name),
  '{{CLIENT_EMAIL}}'      : esc(client.email),
  '{{PROPOSAL_DATE}}'     : fmtDate(meta.date),
  '{{VALIDITY_DATE}}'     : fmtDate(meta.validity_until),
  '{{EXECUTIVE_SUMMARY}}' : esc(content.executive_summary),
  '{{PROJECT_TYPE}}'      : projectTypeLabel,
  '{{TIER}}'              : esc(scope.tier || pricing.tier),
  '{{SCORE}}'             : esc(scope.complexity_score),
  '{{TIMELINE}}'          : esc(content.timeline),
  '{{PLATFORM}}'          : platformLabel,
  '{{PROJECT_GOAL}}'      : projectGoal,
  '{{TARGET_PROFILE}}'    : targetProfile,
  '{{INCLUDED_ITEMS}}'    : includedHtml,
  '{{EXCLUDED_ITEMS}}'    : excludedHtml,
  '{{SCOPE_FACTORS_ROWS}}': scopeRowsHtml,
  '{{TECH_OVERVIEW}}'     : esc(content.technical_stack),
  '{{HOSTING}}'           : hostingLabel,
  '{{CMS}}'               : cmsLabel,
  '{{ECOMMERCE_TECH}}'    : ecommerceTech,
  '{{PAYMENT_METHODS}}'   : paymentMethods,
  '{{SEO_SETUP}}'         : seoLabel,
  '{{ANALYTICS}}'         : analyticsLabel,
  '{{INTEGRATIONS}}'      : integrationsLabel,
  '{{BASE_PRICE}}'        : fmt(pricing.base),
  '{{ADDON_LINES}}'       : addonLinesHtml,
  '{{SUBTOTAL}}'          : fmt(pricing.subtotal),
  '{{MULTIPLIER_LINES}}'  : multiplierLinesHtml,
  '{{TOTAL}}'             : fmt(pricing.total),
  '{{PAYMENT_ADVANCE}}'   : fmt(pricing.payment_advance),
  '{{PAYMENT_DELIVERY}}'  : fmt(pricing.payment_on_delivery),
};

for (const [placeholder, value] of Object.entries(replacements)) {
  html = html.split(placeholder).join(value ?? '—');
}

// ─── 13. GENERATE PDF ─────────────────────────────────────────────────────────

async function generatePdf() {
  let puppeteer;
  try {
    puppeteer = require('puppeteer');
  } catch (e) {
    console.error('');
    console.error('Kļūda: puppeteer nav instalēts.');
    console.error('Palaid: npm install puppeteer');
    console.error('(darba mape: ' + path.join(__dirname, '..') + ')');
    console.error('');
    process.exit(1);
  }

  const outputPath = path.join(
    proposalDir,
    `${slug || path.basename(resolvedProposalPath, '-proposal.json')}-proposal.pdf`
  );

  console.log('');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('  PDF ĢENERĒŠANA — ' + (meta.name || slug));
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('  Klients  : ' + (client.name || '—'));
  console.log('  Summa    : ' + fmt(pricing.total) + ' €');
  console.log('  Derīgs   : ' + fmtDate(meta.validity_until));
  console.log('');

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const page = await browser.newPage();

    await page.setContent(html, { waitUntil: 'networkidle0' });

    await page.pdf({
      path          : outputPath,
      format        : 'A4',
      printBackground: true,
      margin        : { top: '0mm', right: '0mm', bottom: '0mm', left: '0mm' },
    });

    console.log('  ✅ PDF gatavs!');
    console.log('  📄 ' + outputPath);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('');

  } finally {
    await browser.close();
  }
}

generatePdf().catch(err => {
  console.error('PDF ģenerēšanas kļūda:', err.message);
  process.exit(1);
});
