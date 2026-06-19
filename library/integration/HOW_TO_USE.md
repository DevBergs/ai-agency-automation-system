# Integration Library — Integrāciju arhitektūra

**Aģents:** `agents/integration/integration-architect.md` (F8)
**Statuss:** Iestrāde — papildināt laika gaitā

---

## Plānotā struktūra

```
library/integration/
├── HOW_TO_USE.md
│
├── apis/                 ← API integrāciju pattern
│   ├── rest_patterns.md      (auth metodes, error handling, retry loģika)
│   └── webhook_patterns.md   (verifikācija, idempotency, retry queue)
│
├── third_party/          ← Konkrētu servisu integrācijas
│   ├── google_apis.md        (Maps, Analytics, Search Console setup)
│   ├── social_auth.md        (Google/Facebook OAuth — passport.js)
│   └── crm_connectors.md     (HubSpot, Pipedrive — webhook → CRM)
│
├── data_sync/            ← Datu sinhronizācija
│   ├── cron_patterns.md      (node-cron, cPanel cron — veidnes)
│   └── queue_patterns.md     (Bull/BullMQ — async job queue)
│
└── monitoring/           ← Servisu uzraudzība
    └── uptime_health.md      (Uptime Robot setup, /health endpoint veidne)
```

---

## Kā papildināt

Katru atkārtojamo integrācijas risinājumu dokumentēt:
1. Jauns API → `third_party/` (auth, endpoint, error cases)
2. Webhook pattern → `apis/webhook_patterns.md`
3. Monitoring setup → `monitoring/`

## Atlases loģika (nākotnē)

```
blueprint → INTEGRATIONS[] →
  google_maps    → third_party/google_apis
  auth           → third_party/social_auth
  crm            → third_party/crm_connectors
  cron vajadzīgs → data_sync/cron_patterns
```
