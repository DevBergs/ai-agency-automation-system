# Color System: Tropical Luxury

**Mood:** Organic vibrancy meets high-end restraint — saules gaisma, džungļi, ekskluzivitāte
**Use with:** luxury_editorial (Variant 3) · photographic_storyteller layout · LUXURY + ORGANIC specialist
**Source:** 1001 Luxury (Awwwards) · Six Senses · Como Hotels

---

## Palette A: Warm Sand (Day Mode)

Gaišais variants — resort dienas noskaņa, smilšains, silts, atvērts.

```
--bg:            #F5F5DC   /* warm sand — ne balts, ne dzeltens */
--surface:       #EDE8CC   /* dziļāks smilšains — kartes, sekcijas */
--surface-alt:   #08261F   /* tropical deep green — kontrasta sekcijām */
--text:          #1A1800   /* near-black ar zaļu zemtoni */
--muted:         #7A7050   /* olive muted */
--accent:        #FFD700   /* vibrant sun yellow — CTA, hover */
--accent-hover:  #E6C000
--accent-warm:   #C4622D   /* earthy terracotta — dekoratīvi, highlights */
--accent-cool:   #08261F   /* deep tropical green — sekundārais CTA */
--border:        #D8D2B0   /* warm sand border */
```

---

## Palette B: Deep Tropical (Night Mode / Hero Dark)

Dziļais variants — pilnekrāna hero, nakts džungļi, premium immersion.

```
--bg:            #08261F   /* deep tropical green */
--surface:       #0D3328   /* nedaudz gaišāks green surface */
--surface-2:     #124030   /* kartes un panels */
--text:          #F5F2E8   /* warm cream — ne balts */
--muted:         #8AAF9A   /* muted sage green */
--accent:        #FFD700   /* vibrant sun — nemainās starp mode */
--accent-hover:  #E6C000
--accent-warm:   #E07B45   /* spilgtāks terracotta uz tumša fona */
--border:        #1E4D38   /* subtila robeža */
```

---

## Section-based Color Shifting

Šī krāsu sistēma ir **sekciju-specifiska** — katra lapa sadaļa var izmantot citu pamatpaleti,
radot ritmisku krāsu dinamiku, kas virza lietotāju cauri stāstam.

### Loģika (CSS klases)

```css
/* Sekcija ar gaišu fonu — dienas noskaņa */
.section--sand {
  --bg:      #F5F5DC;
  --surface: #EDE8CC;
  --text:    #1A1800;
  --muted:   #7A7050;
  --border:  #D8D2B0;
  background: var(--bg);
  color: var(--text);
}

/* Sekcija ar tumšo tropical fonu — meža dziļums */
.section--tropical {
  --bg:      #08261F;
  --surface: #0D3328;
  --text:    #F5F2E8;
  --muted:   #8AAF9A;
  --border:  #1E4D38;
  background: var(--bg);
  color: var(--text);
}

/* Sekcija ar akcentu fonu — saules moments */
.section--sun {
  --bg:    #FFD700;
  --text:  #1A1800;
  --muted: #5A5000;
  background: var(--bg);
  color: var(--text);
}

/* Pāreja starp sekcijām */
section { transition: background 600ms ease; }
```

### Ieteicamā secība

```
Hero         → .section--tropical  (immersive dark)
Activities   → .section--sand      (airy, open)
Story panel  → .section--tropical  (return to depth)
Gallery      → .section--sand      (light, photo-forward)
CTA          → .section--sun       (vibrant accent climax)
Footer       → .section--tropical  (return to brand core)
```

---

## Tipogrāfijas krāsu pāri

| Fons | Virsraksts | Teksts | Akcents | Kontrasts |
|------|-----------|--------|---------|-----------|
| #F5F5DC (sand) | #1A1800 | #1A1800 | #C4622D | ✓ ≥ 7:1 |
| #08261F (green) | #F5F2E8 | #F5F2E8 | #FFD700 | ✓ ≥ 7:1 |
| #FFD700 (sun) | #1A1800 | #1A1800 | #08261F | ✓ ≥ 6:1 |

---

## Usage Rules

- `--accent: #FFD700` paliek **nemainīgs** visos fona variantos — vienotā saikne
- Terracotta (#C4622D / #E07B45) — tikai dekoratīvi, sekundārās uzsvērtās vietas, nekad primārais CTA
- Nekad neizmantot abus tumšos un gaišos variantus vienā sekcijā
- Section shift ritms: max 2 maiņas uz lapu — vairāk mulsina, mazāk stāsta
