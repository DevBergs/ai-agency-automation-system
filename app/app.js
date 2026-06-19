/* ═══════════════════════════════════════════════════════════════
   AIOS — Blueprint Engine
   Form logic, data definitions, API
   ═══════════════════════════════════════════════════════════════ */

'use strict';

// ─── Anti-spam ────────────────────────────────────────────────────────────────
const _t0 = Date.now(); // laiks kad lapa ielādēta

function _spamCheck() {
  // 1. Laika pārbaude — cilvēks nevar aizpildīt < 8 sekundēs
  if (Date.now() - _t0 < 8000) return false;
  // 2. Honeypot — ja aizpildīts, ir bots
  const hp = document.getElementById('_hp');
  if (hp && hp.value) return false;
  return true;
}

// ─── Sections & Questions ─────────────────────────────────────────────────────

const BASE_SECTIONS = [

  // ── S0: Identity ──────────────────────────────────────────────
  {
    id: 'identity', letter: '0',
    title: 'Projekta Identitāte',
    subtitle: 'Sāksim ar pamatinformāciju — tas palīdzēs personalizēt projektu.',
    questions: [
      {
        id: 'Q_name', type: 'text', required: true,
        label: 'Projekta nosaukums',
        hint: 'Ieteicams bez atstarpēm — izmanto defisi. Piemērs: kafijas-veikals',
        placeholder: 'kafijas-veikals, coaching-marta',
      },
      {
        id: 'Q_client', type: 'text',
        label: 'Klienta vārds / uzņēmums',
        hint: 'Parādīsies projekta izvadē — nav publisks',
        placeholder: 'SIA "Kafijas Pasaule" vai "Marta Ozola"',
      },
    ],
  },

  // ── S1: Projekta tips ──────────────────────────────────────────
  {
    id: 'tips', letter: 'A',
    title: 'Projekta tips',
    subtitle: 'Ko veidosim?',
    questions: [
      {
        id: 'Q_TYPE', type: 'chip-visual', multi: true,
        label: 'Izvēlies projekta tipu',
        hint: '"E-Commerce" aktivizē papildu pārdošanas iestatījumus; "Redesign" — esošās lapas analīzi',
        options: [
          { value: 'landing',       icon: 'LP', label: 'Landing Page',    desc: 'Viens mērķis, viens CTA' },
          { value: 'business_site', icon: 'BS', label: 'Business Site',   desc: 'Uzņēmuma prezentācija' },
          { value: 'ecommerce',     icon: 'EC', label: 'E-Commerce',      desc: 'Tiešsaistes veikals' },
          { value: 'portal',        icon: 'CP', label: 'Custom Portal',   desc: 'Lietotāju konti, dati' },
          { value: 'redesign',      icon: 'RD', label: 'Redesign',        desc: 'Esošās lapas pārveidošana' },
          { value: 'ios_app',       icon: 'iOS', label: 'iOS Native App',  desc: 'Swift/SwiftUI, App Store' },
        ],
      },
    ],
  },

  // ── S2: Vizuālais raksturs ─────────────────────────────────────
  {
    id: 'vibe', letter: 'B',
    title: 'Vizuālais raksturs',
    subtitle: 'Kādu sajūtu rada mājaslapa?',
    questions: [
      {
        id: 'Q_VIBE', type: 'chip-visual', multi: true,
        label: 'Izvēlies vizuālo stilu',
        hint: 'Var izvēlēties vairākus — sistēma atlasīs optimālo kombināciju',
        options: [
          { value: 'luxury',    icon: '✦', label: 'Hotel / Luxury',    desc: 'Klusa elegance' },
          { value: 'tech',      icon: '◈', label: 'Tech / Minimal',    desc: 'Tīrs, funkcionāls' },
          { value: 'playful',   icon: '◉', label: 'Colorful / Playful', desc: 'Dzīvespriecīgs, enerģisks' },
          { value: 'corporate', icon: '▣', label: 'Corporate / Clean', desc: 'Uzticams, profesionāls' },
          { value: 'dark',      icon: '◆', label: 'Dark Mode',         desc: 'Tehnoloģisks, moderns' },
          { value: 'organic',   icon: '◍', label: 'Organic',           desc: 'Dabisks, sirsnīgs' },
          { value: 'narrative', icon: '◫', label: 'Narrative / Story',  desc: 'Stāsts ar dramaturģiju' },
          { value: 'system',    icon: '⊡', label: 'System / Dashboard', desc: 'Precīzs, instrumentāls' },
        ],
      },
    ],
  },

  // ── S5: Motion ────────────────────────────────────────────────
  {
    id: 'motion', letter: 'C',
    title: 'Interaktivitātes līmenis',
    subtitle: 'Cik "dzīva" ir lapa?',
    questions: [
      {
        id: 'Q_MOTION', type: 'chip-visual', multi: false,
        label: 'Animācijas intensitāte',
        hint: 'Ietekmē ielādes ātrumu un vizuālo sarežģītību',
        options: [
          { value: 'static',    icon: 'ST', label: 'Static / Fast',      desc: 'Bez animācijām, max ātrums' },
          { value: 'standard',  icon: '◎', label: 'Standard Animation', desc: 'Smalki scroll reveal efekti' },
          { value: 'cinematic', icon: '◉', label: 'Cinematic',          desc: 'KT animācijas, door transition' },
          { value: 'parallax',  icon: '◈', label: 'Parallax Story',     desc: 'Scroll-linked fotogrāfiju stāsts' },
        ],
      },
    ],
  },

  // ── S6: Saturs ────────────────────────────────────────────────
  {
    id: 'saturs', letter: 'D',
    title: 'Satura gatavība',
    subtitle: 'Kas jau ir sagatavots?',
    questions: [
      {
        id: 'Q_CONTENT', type: 'chip-visual', multi: true,
        label: 'Satura statuss',
        hint: 'Palīdz plānot F3 (satura) fāzi',
        options: [
          { value: 'ready',       icon: 'OK', label: 'Everything Ready', desc: 'Teksti un attēli sagatavoti' },
          { value: 'copywriting', icon: 'TX', label: 'AI Copywriting',   desc: 'Vajag tekstu ģenerēšanu' },
          { value: 'visuals',     icon: 'VIS', label: 'AI Visuals',      desc: 'Vajag attēlu radīšanu' },
          { value: 'migration',   icon: 'MG', label: 'Migration',        desc: 'No WordPress / Shopify' },
        ],
      },
    ],
  },

  // ── S7: Extras ────────────────────────────────────────────────
  {
    id: 'extras', letter: 'E',
    title: 'Papildus jauda',
    subtitle: 'Ko vēl pievienot?',
    questions: [
      {
        id: 'Q_EXTRAS', type: 'chip-visual', multi: true,
        label: 'Papildinājumi',
        hint: 'Ietekmē projekta scope un izmaksas',
        options: [
          { value: 'seo',    icon: 'SEO', label: 'SEO Optimization', desc: 'Meklētājprogrammu optimizācija' },
          { value: 'popups', icon: 'MK',  label: 'Marketing Popups', desc: 'Lead capture, promo' },
          { value: 'chat',   icon: 'CH',  label: 'Live Chat',        desc: 'Klientu atbalsts reālajā laikā' },
          { value: 'crm',    icon: 'CRM', label: 'CRM Integration',  desc: 'HubSpot, Pipedrive u.c.' },
        ],
      },
    ],
  },

];

// ── E-Commerce section (conditional — aktivizējas ja Q_TYPE includes 'ecommerce') ──
const EC_TRANS_SECTION = {
  id: 'ecommerce', letter: 'EC',
  title: 'Pārdošanas dzinējs',
  subtitle: 'Kādas e-komercijas funkcijas nepieciešamas?',
  ec: true,
  questions: [
    {
      id: 'Q_TRANSACTIONS', type: 'chip-visual', multi: true,
      label: 'Transakciju veidi',
      hint: 'Izvēlies visus nepieciešamos pārdošanas procesus',
      options: [
        { value: 'catalog',       icon: 'CAT', label: 'Product Catalog',    desc: 'Preču katalogs' },
        { value: 'cart',          icon: 'CRT', label: 'Shopping Cart',      desc: 'Grozs + pasūtījumi' },
        { value: 'payments',      icon: 'PM',  label: 'Online Payments',    desc: 'Tiešsaistes maksājumi' },
        { value: 'invoicing',     icon: 'INV', label: 'Invoicing / PDF',    desc: 'Rēķini automātiski' },
        { value: 'subscriptions', icon: 'SUB', label: 'Subscription Model', desc: 'Ikmēneša/gada abonements' },
      ],
    },
    {
      id: 'Q_PAYMENTS', type: 'chip-visual', multi: true,
      label: 'Maksājumu metodes',
      hint: 'Banklink = latvijas banku tiešie maksājumi (MakeCommerce)',
      options: [
        { value: 'stripe',   label: 'Stripe' },
        { value: 'banklink', label: 'Banklink (MakeCommerce)' },
        { value: 'paypal',   label: 'PayPal' },
        { value: 'applepay', label: 'Apple / Google Pay' },
      ],
    },
  ],
};

// ── Logistics section (conditional — aktivizējas ja Q_TYPE includes 'ecommerce' vai 'business_site') ──
const LOGISTICS_SECTION = {
  id: 'logistics', letter: 'LG',
  title: 'Loģistika un Operācijas',
  subtitle: 'Biroja puses iestatījumi',
  questions: [
    {
      id: 'Q_LOGISTICS', type: 'chip-visual', multi: true,
      label: 'Vajadzīgās funkcijas',
      hint: 'Palīdz noteikt backend sarežģītības līmeni',
      options: [
        { value: 'shipping',  icon: 'DL',  label: 'Omniva / DPD',      desc: 'Piegādes integrācija' },
        { value: 'stock',     icon: 'ST',  label: 'Stock Management',  desc: 'Krājumu uzraudzība' },
        { value: 'admin',     icon: 'AD',  label: 'Admin Dashboard',   desc: 'Pārvaldības panelis' },
        { value: 'accounts',  icon: 'CA',  label: 'Customer Accounts', desc: 'Klientu konti' },
        { value: 'multilang', icon: 'ML',  label: 'Multi-language',    desc: 'Daudzvalodu atbalsts' },
      ],
    },
  ],
};

