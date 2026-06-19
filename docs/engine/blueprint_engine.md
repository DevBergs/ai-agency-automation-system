# BLUEPRINT ENGINE v2.0

## Mērķis
Strukturēta klienta anketa, kas pārvērš atbildes `blueprint_data.json` failā.
Šis fails ir vienīgais patiesības avots (single source of truth) visām izpildes fāzēm S1–S5.

---

## Sistēmas fāzes — kas par ko atbild

| Komanda | Loma | Ko saņem / izveido |
|---------|------|--------------------|
| `/EXTRACT` | Data Architect | Nolasa anketas atbildes → izveido `blueprint_data.json` |
| `/S1` | Senior Conversion Strategist | Pozicionēšana, offer loģika, risk reversal, authority angle |
| `/S2` | UX Architect | Sitemap, funnel struktūra, sekciju hierarhija, CTA izvietojums |
| `/S3` | Direct Response Copywriter | Hero copy, benefits, proof, objection handling, FAQ, CTA teksti |
| `/S4` | Tech SEO + Web Architect | Platforma, CMS loģika, SEO struktūra, metadata, performance |
| `/S5` | Senior UI Designer | Typography, layout, krāsu palette, UI uzvedība, vizuālā hierarhija |
| `/CHECK` | Quality Gate | Katra dimensija novērtēta 1–10 — ja <8 → atgriežas atpakaļ |
| `/FINAL` | Output Assembly | Izvēlies: Build Prompt / Dev Roadmap / Client Deck / AI Script |

> **Noteikums:** Fāzes izpildāmas stingri secīgi. Katra fāze lasa `blueprint_data.json`.
> Pirms turpināšanas uz nākamo — obligāts apstiprinājums.

---

## Kā pievienot jaunu jautājumu
1. Izvēlies sadaļu (A–G) vai pievieno jaunu sadaļu (H+)
2. Pievienojums formātā:
   ```
   ### Q[numurs]. [Jautājums]
   → BLUEPRINT FIELD: [FIELD_NAME]
   [ ] Variants 1
   [ ] Variants 2
   [ ] Cits: _______________
   ```
3. Pievieno atbilstošu lauku `blueprint_data_schema.json` failā
4. Pievieno lauku uz attiecīgo S1–S5 promtu INPUT sadaļu

---

## BLUEPRINT QUESTIONNAIRE

### Instrukcija
Atzīmē vienu vai vairākus variantus. Ja neviens neatbilst — izmanto "Cits" lauku.
Komanda: `/EXTRACT` → izveido projekta mapi un ģenerē `blueprint_data.json`

---

## 0. PROJEKTA IDENTITĀTE
> Šī sadaļa tiek aizpildīta **pirmā**. Uz tās pamata tiek izveidota projekta mape.

### Q0a. Projekta nosaukums
→ BLUEPRINT FIELD: `PROJECT_META.name`
→ **Tiek izmantots kā mapes nosaukums**

Nosaukums (vārds vai frāze, bez atstarpēm ieteicams `-` vietā):
> _______________________________________________

Piemēri: `kafijas-veikals`, `marta-coaching`, `techpro-landing`

### Q0b. Klienta vārds / uzņēmums
→ BLUEPRINT FIELD: `PROJECT_META.client`
> _______________________________________________

### Q0c. Projekta mapes ceļš
→ BLUEPRINT FIELD: `PROJECT_META.folder_path`
- [ ] `~/Documents/Web/[projekta-nosaukums]/` *(noklusējums)*
- [ ] Cits ceļš: _______________

### Q0d. Projekta valoda / lokalizācija
→ BLUEPRINT FIELD: `PROJECT_META.locale`
- [ ] Latviešu (lv)
- [ ] Angļu (en)
- [ ] Krievu (ru)
- [ ] Daudzvalodu (norādi: _______________)
- [ ] Cits: _______________

---

