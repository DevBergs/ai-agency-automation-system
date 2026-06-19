# Color System: Sport Dual Accent

**Mood:** Bold, active, high-energy, accessible
**Use with:** sport_local style · CONVERSION specialist (bold mode) · athletic/local business

Principis: divi vivid akcenti uz tumša fona — viens funkcionālais (interaktīvs), otrs vizuālais (highlight). Nav neon/tech — tas ir reāls sports, fiziska aktivitāte, lokāls bizness.

---

## Palette A: Black + Green + Yellow

**Source:** biciklifumic.hr
**Mood:** active · approachable · sport

```
--bg:         #000000
--surface:    #111111
--text:       #FFFFFF
--text-dark:  #1A1A1A
--accent:     #25B15F   ← green: CTA, links, hover, aktīvie elementi
--highlight:  #FCEE21   ← yellow: callout boks, badge, nosaukumu fons
--muted:      rgba(255,255,255,0.5)
--border:     rgba(255,255,255,0.15)
```

## Palette B: Black + Orange + White

**Mood:** energy · aggressive · action

```
--bg:         #000000
--surface:    #0A0A0A
--text:       #FFFFFF
--accent:     #FF6B00   ← orange: CTA, sport enerģija
--highlight:  #FFFFFF   ← white: highlight/callout boks
--muted:      rgba(255,255,255,0.45)
--border:     rgba(255,255,255,0.12)
```

## Palette C: Navy + Gold + White

**Mood:** classic sport · premium · trophies

```
--bg:         #0D1B2A
--surface:    #1A2B3C
--text:       #FFFFFF
--accent:     #C9A227   ← gold: premium sport, classic
--highlight:  #E8F1F2   ← ice white: kontrasts
--muted:      rgba(255,255,255,0.5)
--border:     rgba(201,162,39,0.25)
```

---

## Dual Accent Principi

1. **Accent 1 (functional)** — interaktīvie elementi: pogas, saites, hover, focus ring
2. **Accent 2 (highlight)** — vizuālie akcentu elementi: callout boksi, badges, nosaukumu fons
3. **Nekad neizmantot abus akcentus vienā elementā** — viens elements, viens akcents
4. **Proporcija 20/80** — highlight reti (20%), accent bieži (80%)
5. **Highlight boks formula:** `background: var(--highlight); border-left: 4px solid var(--bg); color: var(--bg);`

## Usage Rules

- Melns fons: teksts vienmēr #FFFFFF vai rgba(255,255,255,0.85)
- Highlight (#FCEE21 Palette A) ar melnu tekstu — WCAG AA kontrasts (16.7:1)
- Accent kā hover bg tikai brief flashes (max 200ms transition)
- Dual accent nedarbojas ar >3 dažādiem fona krāsas blokiem — prefers consistent bg
- Nav neon glow efektu (tas ir dark_neon sistēma) — tīras solidās krāsas