// ── iOS section (conditional — aktivizējas ja Q_TYPE includes 'ios_app') ──
const IOS_SECTION = {
  id: 'ios', letter: 'iOS',
  title: 'iOS App konfigurācija',
  subtitle: 'Native iPhone/iPad aplikācijas iestatījumi',
  ios: true,
  questions: [
    {
      id: 'Q_IOS_PLATFORM', type: 'chip-visual', multi: false,
      label: 'Mērķa platforma',
      hint: 'Flutter = viena codebase iOS + Android. Native = tikai iOS, bet ātrāks un pilnīgāks Apple atbalsts.',
      options: [
        { value: 'ios_only',    icon: '', label: 'iOS Only',         desc: 'iPhone + iPad' },
        { value: 'ios_android', icon: 'AD', label: 'iOS + Android',  desc: 'Divas atsevišķas apps' },
        { value: 'flutter',     icon: 'FL', label: 'Flutter',        desc: 'Cross-platform, 1 codebase' },
      ],
    },
    {
      id: 'Q_IOS_MONETIZATION', type: 'chip-visual', multi: false,
      label: 'Monetizācija',
      hint: 'Freemium + IAP un Subscription = Apple iekasē 15-30% komisiju. Physical goods = komisija nav.',
      options: [
        { value: 'free',         icon: 'FR', label: 'Bezmaksas',      desc: 'Nav maksājumu' },
        { value: 'freemium_iap', icon: 'FP', label: 'Freemium + IAP', desc: 'In-App Purchase' },
        { value: 'subscription', icon: 'SB', label: 'Abonements',     desc: 'Ikmēneša / gada' },
        { value: 'paid',         icon: 'PD', label: 'Maksas app',     desc: 'Vienreizējs pirkums' },
      ],
    },
    {
      id: 'Q_IOS_BACKEND', type: 'chip-visual', multi: false,
      label: 'Backend',
      hint: 'Firebase = Google infrastruktūra, ātra setup. Supabase = open source, PostgreSQL. Local = dati tikai ierīcē.',
      options: [
        { value: 'firebase',  icon: 'FB', label: 'Firebase',       desc: 'Google, ātrs setup' },
        { value: 'supabase',  icon: 'SB', label: 'Supabase',       desc: 'Open source, Postgres' },
        { value: 'custom',    icon: 'CR', label: 'Custom REST API', desc: 'Eksistējoša sistēma' },
        { value: 'none',      icon: 'LO', label: 'Local only',     desc: 'Bez servera' },
      ],
    },
    {
      id: 'Q_IOS_FEATURES', type: 'chip-visual', multi: true,
      label: 'Papildu funkcijas',
      hint: 'Face ID / Touch ID = biometriskā autentifikācija. Widgets = ekrāna sākuma logrīki.',
      options: [
        { value: 'push',      icon: 'PN', label: 'Push Notifications', desc: 'APNs atgādinājumi' },
        { value: 'biometric', icon: 'FI', label: 'Face ID / Touch ID', desc: 'Biometriska piekļuve' },
        { value: 'offline',   icon: 'OF', label: 'Offline Mode',       desc: 'Darbojas bez interneta' },
        { value: 'widgets',   icon: 'WG', label: 'Home Screen Widgets', desc: 'WidgetKit logrīki' },
        { value: 'camera',    icon: 'CM', label: 'Camera / AR',        desc: 'AVFoundation / ARKit' },
        { value: 'watch',     icon: 'WC', label: 'Apple Watch',        desc: 'WatchKit app' },
      ],
    },
  ],
};

// ── Adaptive chip hints ────────────────────────────────────────────────────────
// Pēc Q_TYPE izvēles: kuri Q_VIBE varianti ir ieteicami / mazāk relevanti
// Pēc Q_VIBE izvēles: kuri Q_MOTION varianti ir ieteicami / mazāk relevanti
const CHIP_HINTS = {
  Q_TYPE: {
    landing:       { recommend: ['tech', 'playful', 'corporate', 'system'],    less: ['luxury', 'organic'] },
    business_site: { recommend: ['corporate', 'organic', 'luxury', 'narrative'], less: ['dark'] },
    ecommerce:     { recommend: ['tech', 'corporate', 'playful'],              less: ['luxury', 'narrative'] },
    portal:        { recommend: ['tech', 'dark', 'corporate', 'system'],       less: ['playful', 'luxury', 'organic', 'narrative'] },
    redesign:      { recommend: [],                                            less: [] },
    ios_app:       { recommend: ['tech', 'dark', 'system'],                    less: ['organic', 'luxury', 'narrative'] },
  },
  Q_VIBE: {
    luxury:    { recommend: ['cinematic', 'parallax'],  less: ['static'] },
    tech:      { recommend: ['standard', 'static'],     less: ['parallax'] },
    playful:   { recommend: ['cinematic', 'standard'],  less: ['static'] },
    corporate: { recommend: ['standard', 'static'],     less: ['cinematic', 'parallax'] },
    dark:      { recommend: ['cinematic', 'standard'],  less: ['parallax'] },
    organic:   { recommend: ['parallax', 'cinematic'],  less: ['static'] },
    narrative: { recommend: ['cinematic', 'parallax'],  less: ['static'] },
    system:    { recommend: ['standard', 'static'],     less: ['parallax', 'cinematic'] },
  },
};

const CONTACT_SECTION = {
  id: 'contact', letter: '✉',
  title: 'Saziņas informācija',
  subtitle: 'Atstāj savus kontaktus, lai varētu sazināties pēc anketas nosūtīšanas.',
  questions: [
    {
      id: 'C1', type: 'text', required: true,
      label: 'Vārds, Uzvārds',
      hint: 'Kā vēlies, lai pie tevis vēršas',
      placeholder: 'piem. Anna Bērziņa',
    },
    {
      id: 'C2', type: 'text', required: true,
      label: 'E-pasta adrese',
      hint: 'Uz šo adresi tiks nosūtīts apstiprinājums un projekta koncepcija',
      placeholder: 'piem. anna@example.com',
    },
    {
      id: 'C3', type: 'text',
      label: 'Tālrunis',
      hint: 'Nav obligāts — ja vēlies saziņu pa tālruni',
      placeholder: 'piem. +371 20 000 000',
    },
    {
      id: 'C_CONTACT_PREF', type: 'radio',
      label: 'Kā vēlies turpināt?',
      hint: 'Izvēlies kāds formāts tev piemērotāks pēc anketas nosūtīšanas',
      options: [
        { value: 'price_consult', label: 'Noskaidrot cenu',                   sub: 'Sazināsimies, lai apspriestu projektu un cenu',              sub_en: 'We will get in touch to discuss the project and pricing' },
        { value: 'no_contact',    label: 'Bez saziņas (tikai iesniegšana)',   sub: 'Blueprint izmantosim izstrādei bez papildu apspriešanas',    sub_en: 'Blueprint will be used for development without further discussion' },
      ],
    },
    {
      id: 'C4', type: 'radio',
      label: 'Kā vēlies saņemt projekta koncepciju?',
      hint: 'Sagatavosim detalizētu koncepciju un nosūtīsim izvēlētajā veidā',
      options: [
        { value: 'email',      label: 'E-pastā',              sub: 'PDF vai Word dokuments',          sub_en: 'PDF or Word document' },
        { value: 'zvans',      label: 'Videozvans',           sub: 'Prezentācija + diskusija',         sub_en: 'Presentation + discussion' },
        { value: 'tikšanās',   label: 'Klātienes tikšanās',   sub: 'Ja atrodamies vienā pilsētā',     sub_en: 'If we are in the same city' },
      ],
    },
    {
      id: 'CLIENT_FILES', type: 'files',
      label: 'Materiālu augšupielāde',
      hint: 'Nav obligāts. Logo, brenda grāmata, saturs vai references. PNG · JPG · SVG · PDF · DOCX · Max 5 MB katram failam.',
    },
    {
      id: 'C5', type: 'textarea',
      label: 'Papildu komentāri vai jautājumi',
      hint: 'Nav obligāts — jebkas ko vēlies piebilst',
      placeholder: 'Jebkuri papildu komentāri, prasības vai jautājumi...',
    },
  ],
};

const REVIEW_SECTION = {
  id: 'review', letter: '✓',
  title: 'Pārskats',
  subtitle: 'Pārbaudi galveno informāciju un ģenerē blueprint.json failu.',
  isReview: true,
};

// ─── EN Translations ──────────────────────────────────────────────────────────