> ⚡ **Pēc Q0 aizpildīšanas** komanda `/EXTRACT` automātiski:
> 1. Izveido mapi `~/Documents/Web/[projekta-nosaukums]/`
> 2. Kopē promptus no `AI_OS_2.0/prompts/` uz projekta mapi (rediģējami)
> 3. Ģenerē `blueprint_data.json` ar visām atbildēm
> 4. Izveido `project.md` ar projekta metadatiem un fāžu statusu
> 5. Izveido `phases/`, `resources/`, `final/` mapes

---

## A. BIZNESA PAMATS

### Q1. Kas ir tavs produkts vai pakalpojums?
→ BLUEPRINT FIELD: `PROJECT_TYPE`
- [ ] Fizisks produkts ← **⚠ Aktivizē sadaļu EC (e-komercijas papildjautājumi)**
- [ ] Fizisks produkts + digitāls saturs ← **⚠ Aktivizē sadaļu EC**
- [ ] Digitāls produkts (e-grāmata, kurss, template)
- [ ] Pakalpojums (vienreizējs)
- [ ] Pakalpojums (pastāvīgs / abonements)
- [ ] Konsultācijas
- [ ] SaaS / platforma
- [ ] Apmācības / live kurss
- [ ] Cits: _______________

> **Ja atzīmēts "Fizisks produkts"** → pēc pamatanketas (A–G) aizpildi sadaļu **EC — E-KOMERCIJAS PRASĪBAS**

### Q2. Kāds ir galvenais ienākumu modelis?
→ BLUEPRINT FIELD: `GOAL_MODEL`
- [ ] Vienreizējs pirkums
- [ ] Ikmēneša abonements
- [ ] Lead ģenerēšana (tālāk slēdz darījumu personīgi)
- [ ] Projektu darbs (pēc quotes)
- [ ] Affiliate / komisijas modelis
- [ ] Freemium → upsell
- [ ] Cits: _______________

### Q3. Cena par produktu / pakalpojumu?
→ BLUEPRINT FIELD: `OFFER_STRUCTURE.price_point`
- [ ] Līdz 50 €
- [ ] 50–200 €
- [ ] 200–1 000 €
- [ ] 1 000–5 000 €
- [ ] 5 000 €+
- [ ] Individuāli (pēc pieprasījuma)
- [ ] Cits: _______________

### Q4. Mēneša apgrozījuma mērķis?
→ BLUEPRINT FIELD: `PROJECT_SCOPE.revenue_goal`
- [ ] Līdz 1 000 €
- [ ] 1 000–5 000 €
- [ ] 5 000–20 000 €
- [ ] 20 000 €+
- [ ] Vēl nav definēts
- [ ] Cits: _______________

---

## B. AUDITORIJA

### Q5. Kurš ir tavs galvenais klients?
→ BLUEPRINT FIELD: `TARGET_PROFILE.segment`
- [ ] B2C — privātpersonas
- [ ] B2B — mazie uzņēmumi (1–10 cilvēki)
- [ ] B2B — vidējie uzņēmumi (10–100 cilvēki)
- [ ] B2B — lieluzņēmumi (100+)
- [ ] Abi (B2B un B2C)
- [ ] Cits: _______________

### Q6. Galvenā klienta vecuma grupa?
→ BLUEPRINT FIELD: `TARGET_PROFILE.age_range`
- [ ] 18–25
- [ ] 25–35
- [ ] 35–50
- [ ] 50+
- [ ] Visi vecumi
- [ ] Cits: _______________

### Q7. Kādu problēmu viņi vēlas atrisināt?
→ BLUEPRINT FIELD: `TARGET_PROFILE.core_problem`
- [ ] Ietaupīt laiku
- [ ] Ietaupīt naudu
- [ ] Palielināt ienākumus
- [ ] Uzlabot veselību / labsajūtu
- [ ] Apgūt jaunu prasmi
- [ ] Automatizēt kādu procesu
- [ ] Atrisināt specifisku tehnisko problēmu
- [ ] Cits: _______________

