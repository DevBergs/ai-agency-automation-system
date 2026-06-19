# COMMANDS — Visu komandu saraksts

Slash komandas pieejamas Claude Code vidē. Globāli instalētas `~/.claude/commands/`.

---

## Projekta uzsākšana

| Komanda | Ko dara |
|---------|---------|
| `/EXTRACT` | Nolasa anketu → izveido `blueprint.json` + `WORKFLOW.md` + projekta mapi |
| `/BOOT` | Ielādē `blueprint.json` sesijā (izpildi vienu reizi sesijas sākumā) |
| `/AUTO` | Pilna pipeline bez direktora apstiprinājumiem: F1→FN→PRICE→PROPOSAL→HANDOFF |

---

## F-Fāzes (pamata — vienmēr aktīvas)

| Komanda | Aģents | Izvade |
|---------|--------|--------|
| `/F1` | Conversion Strategist | `F1.md` — pozicionēšana, USP, risk reversal |
| `/F2` | UX Architect | `F2.md` + `public/index.html` wireframe |
| `/F3` | Copywriter | `F3.md` + HTML ar tekstiem |
| `/F4` | Tech & SEO Architect | `F4.md` + HTML ar meta/schema |
| `/F5` | UI Designer | `F5.md` + `public/style.css` + `public/script.js` |

## F-Fāzes (auto-pievienotas pēc anketas)

| Komanda | Aģents | Triggers |
|---------|--------|---------|
| `/F6` | E-Commerce Specialist | `ECOMMERCE_CONFIG._active = true` |
| `/F7` | Email Funnel Specialist | `EMAIL_CONFIG.platform ≠ nav` |
| `/F8` | Integration Architect | `TECH_REQUIREMENTS.existing_systems ≠ ""` |
| `/F9` | SaaS Product Strategist | `PROJECT_TYPE = saas_platforma` |
| `/F10` | App Flow Architect | `PROJECT_TYPE = mobile_app` vai `ios_native_app` |
| `/F11` | iOS Architecture Specialist | `PROJECT_TYPE = ios_native_app` |
| `/F12` | App Store Submission Agent | `PROJECT_TYPE = ios_native_app` (pēc F11) |
| `/AUDIT` | Existing Website Analyst | `REDESIGN_CONTEXT._active = true` (pirms /F1) |

---

## Piedāvājums un noslēgums

| Komanda | Ko dara |
|---------|---------|
| `/PRICE` | Cenu aprēķins no blueprint.json → `PRICING_RESULT` |
| `/PROPOSAL` | Ģenerē `[slug]-proposal.json` no PRICING_RESULT |
| `/FINAL` | Gala dokuments: Build Prompt + Dev Roadmap + Client Deck |
| `/HANDOFF` | Deployment instrukcijas klientam (10 sadaļas ar verifikāciju) |

---

## Utilītas

| Komanda | Ko dara |
|---------|---------|
| `/CHECK` | Manuāla quality pārbaude (PASS ≥8/10 · WARN 6–7 · FAIL <6) |
| `/APPSTORE` | Pre-release App Store checklist → `appstore-checklist.md` |
| `/LANG-CHECK` | Universāla valodas pārbaude jebkuram tekstam (F[N].md, PROPOSAL, HANDOFF) |
| `/NEW-DEPT` | Izveido jaunu F[N] aģentu no idejas (anketa + komanda + prompts) |

---

## Kā Claude atrod projektu

Katrs komands automātiski meklē:
```
Glob: ~/Documents/Web/*/blueprint.json
```
Visiem projektiem jābūt `~/Documents/Web/[slug]/` — citādi netiek atrasts.

---

## Kā pievienot jaunu komandu

```bash
# 1. Izveido failu
touch .claude/commands/MANKOMANDA.md

# 2. Pievieno saturu (markdown ar Claude instrukcijām)

# 3. Pievieno globālo symlink
ln -s /Users/[user]/Documents/Web/AI_OS_2.0/.claude/commands/MANKOMANDA.md \
      /Users/[user]/.claude/commands/MANKOMANDA.md
```

Komanda kļūst pieejama kā `/MANKOMANDA` no jebkuras mapes.

---

→ Fāžu izpildes secība: `docs/FLOW.md`
→ Komandu iekšējā loģika: `.claude/commands/[KOMANDA].md`