const EN_T = {
  sections: {
    identity:    { title: 'Project Identity',       subtitle: 'Let\'s start with basic information. The name will become the project folder name.' },
    business:    { title: 'Business Foundation',    subtitle: 'Tell us about your product, revenue model and financial goals.' },
    audience:    { title: 'Audience',               subtitle: 'Describe your ideal client and the problem they want to solve.' },
    positioning: { title: 'Positioning',            subtitle: 'Define how you differ from competitors and what value you deliver to clients.' },
    conversion:  { title: 'Conversion Goal',        subtitle: 'Define what action the client should take and the ideal path to it.' },
    technical:   { title: 'Technical Constraints',  subtitle: 'Budget, platform and timeline determine the optimal technical solution.' },
    content:     { title: 'Content',                subtitle: 'Content availability significantly affects development time and costs.' },
    seo:         { title: 'SEO & Discoverability',  subtitle: 'Core SEO data — the system will auto-generate the full page SEO structure, image names and structured data.' },
    email:       { title: 'Email Marketing',        subtitle: 'Personalised emails increase conversion and client retention. Fill in if an email channel is planned.' },
    design:      { title: 'Design',                 subtitle: 'Visual direction and brand identity influence UI/UX decisions.' },
    ecommerce:   { title: 'E-commerce',             subtitle: 'Activated when a physical product is selected. Fill in the most important requirements.' },
    redesign:    { title: 'Existing Website',       subtitle: 'Redesign context helps preserve what works and fix what doesn\'t.' },
    contact:     { title: 'Contact Details',        subtitle: 'Leave your contact details so we can get in touch after the questionnaire.' },
    review:      { title: 'Review',                 subtitle: 'Check the key information and generate the blueprint.json file.' },
  },
  questions: {
    Q0a:      { label: 'Project name',                       hint: 'Recommended: no spaces — use dashes. Example: coffee-shop, marta-coaching', placeholder: 'coffee-shop, marta-coaching, techpro-landing' },
    Q0b:      { label: 'Client / company name',              hint: 'Will appear in project output and communications — not public', placeholder: 'e.g. "Coffee World Ltd" or "Marta Ozola"' },
    Q0d:      { label: 'Primary language',                   hint: 'Affects SEO structure, hreflang tags and text planning' },
    Q0e:      { label: 'Project type',                       hint: 'Redesign activates an additional section with questions about the existing website' },
    RD1:      { label: 'Existing website URL',               hint: 'Full address — agents will analyse structure, design and content', placeholder: 'https://www.example.com' },
    RD2:      { label: 'Main problem with the existing website', hint: 'Select the main ones — this sets the priorities for the redesign' },
    RD3:      { label: 'What to keep from the existing site', hint: 'Mark what to keep — everything else will be redesigned' },
    RD4:      { label: 'Top priority changes',               hint: 'Top 3 changes — the system will prioritise these in the F-phases' },
    RD5:      { label: 'Current platform',                   hint: 'Determines migration strategy and technology choice' },
    Q1:       { label: 'What is your product or service?',   hint: 'You can select multiple. "Physical product" activates the e-commerce section.' },
    Q2:       { label: 'Main revenue model',                 hint: 'Determines marketing strategy and conversion funnel structure' },
    Q3:       { label: 'Product / service price',            hint: 'High price point (€1,000+) determines premium design and a longer sales process' },
    Q4:       { label: 'Monthly revenue target',             hint: 'Helps determine how aggressive the conversion strategy needs to be' },
    Q5:       { label: 'Who is your main client?',           hint: 'B2B vs B2C determines communication tone, content length and sales cycle' },
    Q6:       { label: 'Main client age group',              hint: 'Affects visual style, font size and communication language' },
    Q7:       { label: 'What problem do they want to solve?', hint: 'Select the main ones + add detail below' },
    Q7_detail:{ label: 'More specific problem description',  placeholder: 'In your own words — why is the client looking for a solution?' },
    Q8:       { label: 'What have they tried before?',       hint: 'Lets you position yourself as a better alternative and build "vs competitors" arguments' },
    Q9:       { label: 'Why hasn\'t it worked?',             hint: 'Identifies objections that need to be addressed in the page text and FAQ section' },
    Q10:      { label: 'Main competitors',                   hint: 'Names, URLs or descriptions — one per line', placeholder: 'competitor.com\nhttps://www.example.com\nAnother competitor...' },
    Q11:      { label: 'How do you differ from competitors?', hint: 'Forms your USP — will appear in the main headline and hero section' },
    Q12:      { label: 'Main result the client gets',        hint: 'Specific, measurable result ("in X days", "Y% more") increases trust and conversion', placeholder: 'e.g. "Client saves 5h/week and increases revenue by 30% in 90 days"' },
    Q13:      { label: 'Guarantee / risk reversal',          hint: 'A guarantee removes purchase risk — increases conversion even for high-price products' },
    Q14:      { label: 'What should the visitor do on the website?', hint: 'The main CTA — all design and text drives toward this one action' },
    Q15:      { label: 'Conversion type',                    hint: 'Determines how long a sales process is needed and which CTA works best' },
    Q16:      { label: 'Ideal conversion path',              hint: 'Section order and length directly affect the conversion rate' },
    Q17:      { label: 'Development budget',                 hint: 'Determines the technology stack, features and design complexity' },
    Q18:      { label: 'Platform preference',                hint: 'Affects development speed, maintenance costs and future scalability' },
    Q18b:     { label: 'Who will manage the website content?', hint: 'Determines if an admin panel is needed and how simple it must be' },
    Q18c:     { label: 'Admin panel type',                   hint: 'Custom admin — full control, hosted on server. WordPress/Webflow — ready-made but limited.' },
    Q18d:     { label: 'Hosting type',                       hint: 'cPanel — cheap, simple shared hosting; VPS — own server with full control; Cloud — automatic scaling' },
    Q18e:     { label: 'Architecture split',                 hint: 'If there is a custom admin — it can be hosted on a separate VPS while the fast public site lives on cheap shared hosting' },
    Q19:      { label: 'Timeline',                           hint: 'Affects what can be included in the first release and what to defer to the next iteration' },
    Q19b:     { label: 'Do you already have a domain?',      hint: 'Domain = the website address, e.g. yourcompany.com' },
    Q20:      { label: 'Existing website / system to integrate with', hint: 'Integration with existing systems affects platform choice and total cost' },
    Q21:      { label: 'Existing text status',               hint: 'Without ready text, development takes 2–3× longer and may require additional copywriting' },
    Q22:      { label: 'Visual materials',                   hint: 'Professional photo/video content significantly improves conversion, especially for high-price products' },
    Q21b:     { label: 'Which pages are needed?',            hint: 'Check all required ones. The home page is always included.' },
    Q23:      { label: 'Reviews / social proof',             hint: 'Social proof reduces purchase risk — each proof element increases trust' },
    Q_SEO1:   { label: 'Main geographic target',             hint: 'Determines URL structure, hreflang tags and Google Business Profile requirement' },
    Q_SEO2:   { label: 'Local SEO',                          hint: 'If the business has a physical address — Google Business Profile and local schema.org are mandatory' },
    Q_SEO3:   { label: 'Main keywords (after research)',     hint: 'One per line. If no research yet — leave blank, keywords will be suggested automatically based on your niche', placeholder: 'coffee machines latvia\nespresso machine buy\nbest coffee machine riga' },
    Q_SEO4:   { label: 'Content marketing',                  hint: 'Affects SEO structure — whether a blog/resource section with a content plan is needed' },
    Q_SEO5:   { label: 'Image SEO',                          hint: 'Image file names and alt texts are automatically generated based on product/service name and keywords' },
    Q_SEO6:   { label: 'Structured data / Schema.org',       hint: 'Rich snippets in Google results — automatically generated code based on project type' },
    Q_EM1:    { label: 'Is email marketing planned for this project?', hint: 'Email marketing = automated emails to clients (welcome, follow-up, newsletter etc.)' },
    Q_EM2:    { label: 'Email platform',                     hint: 'Choice depends on contact count, automation needs and budget' },
    Q_EM3:    { label: 'Which automation scenarios are needed?', hint: 'Each scenario = an automatic email sequence triggered by a specific action' },
    Q_EM4:    { label: 'Personalisation level',              hint: 'Personalisation = email contains the specific client\'s name, purchase history, location etc.' },
    Q_EM5:    { label: 'Email list status',                  hint: 'Existing contact count affects platform choice and migration needs' },
    Q_EM6:    { label: 'Integrations with other systems',    hint: 'The email platform can automatically receive data from these systems' },
    Q24:      { label: 'Visual style',                       hint: 'Style must match the audience — premium clients expect a premium look' },
    Q25:      { label: 'Existing brand identity',            hint: 'If there\'s a brand book — the system integrates it; if not — it generates a starter colour palette and typography' },
    Q25b:     { label: 'What do you NOT want on the website?', hint: 'Helps avoid unnecessary revisions. Check everything you dislike.' },
    Q26:      { label: 'Inspiration websites',               hint: 'URLs or names — what visual direction appeals to you?', placeholder: 'https://apple.com\nhttps://stripe.com\nlinear.app' },
    EC1:      { label: 'Product catalogue structure',        hint: 'Determines catalogue, filter and product page architecture' },
    EC1_count:{ label: 'Number of products (approx.)',       placeholder: 'e.g. 15 or 200+' },
    EC2:      { label: 'Payment methods',                    hint: 'Check all required — the system will recommend the optimal integration' },
    EC3:      { label: 'Delivery methods',                   hint: 'Based on selection — the system will generate the required API integration list' },
    EC3_geo:  { label: 'Delivery geography' },
    EC4:      { label: 'Checkout process',                   hint: 'Simpler checkout = fewer abandoned carts; multi-step = better data collection' },
    EC5:      { label: 'User accounts',                      hint: 'Accounts let customers track orders and build loyalty; without them — faster checkout' },
    EC6:      { label: 'Inventory management',               hint: 'Automatic tracking is needed if there are multiple products or selling on multiple platforms' },
    EC9_email:{ label: 'Email marketing platform',           hint: 'Klaviyo is the best choice for e-commerce — deep Shopify/WooCommerce integration' },
    EC10:     { label: 'Additional e-commerce features',     hint: 'Only check genuinely needed ones — each feature increases development time and cost' },
    EC11:     { label: 'Additional e-commerce requirements', hint: 'What is not covered in the previous questions?', placeholder: 'e.g. Integration with a specific warehouse system, specific checkout flow...' },
    C_CONTACT_PREF: { label: 'How would you like to proceed?', hint: 'Choose the format that works best for you after the questionnaire is submitted' },
    C1:           { label: 'First and last name',                hint: 'How you would like to be addressed', placeholder: 'e.g. Anna Smith' },
    C2:           { label: 'Email address',                      hint: 'A confirmation and project concept will be sent to this address', placeholder: 'e.g. anna@example.com' },
    C3:           { label: 'Phone number',                       hint: 'Optional — if you prefer communication by phone', placeholder: 'e.g. +371 20 000 000' },
    CLIENT_FILES: { label: 'Material upload',                    hint: 'Optional. Logo, brand guidelines, reference material or document. PNG · JPG · SVG · PDF · DOCX · Max 5 MB each.' },
    C4:           { label: 'How would you like to receive the project concept?', hint: 'We\'ll prepare a detailed concept and send it in your preferred format' },
    C5:           { label: 'Additional comments or questions',   hint: 'Optional — anything else you\'d like to add', placeholder: 'Any additional comments, requirements or questions...' },
  },
  options: {
    // Q0d
    lv: 'Latvian', en: 'English', ru: 'Russian', multi: 'Multilingual',
    // Q1
    fizisks_produkts: 'Physical product', fizisks_plus_digitalais: 'Physical + digital',
    digitalais_produkts: 'Digital product', pakalpojums_vienreizejs: 'One-time service',
    pakalpojums_abonements: 'Subscription service', konsultacijas: 'Consulting',
    saas: 'SaaS / platform', apmacibas: 'Training / live course',
    sporta_klubs: 'Sports club / team', organizacija_ngo: 'Organization / NGO',
    pasazibu_vieta: 'Event venue / institution', informativi: 'Informational website',
    // Q2
    vienreizejs_pirkums: 'One-time purchase', abonements: 'Monthly subscription',
    lead_generesana: 'Lead generation', projektu_darbs: 'Project work',
    affiliate: 'Affiliate / commission', freemium: 'Freemium → upsell',
    biedru_maksas: 'Membership fees', sponsoresana_ziedo: 'Sponsorship / donations',
    nav_ienakumi: 'No revenue model',
    // Q3
    lidz_50: 'Up to €50', '50_200': '€50–200', '200_1000': '€200–1,000',
    '1000_5000': '€1,000–5,000', '5000_plus': '€5,000+', individuali: 'Individual (by request)',
    // Q4
    lidz_1000: 'Up to €1,000', '5000_20000': '€5,000–20,000',
    '20000_plus': '€20,000+', nav_definets: 'Not yet defined',
    // Q5
    b2c: 'B2C', b2b_mazie: 'B2B — small businesses', b2b_videjie: 'B2B — medium businesses',
    b2b_lielie: 'B2B — large companies', abi: 'Both (B2B and B2C)',
    // Q6
    visi: 'All ages',
    // Q7
    'ietaupīt_laiku': 'Save time', 'ietaupīt_naudu': 'Save money',
    palielinat_ienakumus: 'Increase income', veseliba: 'Improve health / wellbeing',
    apgut_prasmi: 'Learn a new skill', automatizacija: 'Automate a process',
    'tehniska_problēma': 'Solve a technical problem',
    // Q8
    citi_pakalpojumi: 'Other service providers', diy: 'DIY / self-learning',
    bezmaksas: 'Free solutions', citi_produkti: 'Other products', neka: 'Nothing — brand new problem',
    // Q9
    dargi: 'Too expensive', sarezkiti: 'Too complicated',
    nav_personalizacijas: 'No personalisation', nav_atbalsta: 'Insufficient support',
    leni: 'Too slow / long process', nav_uticamibas: 'No trust / proof',
    // Q11
    atrakais_rezultats: 'Faster result', zemaka_cena: 'Lower price for similar quality',
    augstaka_kvalitate: 'Higher quality', specializacija: 'Niche specialisation',
    unikala_metode: 'Unique method / process', personigaka: 'More personal approach',
    labaka_garantija: 'Better guarantee',
    // Q13
    naudas_atgrieshana: 'Money-back guarantee', bezmaksas_izmeginas: 'Free trial period',
    rezultatu_garantija: 'Results guarantee',
    // Q14
    pirkt_tultit: 'Buy now', konsultacija: 'Book a consultation / call',
    lead_form: 'Leave contact details', lejupielade: 'Download free resource',
    registracija: 'Register on the platform', zinojums: 'Send a message',
    klut_par_biedru: 'Become a member', uzzina_grafiku: 'View schedule / events',
    skatit_rezultatus: 'View results / statistics', sazinaties: 'Contact the organisation',
    // Q15
    tultitejs_pirkums: 'Immediate purchase', lead_personiga: 'Lead → sell personally',
    demo: 'Demo / consultation request', abonesanas: 'Subscribe',
    // Q16
    hero_cta_checkout: 'Hero → CTA → Checkout', hero_benefits_proof_cta: 'Hero → Benefits → Proof → CTA',
    garais: 'Hero → Problem → Solution → Proof → Offer → CTA',
    hero_lead: 'Hero → Lead form', multistep: 'Multi-step funnel',
    // Q17
    '500_2000': '€500–2,000', '2000_10000': '€2,000–10,000',
    '10000_plus': '€10,000+', nav_noteikts: 'Not yet determined',
    // Q18
    nav_preferences: 'No preference — recommendation needed',
    // Q18b
    klients_pats: 'Client manages', 'izstradatājs': 'Developer / agency',
    nav_izmaiņu: 'No regular changes',
    // Q18c
    wordpress_admin: 'WordPress / Webflow / Shopify admin', pashu_admin: 'Custom admin panel',
    headless_cms: 'Headless CMS', nav_zinams: 'Unknown — need recommendation',
    // Q18d
    cpanel: 'cPanel / shared hosting', vps: 'VPS server',
    cloud: 'Managed cloud', hibrid: 'Hybrid',
    // Q18e
    monolits: 'Monolith — everything in one place',
    split_cpanel_vps: 'Frontend → cPanel + Admin/API → VPS',
    abi_vps: 'Everything on VPS', headless_cdn: 'Headless: Frontend → CDN + API → server',
    // Q19
    '1_2_ned': '1–2 weeks', '1_menesis': '1 month', '2_3_menesi': '2–3 months',
    nav_steigas: 'No rush',
    // Q19b
    'ja_aktīvs': 'Yes — domain and hosting already set up',
    ja_tikai_domens: 'Yes — domain only, no hosting',
    'ne_vajag_palīdzibu': 'No — need help choosing', ne_pats_izvelecos: 'No — will choose myself',
    // Q20
    esosa_majaslapa: 'Yes — existing website (migration)', crm: 'Yes — CRM system',
    ecommerce: 'Yes — e-commerce system',
    // Q21
    gatavs: 'Ready text', aptuvens: 'Rough text',
    // Q22
    profesionalas: 'Professional photos / video', 'neformālas': 'Photos exist, not professional',
    nav_stock: 'None — will use stock / AI', vajag_sesiju: 'Photo/video shoot needed',
    // Q21b
    par_mums: 'About us / Team', pakalpojumi: 'Services / Products',
    blog: 'Blog / News', portfolio: 'Portfolio / Work examples',
    cenas: 'Pricing / Packages', kontakti: 'Contact', faq: 'FAQ',
    privatuma_politika: 'Privacy policy', lietosanas_noteikumi: 'Terms of use',
    karjera: 'Careers / Vacancies',
    // Q23
    rakstiskas: 'Written reviews', video: 'Video testimonials', case_studies: 'Case studies',
    // Q_SEO1
    latvija: 'Latvia', baltija: 'Latvia + Baltic states', es: 'EU / Europe',
    globali: 'Global',
    // Q_SEO2
    ja_fiziska: 'Yes — physical address / store', ja_zona: 'Yes — work in a specific area',
    ne_online: 'No — purely online business',
    // Q_SEO4
    faq_lapas: 'FAQ pages',
    // Q_SEO5
    auto_pilns: 'Full automation', auto_formula: 'Formula + manual fill', manuali: 'Manual',
    // Q_SEO6
    organization: 'Organization / LocalBusiness', product: 'Product + Review (e-commerce)',
    breadcrumb: 'BreadcrumbList', article: 'Article (blog)', service: 'Service',
    // Q_EM1
    ja_pilns: 'Yes — full automation', ja_newsletter: 'Yes — newsletter only',
    ja_transakciju: 'Yes — transactional emails only', nav_pagaidam: 'No, not planned yet',
    // Q_EM2
    brevo: 'Brevo (Sendinblue)', mailchimp: 'Mailchimp', klaviyo: 'Klaviyo',
    activecampaign: 'ActiveCampaign', omnisend: 'Omnisend',
    // Q_EM3
    welcome: 'Welcome sequence', abandoned_cart: 'Abandoned cart',
    post_purchase: 'Post-purchase', reengagement: 'Re-engagement',
    lead_nurturing: 'Lead nurturing', birthday: 'Birthday / anniversary',
    newsletter: 'Regular newsletter', transakciju: 'Transactional emails',
    // Q_EM4
    pamata: 'Basic', videja: 'Medium', augsta: 'High', nav_vajadziga: 'Not needed',
    // Q_EM5
    virs_5000: 'Over 5,000 contacts', ir_cita_sistema: 'Existing system — needs migration',
    // Q_EM6
    forma: 'Contact form / landing page form', sms: 'SMS channel alongside email',
    analytics: 'Google Analytics / Meta Pixel',
    // Q0e
    jauns: 'New project', redesign: 'Redesign existing website',
    // RD2
    nekonverte: 'Not converting', novecojis_dizains: 'Outdated design',
    lena: 'Slow / technically outdated', gruti_atjauninat: 'Hard to update content',
    nav_mobilajam: 'Not mobile-friendly', seo_problemas: 'SEO problems',
    mainijies_bizness: 'Business / product has changed',
    // RD3
    brends: 'Brand / colours / fonts', struktura: 'Structure / section order',
    teksts: 'Existing text / copy', foto: 'Existing photos / video',
    url_struktura: 'URL structure',
    // RD4
    dizains: 'Design', konversija: 'Conversion elements', tehnologija: 'Technology / platform',
    atrums: 'Speed', seo: 'SEO', mobils: 'Mobile version',
    // RD5
    wordpress: 'WordPress', webflow: 'Webflow', shopify: 'Shopify',
    wix_squarespace: 'Wix / Squarespace', custom: 'Custom code',
    // Q24
    minimalistisks: 'Minimalist', bold: 'Bold / aggressive', korporativs: 'Professional / corporate',
    silts: 'Warm / personal', radoss: 'Creative / experimental', premium: 'Luxury / premium',
    // Q25
    pilna_gramata: 'Full brand book', logo_krasas: 'Logo and colour palette',
    tikai_logo: 'Logo only',
    // Q25b
    nav_stock_foto: 'Stock photo people', nav_tumss: 'Dark background / dark mode as default',
    nav_animacijas: 'Too many animations', nav_popups: 'Aggressive popups',
    nav_sarezgits: 'Complex navigation', nav_daudz_krasu: 'Too many colours',
    nav_korporativs: 'Corporate, cold style', nav_vecmodigs: 'Outdated, "2010s" look',
    // EC1
    single: 'Single product / single SKU', multi_single_cat: 'Multiple products, one category',
    multi_multi_cat: 'Multiple products, multiple categories',
    variants: 'Products with variants', konfigurators: 'Products with configurator',
    // EC2
    bank_transfer: 'Bank transfer', cash: 'Cash (pickup)',
    // EC3
    latvijas_pasts: 'Latvia Post', pickup: 'Store / warehouse pickup',
    // EC4
    one_page: 'Single-page checkout', multi_step: 'Multi-step checkout', express: 'Express checkout',
    // EC5
    brivpratiga: 'Optional registration', obligata: 'Mandatory registration', b2b: 'B2B accounts',
    // EC6
    manuala: 'Manual (CMS admin)', 'automātiska': 'Automatic stock tracking',
    erp: 'ERP / WMS integration', dropshipping: 'Dropshipping', print_on_demand: 'Print-on-demand',
    // EC10
    kuponi: 'Coupon / promo codes', davanu_kartes: 'Gift cards', lojalitate: 'Loyalty programme',
    upsell: 'Upsell / Cross-sell recommendations', atsauksmes: 'Product reviews and ratings',
    wishlist: 'Wishlist', salidzinasana: 'Product comparison',
    back_in_stock: 'Back-in-stock notification', daudzvalodu: 'Multilingual support',
    // C_CONTACT_PREF
    price_consult: 'Discuss price', no_contact: 'No contact (submission only)',
    // C4
    email: 'By email', zvans: 'Video call', 'tikšanās': 'In-person meeting',
    // Generic
    cits: 'Other', nav: 'No',
  },
  qopts: {
    // Question-specific overrides for ambiguous values
    Q13:      { nav: 'No guarantee' },
    Q17:      { lidz_500: 'Up to €500' },
    Q18c:     { nav: 'Not needed' },
    Q20:      { nav: 'No — fresh start', crm: 'Yes — CRM system', ecommerce: 'Yes — e-commerce system' },
    Q21:      { nav: 'None — to be written from scratch' },
    Q23:      { nav: 'None — first product' },
    Q_SEO4:   { nav: 'Not planned', blog: 'Blog / articles' },
    Q_EM5:    { nav: 'None — starting from zero', lidz_500: 'Up to 500 contacts', '500_5000': '500–5,000 contacts' },
    Q_EM6:    { nav: 'No integrations needed', crm: 'CRM (HubSpot, Pipedrive, Salesforce)', ecommerce: 'E-commerce platform (Shopify, WooCommerce)' },
    EC3_geo:  { latvija: 'Latvia only', baltija: 'Latvia + Baltic states', es: 'EU', starptautiski: 'International' },
    EC5:      { nav: 'No — guest checkout only' },
    EC9_email:{ nav: 'No / later' },
  },
  groups: {
    EC2: { 'Kartes': 'Cards', 'Digital Wallets': 'Digital Wallets', 'Banku maksājumi (Latvija / Baltija)': 'Bank payments (Latvia / Baltics)', 'Nomaksa / BNPL': 'Instalment / BNPL', 'Citi': 'Other' },
    EC3: { 'Pakomāti': 'Parcel lockers', 'Kurjerpiegāde': 'Courier delivery', 'Pašsavākšana': 'Self-collection' },
  },
  review: {
    'Projekts': 'Project', 'Klients': 'Client', 'Valoda': 'Language',
    'Produkta tips': 'Product type', 'Ienākumu modelis': 'Revenue model', 'Cena': 'Price',
    'Klients (segments)': 'Client (segment)', 'Konversijas mērķis': 'Conversion goal',
    'Platforma': 'Platform', 'Budžets': 'Budget', 'Termiņš': 'Timeline',
    'Vizuālais stils': 'Visual style', '— Iesniedzējs': 'Submitted by',
    'E-pasts': 'Email', 'Tālrunis': 'Phone', 'nav aizpildīts': 'not filled',
  },
};