Precīzāks apraksts (brīvais lauks):
> _______________________________________________

### Q8. Ko viņi mēģinājuši pirms tam?
→ BLUEPRINT FIELD: `TARGET_PROFILE.previous_attempts`
- [ ] Citus pakalpojumu sniedzējus (neapmierināja)
- [ ] DIY / pašmācība
- [ ] Bezmaksas risinājumus
- [ ] Citus produktus tajā pašā kategorijā
- [ ] Nekā — šī ir jauna problēma viņiem
- [ ] Cits: _______________

### Q9. Kāpēc tas nav strādājis?
→ BLUEPRINT FIELD: `TARGET_PROFILE.failure_reasons`
- [ ] Pārāk dārgi
- [ ] Pārāk sarežģīti
- [ ] Nav personalizācijas
- [ ] Nepietiekams atbalsts / aftercare
- [ ] Pārāk lēni / garš process
- [ ] Nav uzticamības / proof
- [ ] Cits: _______________

---

## C. POZICIONĒŠANA

### Q10. Galvenie konkurenti (vārdi / URL):
→ BLUEPRINT FIELD: `COMPETITION_MAP.competitors`
> _______________________________________________
> _______________________________________________
> _______________________________________________

### Q11. Ar ko tu atšķiries no konkurentiem?
→ BLUEPRINT FIELD: `COMPETITION_MAP.differentiators`
- [ ] Ātrāks rezultāts
- [ ] Zemāka cena par līdzīgu kvalitāti
- [ ] Augstāka kvalitāte par līdzīgu cenu
- [ ] Specializācija konkrētā nišā
- [ ] Unikāla metode / process
- [ ] Personīgāka pieeja
- [ ] Labāks atbalsts / garantija
- [ ] Cits: _______________

### Q12. Galvenais rezultāts, ko klients iegūst?
→ BLUEPRINT FIELD: `OFFER_STRUCTURE.core_outcome`
> _______________________________________________

### Q13. Vai ir garantija vai risk reversal?
→ BLUEPRINT FIELD: `OFFER_STRUCTURE.risk_reversal`
- [ ] Naudas atgriešana (X dienu)
- [ ] Bezmaksas izmēģinājuma periods
- [ ] Rezultātu garantija
- [ ] Nav garantijas
- [ ] Cits: _______________

---

## D. KONVERSIJAS MĒRĶIS

### Q14. Ko lietotājam jāizdara mājaslapā?
→ BLUEPRINT FIELD: `GOAL_MODEL.conversion_action`
- [ ] Pirkt tūlīt (direct checkout)
- [ ] Pieteikties konsultācijai / zvanam
- [ ] Atstāt kontaktus (lead form)
- [ ] Lejupielādēt bezmaksas resursu
- [ ] Reģistrēties platformai
- [ ] Nosūtīt ziņojumu
- [ ] Cits: _______________

### Q15. Konversijas veids?
→ BLUEPRINT FIELD: `GOAL_MODEL.conversion_type`
- [ ] Tūlītējs pirkums (zems cenas punkts)
- [ ] Lead → tālāk pārdod personīgi
- [ ] Demo / konsultācijas pieprasījums
- [ ] Abonēšanās (email / SMS)
- [ ] Freemium reģistrācija
- [ ] Cits: _______________

### Q16. Ideālais konversijas ceļš?
→ BLUEPRINT FIELD: `GOAL_MODEL.funnel_path`
- [ ] Hero → CTA → Checkout (īss)
- [ ] Hero → Benefits → Proof → CTA (klasiskais)
- [ ] Hero → Problem → Solution → Proof → Offer → CTA (garš)
- [ ] Hero → Lead form (leads)
- [ ] Multi-step funnel (quiz / kalkuators)
- [ ] Cits: _______________

---

## E. TEHNISKIE IEROBEŽOJUMI

