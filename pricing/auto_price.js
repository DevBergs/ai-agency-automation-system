'use strict';
/**
 * auto_price.js — Deterministic pricing engine
 * Called by server.js after blueprint.json is saved.
 * No external dependencies — pure Node.js.
 */

const fs   = require('fs');
const path = require('path');

const SCHEMA_PATH = path.join(__dirname, '..', 'docs', 'pricing_schema.json');

// ─── SCOPE ENGINE ─────────────────────────────────────────────────────────────

function calcPrice(blueprint) {
  const schema = JSON.parse(fs.readFileSync(SCHEMA_PATH, 'utf8'));

  const pt     = blueprint.PROJECT_TYPE           || '';
  const tech   = blueprint.TECH_REQUIREMENTS      || {};
  const ec     = blueprint.ECOMMERCE_CONFIG        || {};
  const design = blueprint.DESIGN_DIRECTION        || {};
  const meta   = blueprint.PROJECT_META            || {};
  const scope  = blueprint.PROJECT_SCOPE           || {};
  const content = blueprint.CONTENT_STATUS         || {};

  const factors = [];
  let score = 0;

  // 1. SaaS / apmācību kurss  +2
  if (pt === 'saas_platforma' || pt === 'apmacibas_kurss') {
    score += 2; factors.push('Lielāks projekts (SaaS / kurss)');
  }
  // 2. Next.js / React  +2
  if (tech.platform === 'nextjs_react') {
    score += 2; factors.push('Custom platforma (Next.js / React)');
  }
  // 3. E-commerce aktīvs  +3
  if (ec._active === true) {
    score += 3; factors.push('E-commerce aktīvs');
  }
  // 4. EC features > 3  +2
  if (Array.isArray(ec.features) && ec.features.length > 3) {
    score += 2; factors.push('Daudz EC funkcijas (>3)');
  }
  // 5. Vairākas valodas  +2
  const locales = parseLocales(meta.locale);
  if (locales.length > 1) {
    score += 2; factors.push('Vairākas valodas');
  }
  // 6. Esošo sistēmu integrācijas  +2
  if (hasValue(tech.existing_systems)) {
    score += 2; factors.push('Esošo sistēmu integrācijas');
  }
  // 7. Premium vizuālais stils  +1
  if (design.style === 'luksusa_premium') {
    score += 1; factors.push('Premium vizuālais stils');
  }
  // 8. Radošs / eksperimentāls stils  +1
  if (design.style === 'radoss_eksperimentals') {
    score += 1; factors.push('Radošs / eksperimentāls stils');
  }
  // 9. Nav gatava brenda  +1
  if (design.brand_assets === 'nav') {
    score += 1; factors.push('Nav gatava brenda');
  }
  // 10. Shopify  +1
  if (tech.platform === 'shopify') {
    score += 1; factors.push('Shopify platforma');
  }

  // Tier
  const tier = score <= 3 ? 'Basic' : score <= 6 ? 'Advanced' : 'Premium';
  const basePrice = schema.base_prices[tier];

  // ─── ADDONS ───────────────────────────────────────────────────────────────

  const addons = [];

  if (ec._active === true) {
    addons.push({ item: 'E-commerce modulis', price: schema.addons.ecommerce_module });
  }

  if (pt === 'blogs' || String(content.type || '').includes('blog')) {
    addons.push({ item: 'Blog modulis', price: schema.addons.blog_module });
  }

  if (locales.length > 1) {
    const extra = locales.length - 1;
    addons.push({ item: `Papildu valodas (×${extra})`, price: schema.addons.multilingual_per_lang * extra });
  }

  if (design.style === 'luksusa_premium' || design.style === 'radoss_eksperimentals') {
    addons.push({ item: 'Custom animācijas', price: schema.addons.custom_animations });
  }

  if (hasValue(tech.existing_systems)) {
    const integrations = String(tech.existing_systems).split(',').map(s => s.trim()).filter(Boolean);
    integrations.forEach(integ => {
      addons.push({ item: `API integrācija: ${integ}`, price: schema.addons.integration_per_api });
    });
  }

  // SEO always included
  addons.push({ item: 'SEO uzstādīšana', price: schema.addons.seo_setup });

  if (ec.user_accounts && ec.user_accounts !== 'nav') {
    addons.push({ item: 'Lietotāju kontu sistēma', price: schema.addons.user_account_system });
  }

  // Pages beyond 5
  const pageCount = Array.isArray(content.sections)
    ? content.sections.length
    : (parseInt(content.page_count) || 0);
  if (pageCount > 5) {
    const extra = pageCount - 5;
    addons.push({ item: `Papildu lapas/sekcijas (×${extra})`, price: schema.addons.page_beyond_5 * extra });
  }

  const subtotal = basePrice + addons.reduce((s, a) => s + a.price, 0);

  // ─── MULTIPLIERS ──────────────────────────────────────────────────────────

  const multipliers = [];

  if (design.style === 'luksusa_premium') {
    multipliers.push({ name: 'Premium dizains', factor: schema.multipliers.design_luksusa_premium });
  }
  if (design.style === 'radoss_eksperimentals') {
    multipliers.push({ name: 'Radošs dizains', factor: schema.multipliers.design_radoss });
  }
  if (scope.deadline === '1_2_nedelas') {
    multipliers.push({ name: 'Steiga 1–2 nedēļas', factor: schema.multipliers.rush_1_2_weeks });
  }
  if (scope.deadline === '1_menesis') {
    multipliers.push({ name: 'Steiga 1 mēnesis', factor: schema.multipliers.rush_1_month });
  }
  if (tech.platform === 'nextjs_react') {
    multipliers.push({ name: 'Platforma Next.js', factor: schema.multipliers.platform_nextjs });
  }
  if (tech.platform === 'shopify') {
    multipliers.push({ name: 'Platforma Shopify', factor: schema.multipliers.platform_shopify });
  }
  if (scope.deadline === 'nav_steigas') {
    multipliers.push({ name: 'Nav steigas (atlaide)', factor: schema.multipliers.no_deadline_discount });
  }

  const finalMultiplier = multipliers.reduce((m, x) => m * x.factor, 1);
  const total = Math.round(subtotal * finalMultiplier);

  const advancePct = schema.payment_schedule?.advance_percent ?? 50;
  const paymentAdvance   = Math.round(total * advancePct / 100);
  const paymentDelivery  = total - paymentAdvance;

  return {
    calculated_at       : new Date().toISOString(),
    complexity_score    : score,
    tier,
    complexity_factors  : factors,
    base_price          : basePrice,
    addons,
    subtotal,
    multipliers,
    total,
    payment_advance     : paymentAdvance,
    payment_on_delivery : paymentDelivery,
    currency            : schema.currency || 'EUR',
  };
}

