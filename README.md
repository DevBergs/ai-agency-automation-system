# AI Agency Automation System

A pipeline that turns a client intake form into a priced proposal, a structured build brief, and a production-ready website — with a registry of specialized AI agents handling strategy, copywriting, design, and technical planning at each stage.

Built to remove the manual overhead of running a web agency: every project goes through the same intake → analysis → pricing → proposal → build flow, instead of being handled ad hoc.

## Tech Stack

- **JavaScript / Node.js** — orchestration engine, pricing logic, PDF generation
- **PHP** — backend API (form submission, file uploads, PDF delivery, admin panel)
- **MySQL (PDO)** — project storage
- **HTML / CSS** — client intake form, admin dashboard, brand pages
- **IMAP / SMTP** — inbox sync and automated email delivery
- **Netlify** — static deployment target for generated sites
- **Puppeteer** — automated PDF proposal rendering

## Features

- **Client intake form** that collects project requirements and outputs a structured `blueprint.json`
- **Orchestration engine** (`core/orchestrator.js`) that normalizes the intake data, builds an activation map, and decides which agents run for a given project
- **Agent registry** (`registry/agents.json`) — 10+ specialized agents (strategy, UX, copywriting, language QA, SEO/tech, design, e-commerce, integrations, legal, mobile), each with its own standards and constraints, gated by a quality score before the next phase can run
- **Rule-based pricing engine** (`pricing/auto_price.js`) — computes a quote from base price, add-ons, and multipliers (design tier, rush delivery, platform) defined in a single editable schema, then generates a branded PDF proposal automatically
- **Admin panel** (PHP) — lists submitted projects, tracks status, syncs replies from a connected inbox via IMAP, and generates invoices
- **REST-style API endpoints** for form submission, signed PDF uploads/downloads, and visit tracking, backed by MySQL
- **Deploy pipeline** — generated sites ship as deploy-ready static builds with root-relative paths, no localhost references, and no manual edits required after upload

## Architecture Overview

```
Client intake form (HTML/JS)
        │  submits blueprint.json
        ▼
PHP API  ──────────────►  MySQL (projects, status, PDF tokens)
        │
        ▼
Node orchestrator  →  normalize → activation map → agent registry
        │
        ▼
Agent pipeline (F1 strategy → F2 UX → F3 copy → F3.5 QA → F4 tech/SEO → F5 design)
        │
        ▼
Pricing engine  →  PDF proposal (Puppeteer)  →  emailed to client
        │
        ▼
Admin panel (PHP)  →  project tracking, inbox sync, invoicing
```

The pricing schema, quality gates, and design-standard references are all kept in single source-of-truth files (`docs/pricing_schema.json`, `.claude/VARS.md`) so changing a number or a standard updates every phase that depends on it.

> Note: this is a cleaned-up version of a private working repository — database credentials, mailbox passwords, and admin secrets have been replaced with environment-variable placeholders, and example pricing values replace the real rate card.

## Screenshots

_Add screenshots of the intake form, admin panel, and a sample generated proposal here._