### Q17. Izstrādes budžets?
→ BLUEPRINT FIELD: `TECH_REQUIREMENTS.budget`
- [ ] Līdz 500 €
- [ ] 500–2 000 €
- [ ] 2 000–10 000 €
- [ ] 10 000 €+
- [ ] Vēl nav noteikts
- [ ] Cits: _______________

### Q18. Platformas preference?
→ BLUEPRINT FIELD: `TECH_REQUIREMENTS.platform`
- [ ] WordPress
- [ ] Webflow
- [ ] Shopify
- [ ] Next.js / React (pielāgota izstrāde)
- [ ] Framer
- [ ] Wix
- [ ] Nav preferences — ieteikums vajadzīgs
- [ ] Cits: _______________

### Q19. Termiņš?
→ BLUEPRINT FIELD: `PROJECT_SCOPE.deadline`
- [ ] 1–2 nedēļas
- [ ] 1 mēnesis
- [ ] 2–3 mēneši
- [ ] Nav steigas
- [ ] Cits: _______________

### Q20. Vai ir esošā mājaslapa / sistēma, ar ko jāintegrē?
→ BLUEPRINT FIELD: `TECH_REQUIREMENTS.existing_systems`
- [ ] Nē — tīrs sākums
- [ ] Jā, esošā mājaslapa (migrācija)
- [ ] Jā, CRM (norādi: _______________)
- [ ] Jā, e-komercijas sistēma (norādi: _______________)
- [ ] Cits: _______________

---

## F. SATURS

### Q21. Esošā satura statuss?
→ BLUEPRINT FIELD: `CONTENT_STATUS.text`
- [ ] Gatavs teksts (tikai jāievieto)
- [ ] Aptuvens teksts (jāuzlabo)
- [ ] Nav teksta — jāraksta no nulles
- [ ] Cits: _______________

### Q22. Vizuālie materiāli?
→ BLUEPRINT FIELD: `CONTENT_STATUS.visuals`
- [ ] Ir profesionālas foto / video
- [ ] Ir foto, bet ne profesionālas
- [ ] Nav — izmantosim stock / AI ģenerētas
- [ ] Nepieciešama foto/video sesija
- [ ] Cits: _______________

### Q23. Atsauksmes / testimonials?
→ BLUEPRINT FIELD: `CONTENT_STATUS.social_proof`
- [ ] Jā — rakstiskas atsauksmes
- [ ] Jā — video atsauksmes
- [ ] Jā — case studies
- [ ] Nē — pirmais produkts
- [ ] Cits: _______________

---

## G. DIZAINS

### Q24. Vizuālais stils?
→ BLUEPRINT FIELD: `DESIGN_DIRECTION.style`
- [ ] Minimālistisks (balts, balts, gaiss)
- [ ] Bold / agresīvs (tumšs, spilgti akcenti)
- [ ] Profesionāls / korporatīvs (navy, pelēks)
- [ ] Silts / personīgs (dabas toņi, organiskais)
- [ ] Radošs / eksperimentāls
- [ ] Luksusa / premium
- [ ] Cits: _______________

### Q25. Esošā brenda identitāte?
→ BLUEPRINT FIELD: `DESIGN_DIRECTION.brand_assets`
- [ ] Jā — pilna brenda grāmata
- [ ] Jā — logo un krāsu palette
- [ ] Daļēji (logo ir, pārējais nav)
- [ ] Nē — sāksim no nulles
- [ ] Cits: _______________

### Q26. Iedvesmas mājaslapas (URL vai nosaukumi)?
→ BLUEPRINT FIELD: `DESIGN_DIRECTION.inspiration_refs`
> _______________________________________________
> _______________________________________________

---

---

## EC. E-KOMERCIJAS PRASĪBAS
> ⚠ **Šī sadaļa aktivizējas tikai ja Q1 = "Fizisks produkts"**
> Ja pārdod tikai digitālu saturu vai pakalpojumus — izlaid šo sadaļu.

---

