# Page Template Library

Definē lapas slot struktūru multi-page projektiem. Katrs slots = sekcijas tips (ne konkrēts pattern kods).
Chief agent SOLIS 3 uzdevums: katram slotam izvēlēties konkrētu pattern kodu no section_patterns/.

---

## Lapu izmantošana pēc site_architecture:

| Architecture | Obligātās lapas | Opcionalās |
|-------------|-----------------|------------|
| `single_page_landing` | home | — |
| `multi_page_site` | home + contact | product/pricing/about/blog |
| `hybrid_site` | home + 2–3 content lapas | blog/docs |

---

## home_page

```
Uzdevums: galvenais ieeja — konvertē apmeklētāju
Lapas tips: standard/storytelling (6–10 slots)

SLOTS:
  S1  hero              ← obligāts, HERO COMPOSITION
  S2  social_proof_bar  ← stats vai logo bar uzreiz pēc hero
  S3  narrative         ← galvenā priekšrocība / pakalpojums
  S4  how_it_works      ← process, 3–5 soļi
  S5  feature           ← detalizētas iezīmes
  S6  proof             ← testimonials vai case studies
  S7  pricing           ← cenu plāni (ja viegli pārdodams produkts)
  S8  conversion        ← OBLIGĀTS — pēdējais CTA

Nav obligāti: S7 pricing (izlaist ja sarežģīts produkts vai B2B)
```

---

## product_page

```
Uzdevums: produkta detalizēta prezentācija — pārliecina pirkt/pieteikties
Lapas tips: standard (5–7 slots)

SLOTS:
  S1  hero              ← product_focus layout obligāts
  S2  overview          ← kas ir produkts, galvenais solījums
  S3  features          ← 3–6 galvenās iezīmes ar vizuālu
  S4  comparison        ← "salīdzinot ar alternatīvām" vai tiered variants
  S5  proof             ← testimonials vai case study
  S6  conversion        ← CTA ar cenu vai pieteikšanos

Speciālie komponenti: image/video carousel, feature toggle (tabbed), comparison table
```

---

## pricing_page

```
Uzdevums: cenu plānu skaidra prezentācija, conversion
Lapas tips: minimal (4–5 slots)

SLOTS:
  S1  pricing_hero      ← virsraksts + switcher (monthly/annual) + tagline
  S2  pricing_table     ← 2–4 plāni ar feature comparison
  S3  faq               ← cenu biežākie jautājumi
  S4  proof             ← uzticamības signāls (logos vai stats)
  S5  conversion        ← CTA vai enterprise kontakts

Komponenti: pricing_table ar highlight "popular" variant, toggle monthly/annual, feature comparison grid
Noteikums: max 4 cenu plāni vienā tabulā
```

---

## about_page

```
Uzdevums: uzticamība, komandas humanizācija, misija
Lapas tips: storytelling (5–8 slots)

SLOTS:
  S1  hero              ← minimal_center vai editorial_fullscreen (bez produktu fokusu)
  S2  mission           ← "kāpēc eksistējam" manifesto
  S3  team              ← komandas fotogalerija ar bio tekstiem
  S4  story             ← uzņēmuma hronoloģija vai stāsts
  S5  values            ← 3–5 vērtības ar ikonām
  S6  proof             ← mediju pieminēšanas, sertifikāti, partneri
  S7  conversion        ← "sazinoties ar mums" vai "pievienojies komandai"

Iezīme: S3 team — card grid ar foto + nosaukums + viena rinda bio
```

---

## blog_page

```
Uzdevums: satura indekss — atrod rakstu, lasīt vairāk
Lapas tips: minimal (3–4 slots)

SLOTS:
  S1  blog_hero         ← virsraksts + meklēšana + kategorijas filter
  S2  featured_post     ← 1 iezīmēts raksts (hero card)
  S3  posts_grid        ← rakstu grid (6–12 karte ar pagināciju)
  S4  newsletter        ← abonēšanas CTA (nav obligāts)

Post karte: attēls + kategorija + virsraksts + autors + datums + lasīšanas laiks
```

---

## contact_page

```
Uzdevums: kontaktu forma + uzticamības signāli
Lapas tips: minimal (3–4 slots)

SLOTS:
  S1  contact_hero      ← virsraksts + sub ("Atbildēsim 24h laikā")
  S2  contact_split     ← [forma kreisajā] + [kontaktu info labajā]
  S3  map               ← Google Maps embed vai ilustrēta karte (opcija)
  S4  proof             ← mini FAQ vai uzticamības josla (opcija)

Forma: vārds + e-pasts + ziņa + honeypot anti-spam + submit
Kontaktu info: adrese + e-pasts + telefons + darba laiks + social links
```

---

## MULTI-PAGE navigācija — lapas saistīšana

Kad SITE_ARCHITECTURE = multi_page vai hybrid:

1. **Header nav** — link saraksts atbilst pages[] sarakstam
2. **Footer nav** — secondary links (politikas, blog, karriere)
3. **Internal links** — katrā lapā CTA var norādīt uz citu lapu
4. **Aktīvā lapa** — nav link iegūst `.active` klasi

Navigation variants: skatīt `library/design/components/ui_components.md → navigation`

---

## Lapas HTML failu nosaukumi (konvencija)

```
home_page    → public/index.html
product_page → public/product.html
pricing_page → public/pricing.html
about_page   → public/about.html
blog_page    → public/blog.html
contact_page → public/contact.html
```