// ─── PROPOSAL BUILDER ─────────────────────────────────────────────────────────

function buildProposal(blueprint, pricing) {
  const meta    = blueprint.PROJECT_META       || {};
  const client  = blueprint.CLIENT_INFO        || {};
  const tech    = blueprint.TECH_REQUIREMENTS  || {};
  const ec      = blueprint.ECOMMERCE_CONFIG   || {};
  const design  = blueprint.DESIGN_DIRECTION   || {};
  const scope   = blueprint.PROJECT_SCOPE      || {};
  const goal    = blueprint.GOAL_MODEL         || {};
  const pt      = blueprint.PROJECT_TYPE       || '';
  const slug    = meta.slug || '';

  const today      = new Date().toISOString().split('T')[0];
  const validUntil = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  // Timeline
  const timelineMap = {
    '1_2_nedelas' : '1–2 nedēļas (paātrinātais režīms)',
    '1_menesis'   : '3–4 nedēļas',
    '2_3_menesi'  : '6–10 nedēļas',
    'nav_steigas' : '8–12 nedēļas (optimālais temps)',
  };
  const timeline = timelineMap[scope.deadline] || '3–6 nedēļas';

  // Platform
  const platformMap = {
    nextjs_react : 'Next.js / React',
    shopify      : 'Shopify',
    wordpress    : 'WordPress',
    webflow      : 'Webflow',
    wix          : 'Wix',
    custom       : 'Custom izstrāde',
  };
  const platformLabel = platformMap[tech.platform] || tech.platform || 'Pēc vienošanās';

  // Technical stack summary
  const techParts = [`Platforma: ${platformLabel}`];
  if (ec._active) techParts.push('E-commerce: katalogs, grozs, maksājumu integrācija');
  if (hasValue(tech.existing_systems)) techParts.push(`Integrācijas: ${tech.existing_systems}`);
  if (design.style === 'luksusa_premium' || design.style === 'radoss_eksperimentals') {
    techParts.push('Custom animācijas un interaktīvie elementi');
  }
  techParts.push('SEO: meta-tagi, sitemap, Open Graph, Core Web Vitals');
  const technicalStack = techParts.join('. ') + '.';

  // What is included
  const included = [
    'Stratēģiskā pozicionēšana un mērķauditorijas analīze (S1)',
    'UX struktūra un funnel loģika (S2)',
    'Konversijas teksti visām lapām (S3)',
    'Tehniskie risinājumi, platforma un SEO struktūra (S4)',
    'UI dizains un vizuālā identitāte (S5)',
    'Responsīvs dizains (mobile, tablet, desktop)',
    'Pamata SEO uzstādīšana',
    '30 dienu atbalsts pēc nodošanas',
  ];
  pricing.addons.forEach(a => included.push(a.item));

  // Executive summary (template)
  const ptLabels = {
    fizisks_produkts  : 'e-komercijas veikals',
    digitals_produkts : 'digitālā produkta lapa',
    pakalpojums       : 'pakalpojumu mājaslapa',
    saas_platforma    : 'SaaS platforma',
    apmacibas_kurss   : 'apmācību kursa lapa',
    portfolio         : 'portfolio mājaslapa',
    blogs             : 'blog portāls',
  };
  const ptLabel   = ptLabels[pt] || 'tīmekļa projekts';
  const goalText  = (typeof goal === 'string' ? goal : goal.main_goal || goal.goal || '').trim()
                  || 'sasniegt biznesa mērķus un piesaistīt jaunus klientus';
  const executive_summary =
    `Šis projekts paredz izveidot ${ptLabel} "${meta.name || slug}", kas balstīts uz strukturētu Blueprint metodoloģiju — ` +
    `no stratēģijas līdz tehniski gatavam produktam. Galvenais mērķis: ${goalText}. ` +
    `Risinājums tiek uzbūvēts ar ${platformLabel} platformu un ietver pilnu pakalpojumu spektru — ` +
    `pozicionēšanu, UX, konversijas tekstus, dizainu un tehnisko ieviešanu.`;

  return {
    PROJECT_META: {
      name          : meta.name || slug,
      slug,
      date          : today,
      validity_until: validUntil,
    },
    CLIENT_INFO: {
      name  : client.name  || '',
      email : client.email || '',
      phone : client.phone || '',
    },
    SCOPE_ANALYSIS: {
      complexity_factors : pricing.complexity_factors,
      complexity_score   : pricing.complexity_score,
      tier               : pricing.tier,
    },
    PRICING_BREAKDOWN: {
      base              : pricing.base_price,
      addons            : pricing.addons,
      subtotal          : pricing.subtotal,
      multipliers       : pricing.multipliers,
      total             : pricing.total,
      payment_advance   : pricing.payment_advance,
      payment_on_delivery: pricing.payment_on_delivery,
      currency          : pricing.currency,
    },
    PROPOSAL_CONTENT: {
      executive_summary,
      what_is_included : included,
      what_is_excluded : [
        'Domēna reģistrācija un hostings',
        'Foto un video materiālu veidošana',
        'Satura tulkošana',
        'Trešo pušu API abonēšanas maksas (Mailchimp, Klaviyo utt.)',
        'Uzturēšana pēc 30 dienām',
      ],
      timeline,
      technical_stack  : technicalStack,
      terms: {
        revisions        : 2,
        validity_days    : 30,
        payment_schedule : '50% avansā / 50% pēc nodošanas',
      },
    },
  };
}