### EC1. Produktu kataloga struktūra
→ BLUEPRINT FIELD: `ECOMMERCE.catalog.structure`
- [ ] Viens produkts / viens SKU (single product page)
- [ ] Vairāki produkti, viena kategorija
- [ ] Vairāki produkti, vairākas kategorijas
- [ ] Produkti ar variantiem (izmērs, krāsa, materials u.tml.)
- [ ] Produkti ar konfigurātoru (pielāgojams)
- [ ] Cits: _______________

Produktu skaits (aptuveni): _______________
Vai produktiem ir varianti (izmērs / krāsa / materiāls)? [ ] Jā [ ] Nē
Ja jā — varianti: _______________

---

### EC2. Maksājumu veidi
→ BLUEPRINT FIELD: `ECOMMERCE.payments.methods`
→ **API:** Stripe / Paysera / Maksekeskus — atkarīgs no izvēles

**Kartes:**
- [ ] Visa / Mastercard (Stripe)
- [ ] American Express

**Digital Wallets:**
- [ ] Google Pay
- [ ] Apple Pay
- [ ] PayPal

**Banku maksājumi (Latvija / Baltija):**
- [ ] Swedbank banklink
- [ ] SEB banklink
- [ ] Luminor banklink
- [ ] Citadele banklink
- [ ] Paysera (universāls Baltijas risinājums)

**Nomaksa / BNPL:**
- [ ] Klarna (nomaksa)
- [ ] Citadele MINI nomaksa
- [ ] Inbank nomaksa

**Citi:**
- [ ] Bankas pārskaitījums (manuāls)
- [ ] Skaidra nauda (pickup gadījumā)
- [ ] Cits: _______________

Vajadzīgā valūta: [ ] EUR [ ] USD [ ] GBP [ ] Cits: _______________

---

### EC3. Piegādes veidi
→ BLUEPRINT FIELD: `ECOMMERCE.shipping.methods`
→ **API:** Omniva API / DPD API / Venipak API / pašu loģistika

**Pakomāti:**
- [ ] Omniva pakomāti (Latvija / Baltija)
- [ ] DPD pakomāti
- [ ] Tet pakomāti
- [ ] Cits: _______________

**Kurjerpiegāde:**
- [ ] DPD kurjers (nākamā diena)
- [ ] Venipak kurjers
- [ ] DHL Express (starptautiski)
- [ ] FedEx (starptautiski)
- [ ] Latvijas Pasts

**Pašsavākšana:**
- [ ] Veikals / noliktava (pickup)
- [ ] Adrese: _______________

**Bezmaksas piegāde:**
- [ ] Jā — no summas: _______________ €
- [ ] Nē
- [ ] Atkarīgs no akcijas

Piegādes ģeogrāfija:
- [ ] Tikai Latvija
- [ ] Latvija + Baltija
- [ ] ES
- [ ] Starptautiski (viss)
- [ ] Cits: _______________

---

### EC4. Checkout process
→ BLUEPRINT FIELD: `ECOMMERCE.checkout.flow`
- [ ] Vienas lapas checkout (one-page)
- [ ] Vairāku soļu checkout (multi-step)
- [ ] Expressa checkout (tikai Google Pay / Apple Pay poga)
- [ ] Reģistrācija obligāta pirms pirkuma
- [ ] Iespēja pirkt kā viesis (guest checkout)
- [ ] Cits: _______________

Vai nepieciešams pirkuma apstiprinājuma e-pasts? [ ] Jā [ ] Nē
Vai nepieciešams rēķins PDF formātā? [ ] Jā [ ] Nē

---

### EC5. Lietotāju konti
→ BLUEPRINT FIELD: `ECOMMERCE.accounts`
- [ ] Nav — tikai guest checkout
- [ ] Brīvprātīga reģistrācija
- [ ] Obligāta reģistrācija
- [ ] Konts ar pasūtījumu vēsturi
- [ ] Konts ar wishlist funkciju
- [ ] B2B konti (atšķirīgas cenas grupām)
- [ ] Cits: _______________

