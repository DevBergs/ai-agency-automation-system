# VARS — AI_OS Engine Mainīgie
# Maini šeit → ietekmē visas F-fāzes automātiski.

## Kompāniju Standarti
F1: McKinsey · David Ogilvy · Amazon customer obsession · Ries&Trout positioning · JTBD Christensen
F2: Apple HIG · Nielsen Norman Group · Morville IA · Google Mobile-First
F3: Ogilvy DR · CopyHackers Joanna Wiebe · Cialdini persuasion · Seth Godin
F3.5: Latvian Language Agency (LVA) · ISO Typography EN 15038 · Plain Language UX · WCAG 2.1 SC 3.1
F4: Google Search Central · Vercel architecture · OWASP Top 10 · Core Web Vitals
F5: Apple Design Awards · Linear.app design tokens · Dieter Rams 10P · Stripe trust signals · WCAG 2.1

## Quality Kritēriji
F1_Q: Positioning Sharpness · Customer Insight Depth · Offer Clarity · Competitive Moat · Risk Reversal Logic
F2_Q: Information Architecture · Funnel Clarity · Mental Model Alignment · CTA Hierarchy · Mobile-First Structure
F3_Q: VoC Mirror · Hero Message Clarity · PAS Execution · Objection Coverage · CTA Specificity
F3_5_Q: Orthography Accuracy · Grammar Correctness · Typography Rules · Terminology Consistency · UX Clarity
F4_Q: Core Web Vitals Readiness · SEO Structure · Platform Fit · Security Baseline · Scalability Logic
F5_Q: Visual Hierarchy · Conversion Design · Typography Readability · WCAG AA · Mobile Quality
F11_Q: Architecture Clarity · Data Model Correctness · Apple Guidelines Compliance · SDK Risk Assessment · Xcode Config Completeness
F12_Q: ASO Optimization · Screenshot Coverage · Review Guideline Compliance · Privacy Manifest Completeness · Metadata Character Limits

## Tehniskie Slieksni
CWV: LCP<2.5s · INP<200ms · CLS<0.1
WCAG: AA · kontrasts_normāls≥4.5:1 · liels_teksts≥3:1
Grid: 8pt multiples · font_min=16px · touch_min=44px
Spacing: xs=4 · sm=8 · md=16 · lg=24 · xl=32 · 2xl=48 · 3xl=64 · 4xl=80

## Quality Vārti
PASS: ≥8/10 | WARN: 6–7/10 (direktors brīdināts) | FAIL: <6/10 (bloķē tālāku izpildi)
F3.5 striktāks vārts: PASS ≥9/10 | WARN 7–8/10 | FAIL <7/10

## Design Specialist Auto-Atlase

F5 izvēlas speciālistu pēc blueprint datiem (prioritāšu secībā):
```
LUXURY     ← price_point > 5000 | industry: luxury/jewelry/fashion_premium
TECH_DARK  ← platform: developer_tool/api/cli | target: developers
ORGANIC    ← industry: food/restaurant/wellness/fitness/sustainability
CORPORATE  ← industry: law/finance/consulting/insurance/B2B_enterprise
PLAYFUL    ← target.age ≤ 30 + product: app/consumer/edtech
EDITORIAL  ← industry: agency/creative/portfolio/art/culture/nightlife
SWISS_GRID ← industry: museum/architecture/institution/cultural
CONVERSION ← ecommerce._active=true | goal=lead_gen | price_point < 300
PREMIUM    ← DEFAULT (tech/SaaS, B2B, nav skaidrs virziens)
```
Katrā F5 izvadē: norādīt izvēlēto SPECIALIST + pamatojumu (1 teikums).

## Koda Arhitektūras Standarti

COMPONENT_ARCH: Atkārtotie HTML elementi (header, nav, footer) VIENMĒR jāraksta tikai `components.js` failā.
Katrs HTML fails satur tikai `<div id="site-header"></div>` un `<div id="site-footer"></div>` placeholderus.
`components.js` injicē tos automātiski uz DOMContentLoaded.
Nav atļauts rakstīt header/footer HTML vairākās HTML lapās — tikai vienā vietā.

DEPLOY_READY: Visi ģenerētie `public/` faili ir UZREIZ deploy-ready — bez modifikācijām.
- Ceļi: root-relative (`/style.css`, `/script.js`, `/components.js`) — ne relatīvi (`../`, `./`)
- Nav `localhost` atsauces kodā
- Nav development-only konfigurācija
- Fails augšupielādēts uz serveri = strādā uzreiz

COMPONENTS_PATTERN:
```
public/
├── components.js   ← header + footer (VIENĪGĀ vieta)
├── style.css
├── script.js
├── index.html      ← <div id="site-header"> + <div id="site-footer">
└── [lapa].html     ← <div id="site-header"> + <div id="site-footer">
```

## Auto-Fāžu Trigeri
F6 ← ecommerce._active=true    → E-Commerce Conversion Specialist (Shopify/Amazon)
F7 ← email_marketing=true      → Email Funnel Specialist (Klaviyo/Mailchimp)
F8 ← existing_systems≠""       → Integration Architect (Zapier/Stripe API)
F9 ← PROJECT_TYPE=saas_platforma → SaaS Product Strategist (Intercom/Linear)
F10 ← PROJECT_TYPE=mobile_app OR ios_native_app → App Flow Architect (Spotify/Airbnb UX + iOS extended)
F11 ← PROJECT_TYPE=ios_native_app → iOS Architecture Specialist (Apple Developer Docs/Swift/Xcode)
F12 ← PROJECT_TYPE=ios_native_app → App Store Submission Agent (App Store Review Guidelines/ASO)