// ─── UTILS ────────────────────────────────────────────────────────────────────

function parseLocales(locale) {
  if (!locale) return [];
  if (Array.isArray(locale)) return locale.filter(Boolean);
  return String(locale).split(',').map(s => s.trim()).filter(Boolean);
}

function hasValue(val) {
  return val != null && val !== '' && val !== 'nav' && val !== 'none';
}

// ─── FINAL REPRICING (scope delta) ───────────────────────────────────────────

function calcFinal(blueprint) {
  const schema  = JSON.parse(fs.readFileSync(SCHEMA_PATH, 'utf8'));
  const base    = blueprint.PRICING_RESULT;
  if (!base) throw new Error('PRICING_RESULT nav atrasts. Vispirms iesniedz anketu.');

  const scopeFinal = blueprint.SCOPE_FINAL || {};
  const changes    = Array.isArray(scopeFinal.changes) ? scopeFinal.changes : [];

  // Kopē sākotnējos addons, tad piemēro deltas
  const addons = (base.addons || []).map(a => ({ ...a }));

  for (const change of changes) {
    const { action, item, reason } = change;
    const price = schema.addons[item];
    if (price == null) continue; // nezināma pozīcija — izlaiž

    if (action === 'add') {
      const exists = addons.some(a => a.item === item);
      if (!exists) addons.push({ item, price, _reason: reason || '' });
    } else if (action === 'remove') {
      const idx = addons.findIndex(a => a.item === item);
      if (idx !== -1) addons.splice(idx, 1);
    }
  }

  const subtotal         = base.base_price + addons.reduce((s, a) => s + a.price, 0);
  const finalMultiplier  = (base.multipliers || []).reduce((m, x) => m * x.factor, 1);
  const total            = Math.round(subtotal * finalMultiplier);
  const advancePct       = schema.payment_schedule?.advance_percent ?? 50;
  const paymentAdvance   = Math.round(total * advancePct / 100);
  const paymentDelivery  = total - paymentAdvance;

  return {
    calculated_at       : new Date().toISOString(),
    based_on_initial    : base.calculated_at,
    complexity_score    : base.complexity_score,
    tier                : base.tier,
    complexity_factors  : base.complexity_factors,
    base_price          : base.base_price,
    addons,
    subtotal,
    multipliers         : base.multipliers,
    total,
    delta               : total - base.total,
    payment_advance     : paymentAdvance,
    payment_on_delivery : paymentDelivery,
    currency            : base.currency || 'EUR',
    scope_changes       : changes,
  };
}

module.exports = { calcPrice, buildProposal, calcFinal };