// ─── i18n Helpers ─────────────────────────────────────────────────────────────

function getLang() { return localStorage.getItem('lang') || 'lv'; }

function tSec(s, f) {
  if (getLang() === 'lv') return s[f];
  return EN_T.sections[s.id]?.[f] || s[f];
}

function tQ(q, f) {
  if (getLang() === 'lv') return q[f] || '';
  if (f === 'placeholder') return EN_T.questions[q.id]?.placeholder || q.placeholder || '';
  return EN_T.questions[q.id]?.[f] || q[f] || '';
}

function tOpt(q, o) {
  if (getLang() === 'lv') return o.label;
  return EN_T.qopts?.[q.id]?.[o.value] || EN_T.options?.[o.value] || o.label;
}

function tGroup(q, g) {
  if (getLang() === 'lv') return g.label;
  return EN_T.groups?.[q.id]?.[g.label] || g.label;
}

// ─── State ────────────────────────────────────────────────────────────────────

const state = {
  step: 0,
  answers: {},
  ecActive: false,
  redesignActive: false,
  sections: [],
  lastResult: null,
  direction: 'forward',
};

// ─── Utilities ────────────────────────────────────────────────────────────────

function slugify(text) {
  return (text || '')
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function val(id) { return state.answers[id]; }
function isArr(v) { return Array.isArray(v); }
function hasVal(id) {
  const v = val(id);
  if (!v) return false;
  if (isArr(v)) return v.length > 0;
  return v.trim().length > 0;
}

function rebuildSections() {
  const types  = val('Q_TYPE') || [];
  const hasEc  = isArr(types) ? types.includes('ecommerce')     : types === 'ecommerce';
  const hasBiz = isArr(types) ? types.includes('business_site') : types === 'business_site';
  const hasIos = isArr(types) ? types.includes('ios_app')       : types === 'ios_app';

  state.ecActive = hasEc;
  state.sections = [...BASE_SECTIONS];

  // S3: E-Commerce — aiz S2 (vibe, index 2), tātad insertAt=3
  // S4: Logistics  — aiz S3 (ja tas ievietots) vai aiz S2
  let insertAt = 3;
  if (hasEc)            { state.sections.splice(insertAt, 0, EC_TRANS_SECTION); insertAt++; }
  if (hasEc || hasBiz)  { state.sections.splice(insertAt, 0, LOGISTICS_SECTION); insertAt++; }
  if (hasIos)           { state.sections.splice(insertAt, 0, IOS_SECTION); }

  state.sections.push(CONTACT_SECTION);
  state.sections.push(REVIEW_SECTION);
}

// ─── Blueprint builder ────────────────────────────────────────────────────────

function buildBlueprint() {
  const a    = state.answers;
  const name = a['Q_name'] || 'untitled-project';
  const slug = slugify(name);
  const types = a['Q_TYPE'] || [];

  return {
    PROJECT_META: {
      name,
      slug,
      client:       a['Q_client'] || '',
      locale:       'lv',
      date_created: new Date().toISOString(),
    },
    PROJECT_TYPE: isArr(types) ? types : [types],
    GOAL_MODEL: {
      revenue_model:    '',
      conversion_action:'',
      conversion_type:  '',
      funnel_path:      '',
    },
    TARGET_PROFILE: {
      segment:    '',
      age_range:  [],
    },
    COMPETITION_MAP: {
      competitors:     [],
      differentiators: [],
    },
    OFFER_STRUCTURE: {
      price_point:  '',
      core_outcome: '',
    },
    GOAL_CONVERSION: {
      action:      '',
      type:        '',
      funnel_path: '',
    },
    TECH_REQUIREMENTS: {
      budget:       '',
      platform:     a['Q_LOGISTICS']    || [],
      transactions: a['Q_TRANSACTIONS'] || [],
      payments:     a['Q_PAYMENTS']     || [],
      deadline:     '',
    },
    CONTENT_STATUS: {
      status:      a['Q_CONTENT'] || [],
      text:        '',
      visuals:     '',
      social_proof:[],
    },
    REDESIGN_CONTEXT: (isArr(types) ? types.includes('redesign') : types === 'redesign') ? {
      _active: true,
      existing_url:      '',
      problems:          [],
      keep:              [],
      change_priority:   [],
      existing_platform: '',
    } : { _active: false },
    DESIGN_DIRECTION: {
      style:           a['Q_VIBE']   || [],
      motion:          a['Q_MOTION'] || '',
      brand_assets:    '',
      inspiration_refs:[],
    },
    PROJECT_SCOPE: {
      deadline:     '',
      revenue_goal: '',
      extras:       a['Q_EXTRAS'] || [],
    },
    SEO_CONFIG: {
      geo_target:        (a['Q_EXTRAS'] || []).includes('seo') ? 'requested' : '',
      local_seo:         '',
      keywords:          [],
    },
    EMAIL_CONFIG: {
      active:   '',
      platform: '',
    },
    ECOMMERCE_CONFIG: state.ecActive ? {
      _active:  true,
      catalog:  { structure: (a['Q_TRANSACTIONS'] || []).includes('catalog') ? 'yes' : '' },
      payments: { methods: a['Q_PAYMENTS'] || [] },
      shipping: { methods: (a['Q_LOGISTICS'] || []).includes('shipping') ? ['omniva', 'dpd'] : [] },
      checkout: { flow: (a['Q_TRANSACTIONS'] || []).includes('cart') ? 'standard' : '' },
      accounts: { type: (a['Q_LOGISTICS'] || []).includes('accounts') ? 'full' : 'guest' },
      inventory:{ management: (a['Q_LOGISTICS'] || []).includes('stock') ? 'yes' : '' },
      subscriptions: (a['Q_TRANSACTIONS'] || []).includes('subscriptions'),
    } : { _active: false },
    CONTACT: {
      name:           a['C1'] || '',
      email:          a['C2'] || '',
      phone:          a['C3'] || '',
      contact_pref:   a['C_CONTACT_PREF'] || '',
      concept_format: a['C4'] || '',
      notes:          a['C5'] || '',
    },
    PHASE_RESOURCES: {
      _info: 'Aizpildi pirms izstrādes sākšanas — resursi un papildprasības katrai fāzei.',
      GLOBAL: { resources: [], notes: '' },
      S1: { resources: [], extra_requirements: '' },
      S2: { resources: [], extra_requirements: '' },
      S3: { resources: [], extra_requirements: '' },
      S4: { resources: [], extra_requirements: '' },
      S5: { resources: [], extra_requirements: '' },
    },
    SECTION_NOTES: Object.fromEntries(
      Object.entries(state.answers)
        .filter(([k, v]) => k.startsWith('notes_') && v)
        .map(([k, v]) => [k.replace('notes_', ''), v])
    ),
    CLIENT_FILES: _clientFiles
      .filter(f => f.tempPath)
      .map(f => ({ name: f.name, path: f.tempPath })),
  };
}

// ─── Render ───────────────────────────────────────────────────────────────────

function render(direction = 'forward') {
  rebuildSections();
  renderSidebar();
  renderProgress();
  renderSection(direction);
  renderNavButtons();
}

function renderSidebar() {
  const nav  = document.getElementById('sidebar-nav');
  const lang = getLang();
  const items = state.sections.map((s, i) => {
    const isDone   = i < state.step;
    const isActive = i === state.step;
    return `<div class="nav-item ${isActive ? 'active' : ''} ${isDone ? 'done' : ''} ${s.ec ? 'ec-badge' : ''}"
                 onclick="goToStep(${i})">
      <div class="nav-letter">${s.letter}</div>
      <div class="nav-check">
        <svg viewBox="0 0 12 12" fill="none">
          <path d="M2 6.5L4.5 9L10 3" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <div class="nav-title">${tSec(s, 'title')}</div>
    </div>`;
  }).join('');

  const guideLabel = lang === 'en' ? 'Guide' : 'Instrukcijas';
  const guideTitle = lang === 'en' ? 'Instructions and explanations' : 'Instrukcijas un skaidrojumi';
  nav.innerHTML = items + `
    <div class="sidebar-guide-wrap">
      <a href="guide.html" class="sidebar-guide-link" target="_blank" title="${guideTitle}">
        <span class="sidebar-guide-icon">?</span>
        <span class="sidebar-guide-text">${guideLabel}</span>
      </a>
    </div>`;
}

function renderProgress() {
  const total = state.sections.length;
  const pct   = total > 1 ? (state.step / (total - 1)) * 100 : 0;
  document.getElementById('progress-fill').style.width = `${pct}%`;
  document.getElementById('step-label').textContent = `${state.step + 1} / ${total}`;
  const _sc = state.sections[state.step];
  document.getElementById('step-counter').textContent = _sc ? tSec(_sc, 'title') : '';
}

function renderNavButtons() {
  const btn_back = document.getElementById('btn-back');
  const btn_next = document.getElementById('btn-next');
  const s = state.sections[state.step];

  btn_back.disabled = state.step === 0;

  if (s?.isReview) {
    btn_next.style.display = 'none';
  } else {
    btn_next.style.display = '';
    const lang = localStorage.getItem('lang') || 'lv';
    const label = lang === 'en' ? 'Continue' : 'Turpināt';
    btn_next.innerHTML = `<span data-i18n="btn_next">${label}</span><svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M6 3L11 8L6 13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
  }
}

function renderSection(direction = 'forward') {
  const wrap = document.getElementById('section-wrap');
  const s    = state.sections[state.step];
  if (!s) return;

  wrap.innerHTML = s.isReview ? renderReview() : renderQuestionsSection(s);

  if (direction !== 'refresh') {
    wrap.className = direction === 'back' ? 'section-enter-back' : 'section-enter';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Restore values
  restoreAnswers();
}

function renderQuestionsSection(s) {
  const lang    = getLang();
  const eyebrow = lang === 'en' ? `Section ${s.letter}` : `Sadaļa ${s.letter}`;
  const notesId = `notes_${s.id}`;
  const notesLabel = lang === 'en' ? 'Additional notes for this section' : 'Papildu piezīmes šai sadaļai';
  const notesPh    = lang === 'en' ? 'Any other requirements or context...' : 'Citas prasības vai konteksts...';
  return `
    <div class="section-header">
      <div class="section-eyebrow">${eyebrow}</div>
      <h1 class="section-title">${tSec(s, 'title')}</h1>
      <p class="section-subtitle">${tSec(s, 'subtitle')}</p>
    </div>
    ${s.questions.map(q => renderQuestion(q, s.letter)).join('')}
    <div class="q-card q-card-notes">
      <div class="q-label q-label-notes">${notesLabel}</div>
      <textarea class="q-input q-textarea" id="${notesId}"
        placeholder="${notesPh}"
        oninput="setAnswer('${notesId}', this.value)">${state.answers[notesId] || ''}</textarea>
    </div>
  `;
}

function renderQuestion(q, sectionLetter) {
  let body = '';
  const guideId = sectionLetter ? `s${sectionLetter}` : '';
  const guideBtn = guideId
    ? `<button class="q-guide-btn" onclick="openGuideOverlay('${guideId}')" title="Learn more / Uzzināt vairāk">?</button>`
    : '';

  if (q.type === 'text') {
    body = `<input class="q-input" id="${q.id}" type="text" placeholder="${tQ(q, 'placeholder')}" value="${state.answers[q.id] || ''}" oninput="setAnswer('${q.id}', this.value)">`;
  } else if (q.type === 'textarea') {
    body = `<textarea class="q-input q-textarea" id="${q.id}" placeholder="${tQ(q, 'placeholder')}" oninput="setAnswer('${q.id}', this.value)">${state.answers[q.id] || ''}</textarea>`;
  } else if (q.type === 'radio') {
    body = renderRadioList(q);
  } else if (q.type === 'checkbox') {
    body = q.groups ? renderGroupedChips(q) : renderChips(q);
  } else if (q.type === 'chip-visual') {
    body = `<div id="chips-container-${q.id}">${renderVisualChips(q)}</div>`;
  } else if (q.type === 'files') {
    body = renderFileUploadZone(q);
  }

  // Extra sub-question
  if (q.extra) {
    if (q.extra.type === 'radio') {
      body += `<div style="margin-top:16px">
        <div class="q-hint" style="margin-bottom:8px">${tQ(q.extra, 'label')}</div>
        ${renderRadioList(q.extra)}
      </div>`;
    } else {
      body += `<div style="margin-top:12px">
        <input class="q-input" id="${q.extra.id}" type="text" placeholder="${tQ(q.extra, 'placeholder')}" oninput="setAnswer('${q.extra.id}', this.value)">
      </div>`;
    }
  }

  const qHint = tQ(q, 'hint');
  return `
    <div class="q-card" id="card-${q.id}">
      <div class="q-label-row">
        <div class="q-label">${tQ(q, 'label')} ${q.required ? '<span class="q-required">*</span>' : ''}</div>
        ${guideBtn}
      </div>
      ${qHint ? `<div class="q-hint">${qHint}</div>` : ''}
      ${body}
    </div>
  `;
}

function renderChips(q) {
  const lang = getLang();
  return `<div class="chips-wrap" id="chips-${q.id}">
    ${q.options.map(o => `
      <div class="chip ${isSelected(q.id, o.value) ? 'selected' : ''}"
           onclick="toggleChip('${q.id}', '${o.value}', ${q.type === 'radio'}, this)">
        ${tOpt(q, o)}
        ${o.badge ? `<span class="chip-badge">${lang === 'en' && o.badge === 'E-komercija' ? 'E-commerce' : o.badge}</span>` : ''}
        ${o.sub ? `<span class="chip-sub">${o.sub}</span>` : ''}
      </div>
    `).join('')}
  </div>`;
}

function renderGroupedChips(q) {
  return q.groups.map(g => `
    <div style="margin-bottom:12px">
      <div class="q-hint" style="margin-bottom:6px;margin-top:4px">${tGroup(q, g)}</div>
      <div class="chips-wrap">
        ${g.options.map(o => `
          <div class="chip ${isSelected(q.id, o.value) ? 'selected' : ''}"
               onclick="toggleChip('${q.id}', '${o.value}', false, this)">
            ${tOpt(q, o)}
            ${o.sub ? `<span style="font-size:11px;opacity:0.75"> · ${o.sub}</span>` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

function renderVisualChips(q) {
  const { recommended, less } = getChipRelevance(q.id);
  const hasHints = recommended.size > 0;
  return `<div class="chips-visual">
    ${q.options.map(o => {
      const sel    = isSelected(q.id, o.value);
      const isRec  = recommended.has(o.value);
      const isLess = less.has(o.value);
      const cls = ['chip-visual',
        sel                   ? 'selected'                : '',
        !sel && isRec         ? 'chip-visual--recommended' : '',
        !sel && isLess        ? 'chip-visual--less'        : '',
      ].filter(Boolean).join(' ');
      return `
      <div class="${cls}"
           onclick="toggleChip('${q.id}', '${o.value}', ${!q.multi}, this)">
        ${o.icon ? `<span class="chip-visual-icon">${o.icon}</span>` : ''}
        <span class="chip-visual-label">${tOpt(q, o)}</span>
        ${o.desc ? `<span class="chip-visual-desc">${o.desc}</span>` : ''}
        ${isRec && !sel && hasHints ? '<span class="chip-visual-hint">✦</span>' : ''}
      </div>`;
    }).join('')}
  </div>`;
}

function renderRadioList(q) {
  return `<div class="radio-list">
    ${q.options.map((o, i) => `
      <div class="radio-row ${isSelected(q.id, o.value) ? 'selected' : ''}"
           onclick="selectRadio('${q.id}', '${o.value}', this)">
        <div class="radio-dot"><div class="radio-dot-fill"></div></div>
        <div class="radio-letter">${String.fromCharCode(97 + i)}.</div>
        <div class="radio-text">
          ${tOpt(q, o)}
          ${(o.sub || o.sub_en) ? `<div class="radio-sub">${getLang() === 'en' && o.sub_en ? o.sub_en : (o.sub || '')}</div>` : ''}
        </div>
      </div>
    `).join('')}
  </div>`;
}

// ─── File Upload ──────────────────────────────────────────────────────────────

const _clientFiles = []; // { name, size, tempPath }

function renderFileUploadZone(q) {
  const lang = getLang();
  const dropLabel = lang === 'en' ? 'Drop files here or click to select' : 'Vilkt failus šeit vai klikšķināt lai izvēlētos';
  const helpText  = lang === 'en' ? 'PNG · JPG · SVG · PDF · DOCX · Max 5 MB' : 'PNG · JPG · SVG · PDF · DOCX · Max 5 MB';
  return `
    <div class="upload-zone" id="upload-zone-${q.id}"
         onclick="document.getElementById('file-input-${q.id}').click()"
         ondragover="event.preventDefault()"
         ondrop="handleFileDrop(event, '${q.id}')">
      <input type="file" id="file-input-${q.id}" multiple
             accept=".png,.jpg,.jpeg,.svg,.pdf,.doc,.docx"
             style="display:none" onchange="handleFileSelect(event, '${q.id}')">
      <div class="upload-zone-icon">↑</div>
      <div class="upload-zone-label">${dropLabel}</div>
      <div class="upload-zone-hint">${helpText}</div>
    </div>
    <div class="upload-file-list" id="upload-list-${q.id}"></div>
  `;
}

async function handleFileSelect(event, qId) {
  await processFiles(Array.from(event.target.files), qId);
  event.target.value = '';
}

function handleFileDrop(event, qId) {
  event.preventDefault();
  processFiles(Array.from(event.dataTransfer.files), qId);
}

async function processFiles(files, qId) {
  for (const file of files) {
    if (file.size > 5 * 1024 * 1024) {
      alert(`Fails "${file.name}" ir pārāk liels (max 5 MB).`);
      continue;
    }
    await uploadClientFile(file, qId);
  }
}

async function uploadClientFile(file, qId) {
  const base64 = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload  = e => resolve(e.target.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
  try {
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fileName: file.name, data: base64, mimeType: file.type }),
    });
    const data = await res.json();
    if (data.success) {
      _clientFiles.push({ name: file.name, size: file.size, tempPath: data.tempPath });
      setAnswer('CLIENT_FILES', _clientFiles.map(f => f.tempPath));
      updateUploadedFilesList(qId);
    } else {
      alert(`Kļūda augšupielādējot "${file.name}": ${data.error}`);
    }
  } catch {
    alert(`Servera kļūda — fails netika augšupielādēts.`);
  }
}

function removeClientFile(idx, qId) {
  _clientFiles.splice(idx, 1);
  setAnswer('CLIENT_FILES', _clientFiles.map(f => f.tempPath));
  updateUploadedFilesList(qId);
}

function updateUploadedFilesList(qId) {
  const list = document.getElementById(`upload-list-${qId}`);
  if (!list) return;
  if (_clientFiles.length === 0) { list.innerHTML = ''; return; }
  list.innerHTML = _clientFiles.map((f, i) => `
    <div class="upload-file-item">
      <span class="upload-file-icon">${getFileIcon(f.name)}</span>
      <span class="upload-file-name">${f.name}</span>
      <span class="upload-file-size">${formatFileSize(f.size)}</span>
      <button class="upload-file-remove" onclick="removeClientFile(${i}, '${qId}')" title="Noņemt">×</button>
    </div>
  `).join('');
}

function formatFileSize(bytes) {
  if (!bytes) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getFileIcon(name) {
  const ext = name.split('.').pop().toLowerCase();
  if (['png','jpg','jpeg','svg','webp','gif'].includes(ext)) return '🖼';
  if (ext === 'pdf') return '📄';
  if (['doc','docx'].includes(ext)) return '📝';
  return '📎';
}

function renderReview() {
  const a    = state.answers;
  const slug = slugify(a['Q_name'] || 'untitled');
  const lang = getLang();
  const rv   = EN_T.review;
  const tRv  = k => lang === 'en' ? (rv[k] || k) : k;

  function fmtArr(id) {
    const v = a[id];
    if (!v) return null;
    return isArr(v) ? (v.length ? v.join(', ') : null) : v;
  }

  const items = [
    { label: 'Projekts',          value: a['Q_name'] },
    { label: 'Klients',           value: a['Q_client'] },
    { label: 'Projekta tips',     value: fmtArr('Q_TYPE') },
    { label: 'Vizuālais stils',   value: fmtArr('Q_VIBE') },
    { label: 'Animācija',         value: a['Q_MOTION'] },
    { label: 'Saturs',            value: fmtArr('Q_CONTENT') },
    { label: 'Papildus',          value: fmtArr('Q_EXTRAS') },
    { label: 'E-Commerce',        value: fmtArr('Q_TRANSACTIONS') },
    { label: '— Iesniedzējs',     value: a['C1'] },
    { label: 'E-pasts',           value: a['C2'] },
    { label: 'Tālrunis',          value: a['C3'] || '—' },
  ];

  const empty    = lang === 'en' ? 'not filled' : 'nav aizpildīts';
  const gridItems = items.map(item => `
    <div class="review-card">
      <div class="review-card-label">${tRv(item.label)}</div>
      <div class="review-card-value ${!item.value ? 'empty' : ''}">${item.value || empty}</div>
    </div>
  `).join('');

  const eyebrow  = lang === 'en' ? 'Final step'             : 'Pēdējais solis';
  const title    = lang === 'en' ? 'Review & Generate'      : 'Pārskats & Ģenerēšana';
  const subtitle = lang === 'en'
    ? `Check the key information and submit. Project: <strong>${slug || 'project'}</strong>`
    : `Pārbaudi galveno informāciju un nosūti. Projekts: <strong>${slug || 'projekts'}</strong>`;
  const btnLabel = lang === 'en' ? 'Generate Blueprint'     : 'Ģenerēt Blueprint';

  return `
    <div class="section-header">
      <div class="section-eyebrow">${eyebrow}</div>
      <h1 class="section-title">${title}</h1>
      <p class="section-subtitle">${subtitle}</p>
    </div>
    <div class="review-grid">${gridItems}</div>
    <button class="btn-generate" onclick="generate(this)">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2L12.5 7.5H18L13.5 11L15.5 17L10 13.5L4.5 17L6.5 11L2 7.5H7.5L10 2Z" fill="white" opacity="0.9"/>
      </svg>
      ${btnLabel}
    </button>
  `;
}

// ─── Answer management ────────────────────────────────────────────────────────

function setAnswer(id, value) {
  state.answers[id] = value;
  saveState();
  // Notīr kļūdas indikatoru kad lauks tiek aizpildīts
  const card = document.getElementById('card-' + id);
  if (card && card.classList.contains('has-error') && hasVal(id)) {
    card.classList.remove('has-error');
  }
  if (id === 'Q_name') {
    const slugPreview = document.getElementById('slug-preview');
    if (slugPreview) slugPreview.textContent = slugify(value);
  }
}

function toggleChip(id, value, isRadio, el) {
  if (isRadio) {
    state.answers[id] = value;
    // Atbalsta gan vecā .chips-wrap/.chip, gan jaunā .chips-visual/.chip-visual
    const wrap = el.closest('.chips-visual') || el.closest('.chips-wrap');
    const chipSel = el.classList.contains('chip-visual') ? '.chip-visual' : '.chip';
    wrap.querySelectorAll(chipSel).forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
  } else {
    if (!isArr(state.answers[id])) state.answers[id] = [];
    const arr = state.answers[id];
    const idx = arr.indexOf(value);
    if (idx === -1) { arr.push(value); el.classList.add('selected'); }
    else            { arr.splice(idx, 1); el.classList.remove('selected'); }
  }

  // Notīr kļūdas indikatoru kad chip/radio tiek izvēlēts
  const card = document.getElementById('card-' + id);
  if (card && card.classList.contains('has-error') && hasVal(id)) {
    card.classList.remove('has-error');
  }

  // Adaptīvā filtrēšana — pārrender nākamo sadaļu chips
  if (id === 'Q_TYPE') {
    rebuildSections();
    renderSidebar();
    renderProgress();
    refreshChipContainer('Q_VIBE');
  }
  if (id === 'Q_VIBE') {
    refreshChipContainer('Q_MOTION');
  }

  // Mantotais EC triggers (vecā Q1 loģika)
  if (id === 'Q1') checkECTrigger();
  saveState();
}

function selectRadio(id, value, el) {
  state.answers[id] = value;
  el.closest('.radio-list').querySelectorAll('.radio-row').forEach(r => r.classList.remove('selected'));
  el.classList.add('selected');
  if (id === 'Q1') checkECTrigger();
  saveState();
}

function checkECTrigger() {
  const wasActive = state.ecActive;
  rebuildSections();
  if (wasActive !== state.ecActive) {
    renderSidebar();
    renderProgress();
  }
}

function isSelected(id, value) {
  const v = state.answers[id];
  if (isArr(v)) return v.includes(value);
  return v === value;
}

// Atgriež { recommended: Set, less: Set } balstoties uz iepriekšējo sadaļu atbildēm
function getChipRelevance(questionId) {
  const recommended = new Set();
  const less = new Set();

  if (questionId === 'Q_VIBE') {
    const types = val('Q_TYPE') || [];
    const arr = isArr(types) ? types : (types ? [types] : []);
    arr.forEach(t => {
      (CHIP_HINTS.Q_TYPE?.[t]?.recommend || []).forEach(v => recommended.add(v));
      (CHIP_HINTS.Q_TYPE?.[t]?.less      || []).forEach(v => less.add(v));
    });
  }
  if (questionId === 'Q_MOTION') {
    const vibes = val('Q_VIBE') || [];
    const arr = isArr(vibes) ? vibes : (vibes ? [vibes] : []);
    arr.forEach(v => {
      (CHIP_HINTS.Q_VIBE?.[v]?.recommend || []).forEach(m => recommended.add(m));
      (CHIP_HINTS.Q_VIBE?.[v]?.less      || []).forEach(m => less.add(m));
    });
  }
  recommended.forEach(v => less.delete(v)); // ja abos — recommended uzvar
  return { recommended, less };
}

// Pārrender chip-visual grid bez pilnas sadaļas pārzīmēšanas
function refreshChipContainer(questionId) {
  const container = document.getElementById('chips-container-' + questionId);
  if (!container) return;
  let q = null;
  for (const s of state.sections) {
    for (const qq of s.questions) {
      if (qq.id === questionId) { q = qq; break; }
    }
    if (q) break;
  }
  if (!q) return;
  container.innerHTML = renderVisualChips(q);
}

function restoreAnswers() {
  // Restore text/textarea
  document.querySelectorAll('.q-input').forEach(el => {
    const v = state.answers[el.id];
    if (v !== undefined) el.value = v;
  });
  // Chips and radios are rendered with selected class directly from state
  // Re-render file list if contact section is visible
  const list = document.getElementById('upload-list-CLIENT_FILES');
  if (list) updateUploadedFilesList('CLIENT_FILES');
}

// ─── Navigation ───────────────────────────────────────────────────────────────

function goNext() {
  const s = state.sections[state.step];
  if (s && !s.isReview) {
    const errorIds = (s.questions || [])
      .filter(q => q.required && !hasVal(q.id))
      .map(q => q.id);
    if (errorIds.length > 0) {
      // Remove previous error states
      document.querySelectorAll('.q-card.has-error').forEach(el => el.classList.remove('has-error'));
      errorIds.forEach(id => {
        const card = document.getElementById('card-' + id);
        if (card) card.classList.add('has-error');
      });
      const firstCard = document.getElementById('card-' + errorIds[0]);
      if (firstCard) firstCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
  }
  // Clear any lingering errors
  document.querySelectorAll('.q-card.has-error').forEach(el => el.classList.remove('has-error'));
  if (state.step < state.sections.length - 1) {
    state.step++;
    render('forward');
    _trackStep();
  }
}

function goBack() {
  if (state.step > 0) {
    state.step--;
    render('back');
  }
}

function goToStep(n) {
  if (n === state.step) return;
  state.direction = n > state.step ? 'forward' : 'back';
  state.step = n;
  render(state.direction);
  _trackStep();
}

function _trackStep() {
  const s = state.sections[state.step];
  if (s && window.AIOS_TRACK) {
    window.AIOS_TRACK('step_view', { step: s.letter || String(state.step), section: s.id });
  }
}

// ─── Generate ─────────────────────────────────────────────────────────────────

async function generate(btn) {
  if (!_spamCheck()) {
    btn.innerHTML = '⚠ Lūdzu aizpildi anketu uzmanīgi un mēģini vēlreiz.';
    btn.style.background = 'linear-gradient(135deg, #FF3B30, #FF6961)';
    return;
  }

  const projectName = state.answers['Q_name'];
  if (!projectName?.trim()) {
    alert('Lūdzu aizpildi projekta nosaukumu (sadaļa 0)');
    goToStep(0);
    return;
  }

  btn.classList.add('loading');
  btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" style="animation:spin 1s linear infinite">
    <circle cx="10" cy="10" r="8" stroke="white" stroke-width="2" stroke-dasharray="40" stroke-dashoffset="30"/>
  </svg> Ģenerē...`;

  const style = document.createElement('style');
  style.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
  document.head.appendChild(style);

  const blueprint = buildBlueprint();

  // Mēģina lokālo serveri — ja neatbild, izmanto EmailJS + download
  try {
    const ctrl = new AbortController();
    const timeout = setTimeout(() => ctrl.abort(), 2000);
    const res = await fetch(AIOS_CONFIG.apiSubmit, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(blueprint),
      signal: ctrl.signal,
    });
    clearTimeout(timeout);
    const data = await res.json();

    if (data.success) {
      state.lastResult = data;
      window.AIOS_TRACK?.('form_submit', { slug: data.slug, tier: data.tier });
      showSuccess(data);
    } else {
      throw new Error(data.error || 'Server error');
    }
  } catch (err) {
    // Lokālais serveris nav pieejams → EmailJS + lejupielāde
    if (err.name === 'AbortError' || err.message.includes('fetch')) {
      await submitViaEmail(blueprint, btn);
    } else {
      btn.classList.remove('loading');
      btn.innerHTML = `⚠ Kļūda: ${err.message}`;
      btn.style.background = 'linear-gradient(135deg, #FF3B30, #FF6961)';
    }
  }
}

// ─── EmailJS + Download fallback (publicētā versija) ──────────────────────────

// ⚙️ AIZPILDI SAVUS EMAILJS DATUS (emailjs.com → bezmaksas reģistrācija):
const EMAILJS_CONFIG = {
  serviceId:  'service_1j18rsc',   // piem. 'service_abc123'
  templateId: 'template_9ueg5cm',  // piem. 'template_xyz789'
  publicKey:  'owsnGJZxXaNalpwql',   // piem. 'AbCdEfGhIjKlMnOp'
};

async function submitViaEmail(blueprint, btn) {
  const slug     = blueprint.PROJECT_META?.slug || 'projekts';
  const jsonStr  = JSON.stringify(blueprint, null, 2);

  // 1. Lejupielāde — klients saņem failu lokāli
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = `${slug}-blueprint.json`;
  a.click();
  URL.revokeObjectURL(url);

  // 2. EmailJS — nosūta JSON uz taviem e-pasta adresi
  if (EMAILJS_CONFIG.serviceId !== 'YOUR_SERVICE_ID') {
    try {
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        {
          project_name: blueprint.PROJECT_META?.name || slug,
          project_slug: slug,
          blueprint_json: jsonStr,
          submitted_at: new Date().toLocaleString('lv-LV'),
        },
        EMAILJS_CONFIG.publicKey
      );
    } catch (emailErr) {
      console.warn('EmailJS kļūda:', emailErr);
    }
  }

  // 3. Parāda veiksmes ekrānu
  state.lastResult = { folderPath: `Fails lejupielādēts: ${slug}-blueprint.json` };
  showSuccess({ folderPath: `↓ Lejupielādēts: ${slug}-blueprint.json` });

  btn.classList.remove('loading');
}

function showSuccess(data) {
  const contact = state.answers['C1'] ? `, ${state.answers['C1']}` : '';
  const lang = localStorage.getItem('lang') || 'lv';
  const subText = lang === 'en'
    ? `Thank you${contact}! We will be in touch as soon as possible.`
    : `Paldies${contact}! Sazināsimies pēc iespējas ātrāk.`;
  document.getElementById('success-subtitle').textContent = subText;
  const pathEl = document.getElementById('success-path');
  if (pathEl && data.folderPath) {
    pathEl.textContent = data.folderPath;
    pathEl.classList.remove('hidden');
  }

  // Tier kopsavilkums (bez cenas)
  const summaryEl = document.getElementById('success-price');
  if (summaryEl && data.tier) {
    const lang2 = localStorage.getItem('lang') || 'lv';
    summaryEl.textContent = lang2 === 'en'
      ? `Project analysed · ${data.tier}`
      : `Projekts analizēts · ${data.tier}`;
    summaryEl.classList.remove('hidden');
  }

  // File actions (PDF + folder)
  const actionsEl = document.getElementById('success-file-actions');
  if (actionsEl && data.proposalPath) {
    actionsEl.classList.remove('hidden');
    // Reset PDF button state
    const btn = document.getElementById('btn-open-pdf');
    const btnText = document.getElementById('pdf-btn-text');
    if (btn && btnText) {
      btn.disabled = true;
      btnText.textContent = '⏳ Ģenerē PDF...';
    }
    generatePdfBackground(data.proposalPath);
  }

  document.getElementById('success-overlay').classList.remove('hidden');

  // Notīra saglabāto stāvokli — nākamreiz atvērot anketa būs tukša
  sessionStorage.removeItem(LS_KEY);
  state.answers  = {};
  state.step     = 0;
  state.ecActive = false;
}

async function generatePdfBackground(proposalPath) {
  try {
    const res = await fetch('/api/generate-pdf', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ proposalPath }),
    });
    const data = await res.json();
    const btn     = document.getElementById('btn-open-pdf');
    const btnText = document.getElementById('pdf-btn-text');
    if (!btn || !btnText) return;
    if (data.success && data.pdfPath) {
      state.lastResult = state.lastResult || {};
      state.lastResult.pdfPath = data.pdfPath;
      btn.disabled = false;
      btnText.textContent = '✅ Atvērt PDF';
    } else {
      btnText.textContent = '⚠ PDF kļūda';
    }
  } catch {
    const btnText = document.getElementById('pdf-btn-text');
    if (btnText) btnText.textContent = '⚠ PDF kļūda';
  }
}

