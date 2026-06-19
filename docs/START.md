# START — Uzstādīšana un pirmie soļi

## Priekšnosacījumi

```bash
node -v        # v18+
npm -v
claude -v      # Claude Code CLI (instalē no claude.ai/code)
```

---

## 1. Uzstādīšana

```bash
cd ~/Documents/Web
git clone https://github.com/DevBergs/AI_OS_2.0.git
cd AI_OS_2.0
npm install    # uzstāda tikai puppeteer (PDF ģenerēšanai)
```

---

## 2. Palaid anketas serveri

```bash
node app/server.js
```

Atver pārlūkā: **http://localhost:3000**

Serveris automātiski novirza uz anketu. Aizpildi → "Ģenerēt Blueprint" →
izveidojas `~/Documents/Web/[slug]/blueprint.json` + PDF fonā (~4s).

---

## 3. Palaid Claude Code

```bash
cd ~/Documents/Web/AI_OS_2.0
claude
```

Slash komandas (`/EXTRACT`, `/F1`–`/F10`, u.c.) ir globāli pieejamas no
`~/.claude/commands/` — darbojas jebkurā mapē.

---

## 4. Pilns darba flow (manuāls)

```
1. Klients aizpilda anketu → http://localhost:3000
   → blueprint.json + PDF izveidoti automātiski

2. Claude Code:
   /BOOT        ← ielādē blueprint.json sesijā (vienu reizi)
   /F1          ← Conversion Strategy
   /F2          ← UX Architecture + public/index.html
   /F3          ← Copywriting + HTML teksti
   /F4          ← Technology & SEO + meta/schema
   /F5          ← UI Design + style.css + script.js
   /F6–/F10     ← automātiski (ja trigeri aktīvi)
   /PRICE       ← cenu aprēķins
   /PROPOSAL    ← piedāvājums klientam
   /FINAL       ← gala dokuments
   /HANDOFF     ← deployment instrukcijas

3. Vai vienā komandā:
   /AUTO        ← viss bez apstiprinājumiem
```

---

## 5. Git — ikdienas darbs

```bash
git status
git add [fails]
git commit -m "apraksts"
git push origin main
git pull origin main
```

---

## Ātrās komandas

```bash
# Atver AI_OS_2.0 redaktorā
code ~/Documents/Web/AI_OS_2.0

# Atver projektu mapi
open ~/Documents/Web/

# Palaid serveri + atver pārlūku
node ~/Documents/Web/AI_OS_2.0/app/server.js & sleep 2 && open http://localhost:3000

# Restartē serveri pēc server.js izmaiņām
# (Ctrl+C → node app/server.js)
```

---

## Projektu struktūra

```
~/Documents/Web/
├── AI_OS_2.0/              ← Engine (readonly izpildes laikā)
└── [slug]/                 ← Projekta instance
    ├── blueprint.json      ← visi dati + PHASE_PLAN
    ├── audit.md            ← (ja redesign — /AUDIT izvade)
    ├── F1.md – F[N].md     ← fāžu izvades
    ├── [slug]-proposal.json
    ├── [slug]-proposal.pdf
    ├── WORKFLOW.md         ← komandu secība (špikeris)
    ├── public/             ← frontend (index.html, style.css, script.js)
    └── server/             ← backend (api/, admin/, data/, uploads/)
```

→ Skatīt: `docs/COMMANDS.md` | `docs/VARIABLES.md` | `docs/AGENTS.md`