---

### EC6. Produktu pārvaldība un inventārs
→ BLUEPRINT FIELD: `ECOMMERCE.inventory`
- [ ] Manuāla inventāra pārvaldība (CMS admin)
- [ ] Automātiska inventāra uzskaite (stock tracking)
- [ ] Integrācija ar noliktavas sistēmu (ERP / WMS)
- [ ] Dropshipping (produkti pie piegādātāja)
- [ ] Print-on-demand
- [ ] Nav fiziskas noliktavas
- [ ] Cits: _______________

Vai nepieciešams paziņojums, kad beidzas preces? [ ] Jā [ ] Nē
Vai var pasūtīt preces, kuru nav noliktavā (pre-order)? [ ] Jā [ ] Nē

---

### EC7. Atgriešana un garantija
→ BLUEPRINT FIELD: `ECOMMERCE.returns`
- [ ] 14 dienu atgriešana (ES standarts)
- [ ] 30 dienu atgriešana
- [ ] Nav atgriešanas (digitāli produkti)
- [ ] Individuāls gadījums pēc pieprasījuma
- [ ] Cits: _______________

Garantija produktiem: _______________
Atgriešanas process (apraksts): _______________

---

### EC8. Nodokļi un cenas
→ BLUEPRINT FIELD: `ECOMMERCE.taxes`
- [ ] PVN iekļauts cenā (rāda bruto)
- [ ] PVN rāda atsevišķi (B2B)
- [ ] Dažādas PVN likmes dažādiem produktiem
- [ ] Beznodokļu (ārpus ES pircēji)
- [ ] Cits: _______________

PVN reģistrācija: [ ] Jā (PVN nr: _______________) [ ] Nē

---

### EC9. Mārketinga rīki un integrācijas
→ BLUEPRINT FIELD: `ECOMMERCE.marketing_integrations`
→ **API:** attiecīgo platformu API

**E-pasta mārketings:**
- [ ] Mailchimp
- [ ] Klaviyo (e-komercijas specializēts)
- [ ] Brevo (Sendinblue)
- [ ] Cits: _______________

**Atkārtota targetēšana:**
- [ ] Meta Pixel (Facebook / Instagram)
- [ ] Google Ads remarketing tags
- [ ] TikTok Pixel
- [ ] Cits: _______________

**Analītika:**
- [ ] Google Analytics 4
- [ ] Google Tag Manager
- [ ] Hotjar / Microsoft Clarity
- [ ] Cits: _______________

**Produktu plūsmas:**
- [ ] Google Shopping feed
- [ ] Facebook / Instagram katalogs
- [ ] Cits: _______________

---

### EC10. Papildu e-komercijas funkcijas
→ BLUEPRINT FIELD: `ECOMMERCE.features`

Atzīmē vajadzīgās:
- [ ] Kuponu / promo kodi
- [ ] Dāvanu kartes
- [ ] Lojalitātes programma (punkti)
- [ ] Upsell / Cross-sell produktu ieteikumi
- [ ] Nesen skatīto produktu sekcija
- [ ] Produktu atsauksmes un vērtējumi
- [ ] Produktu salīdzināšana
- [ ] Vēlmju saraksts (Wishlist)
- [ ] Paziņojums, kad prece atkal pieejama
- [ ] Daudzvalodu atbalsts
- [ ] Vairāku valūtu atbalsts
- [ ] Cits: _______________

---

### EC11. Papildu prasības (brīvais lauks)
→ BLUEPRINT FIELD: `ECOMMERCE.custom_requirements`

Vai ir kaut kas specifisks, kas nav iepriekšējos jautājumos?
> _______________________________________________
> _______________________________________________
> _______________________________________________

---

## PAPILDU JAUTĀJUMI (paplašināšanai)

Šeit var pievienot projekta-specifisku sadaļu H+:

### [H. SADAĻAS NOSAUKUMS]
### Q[N]. [Jautājums]
→ BLUEPRINT FIELD: `[FIELD_NAME]`
- [ ] Variants
- [ ] Cits: _______________

---

## OUTPUT: blueprint_data.json

> `/EXTRACT` ģenerē **vienu failu** projekta mapē: `~/Documents/Web/[slug]/blueprint.json`
> Šis ir vienīgais projekta fails. Fāžu promti paliek `AI_OS_2.0/` — nekad netiek kopēti.

### Kā pievienot resursus un papildprasības
Pēc `blueprint.json` ģenerēšanas atver failu un aizpildi `PHASE_RESOURCES` sadaļu:
```json
"PHASE_RESOURCES": {
  "S1": {
    "resources": ["https://konkurents.lv", "Klienta apraksts: ..."],
    "extra_requirements": "Fokusēties uz premium pozicionēšanu"
  }
}
```
Fāžu izpildes laikā Claude nolasa šos laukus un iekļauj tos fāzes kontekstā.

### Pilna blueprint.json struktūra

```json
{
  "PROJECT_META": {
    "name": "",
    "slug": "",
    "client": "",
    "folder_path": "",
    "locale": "",
    "date_created": "",
    "system_version": "AI_OS_2.0"
  },

  "PROJECT_TYPE": "",

  "GOAL_MODEL": {
    "revenue_model": "",
    "conversion_action": "",
    "conversion_type": "",
    "funnel_path": ""
  },

  "TARGET_PROFILE": {
    "segment": "",
    "age_range": "",
    "core_problem": "",
    "previous_attempts": [],
    "failure_reasons": []
  },

  "COMPETITION_MAP": {
    "competitors": [],
    "differentiators": []
  },

  "OFFER_STRUCTURE": {
    "price_point": "",
    "core_outcome": "",
    "risk_reversal": ""
  },

  "CONTENT_STATUS": {
    "text": "",
    "visuals": "",
    "social_proof": ""
  },

  "TECH_REQUIREMENTS": {
    "budget": "",
    "platform": "",
    "existing_systems": ""
  },

  "DESIGN_DIRECTION": {
    "style": "",
    "brand_assets": "",
    "inspiration_refs": []
  },

  "PROJECT_SCOPE": {
    "deadline": "",
    "revenue_goal": ""
  },

  "ECOMMERCE_CONFIG": {
    "_active": false,
    "catalog": { "structure": "", "product_count": "", "has_variants": false, "variant_types": [] },
    "payments": { "methods": [], "currency": "EUR", "gateway": "" },
    "shipping": { "methods": [], "free_shipping_threshold": null, "geography": [] },
    "checkout": { "flow": "", "guest_checkout": true, "confirmation_email": true, "pdf_invoice": false },
    "accounts": { "type": "", "features": [] },
    "inventory": { "management": "", "stock_tracking": false, "pre_order": false },
    "returns": { "policy": "", "return_window_days": 14, "guarantee": "" },
    "taxes": { "vat_included": true, "vat_number": "", "multiple_rates": false },
    "marketing_integrations": { "email_platform": "", "pixels": [], "analytics": ["ga4", "gtm"], "product_feeds": [] },
    "features": [],
    "custom_requirements": ""
  },

  "PHASE_RESOURCES": {
    "_info": "Aizpildi manuāli pēc blueprint.json ģenerēšanas. Claude nolasa šos laukus katras fāzes sākumā.",
    "GLOBAL": {
      "resources": [],
      "notes": ""
    },
    "S1": {
      "resources": [],
      "extra_requirements": ""
    },
    "S2": {
      "resources": [],
      "extra_requirements": ""
    },
    "S3": {
      "resources": [],
      "extra_requirements": ""
    },
    "S4": {
      "resources": [],
      "extra_requirements": ""
    },
    "S5": {
      "resources": [],
      "extra_requirements": ""
    }
  }
}
```