async function openPdf() {
  const pdfPath = state.lastResult?.pdfPath;
  if (!pdfPath) return;
  await fetch('/api/open-file', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ filePath: pdfPath }),
  });
}

async function openFolder() {
  if (!state.lastResult?.folderPath) return;
  await fetch('/api/open-folder', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ folderPath: state.lastResult.folderPath }),
  });
}

function startNew() {
  state.step    = 0;
  state.answers = {};
  state.ecActive = false;
  state.lastResult = null;
  sessionStorage.removeItem(LS_KEY);
  document.getElementById('success-overlay').classList.add('hidden');
  render('forward');
}

// ─── localStorage — stāvokļa saglabāšana ─────────────────────────────────────

const LS_KEY = 'ai_os_2_state';

function saveState() {
  try {
    sessionStorage.setItem(LS_KEY, JSON.stringify({
      step:     state.step,
      answers:  state.answers,
      ecActive: state.ecActive,
    }));
  } catch(e) {}
}

function loadSavedState() {
  try {
    const raw = sessionStorage.getItem(LS_KEY);
    if (!raw) return;
    const s = JSON.parse(raw);
    state.step     = s.step     || 0;
    state.answers  = s.answers  || {};
    state.ecActive = s.ecActive || false;
  } catch(e) {}
}

// ─── Guide overlay ────────────────────────────────────────────────────────────

function openGuideOverlay(sectionId) {
  const overlay = document.getElementById('guide-overlay');
  const frame   = document.getElementById('guide-frame');
  if (!overlay || !frame) return;
  frame.src = 'guide.html#' + sectionId;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  // Micro-scroll forces browser to paint iframe content after load
  frame.onload = () => {
    setTimeout(() => {
      try {
        const win = frame.contentWindow;
        if (win) { win.scrollTo(0, 1); win.scrollTo(0, 0); }
      } catch(e) {}
    }, 50);
  };
}

function closeGuideOverlay() {
  const overlay = document.getElementById('guide-overlay');
  if (!overlay) return;
  overlay.classList.remove('open');
  document.body.style.overflow = '';
  setTimeout(() => {
    const frame = document.getElementById('guide-frame');
    if (frame) frame.src = '';
  }, 260);
}

// ─── Init ─────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  render('forward');
  // Track initial step view after render
  setTimeout(() => _trackStep(), 200);
});
