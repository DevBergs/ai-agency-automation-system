# AGENTS — Kā uzlabot aģentus

Katram F-aģentam ir divi faili. Abi jāsinhronizē ja veic izmaiņas.

---

## Aģentu failu struktūra

```
AI_OS_2.0/
├── agents/                          ← Aģenta identitāte + ekspertīze
│   ├── strategy/conversion-strategist.md   ← F1
│   ├── ux/ux-architect.md                  ← F2
│   ├── copy/copywriter.md                  ← F3
│   ├── tech/tech-architect.md              ← F4
│   ├── design/ui-designer.md               ← F5
│   ├── ecommerce/ecommerce-specialist.md   ← F6
│   ├── email/email-specialist.md           ← F7
│   ├── integration/integration-architect.md ← F8
│   ├── saas/saas-strategist.md             ← F9
│   ├── mobile/app-architect.md             ← F10 (vispārīgs mobile/PWA)
│   ├── mobile/ios-architect.md             ← F11 (iOS natīvs — SwiftUI/UIKit)
│   └── mobile/appstore-agent.md           ← F12 (App Store submission)
│
└── prompts/                         ← Izpildes instrukcijas (ko Claude lasa katru reizi)
    ├── F1_strategy.txt              ← web
    ├── F2_structure.txt             ← web
    ├── F3_copy.txt                  ← web
    ├── F3_5_language_qa.txt         ← web
    ├── F4_tech.txt                  ← web
    ├── F5_design.txt                ← web
    ├── HANDOFF_guide.txt            ← web
    └── ios/                         ← iOS-specifiskie promti (atdalīti no web)
        ├── F4_ios_tech.txt              (aizstāj F4_tech.txt iOS projektiem)
        ├── F11_ios_arch.txt             (F11 izpilde)
        └── F12_appstore.txt             (F12 izpilde)
```

---

## Kāda ir atšķirība

| `agents/[dept]/[id].md` | `prompts/F[N]_*.txt` |
|------------------------|----------------------|
| Aģenta identitāte, ekspertīze, standarti, ierobežojumi | Izpildes instrukcijas — ko Claude dara soļ pa solim |
| Tiek lasīts komandā (`NOLASI:` direktīva) | Tiek lasīts fāzes sākumā (automātiski) |
| Principi un loģika | Konkrēts uzdevums + output struktūra |
| Reti mainās | Biežāk mainās (uzlabojumi) |

**Galvenais fails kas ietekmē izvadi: `prompts/F[N]_*.txt`**

---

## Kā uzlabot F1–F5 aģentu izvadi

### 1. Atvērt prompta failu

```bash
code ~/Documents/Web/AI_OS_2.0/prompts/F1_strategy.txt
# vai F2_structure.txt, F3_copy.txt, F4_tech.txt, F5_design.txt
```

### 2. Ko var mainīt

**Drošas izmaiņas:**
- Lomas aprakstu (tonis, stingrums)
- OUTPUT sekciju nosaukumus vai secību
- Metodoloģijas sadaļas (pievienot/noņemt ietvaru)
- Valodu (latviešu ↔ angļu)
- Konkrētus standartus vai atsauces

**Kas nedrīkst mainīties:**
- Atsauces uz `blueprint.json` laukiem (`GOAL_MODEL`, `TARGET_PROFILE`, utt.)
- `PHASE_RESOURCES.F[N].extra_requirements` nolasīšanas instrukcija
- Quality un Debug aģentu izsaukums

### 3. Piemērs — uzlabot F3 (Copy) toni

```
# Pirms:
Tu raksti kā Ogilvy trained copywriter...

# Pēc:
Tu raksti kā Ogilvy trained copywriter ar Latvijas tirgus izpratni.
Vienmēr izmanto "tu" (nevis "jūs") ja vien blueprint.segment ≠ B2B.
```

---

## Kā uzlabot F6–F12 aģentus

F6–F10 nav atsevišķu `.txt` promptu — tie izmanto `agents/` definīciju tieši.
F11 un F12 izmanto `prompts/ios/` promptus (analogiski F1–F5).

Lai uzlabotu:
1. Atver `agents/[dept]/[id].md`
2. Mainīt `## Expertise Model` sadaļu
3. Pārliecināties ka `## Output Schema` joprojām atbilst komandas `F[N].md` OUTPUT struktūrai

---

## Kā mainīt Quality kritērijus

Quality aģents (`claude/agents/QUALITY.md`) lasa kritērijus no `.claude/VARS.md`:

```markdown
# .claude/VARS.md
F1_Q: Positioning Sharpness · Customer Insight · Offer Clarity · Competitive Moat · Risk Reversal

# Mainīt uz:
F1_Q: Positioning Sharpness · Customer Insight · Offer Clarity · Competitive Moat · Risk Reversal · Blue Ocean Angle
```

Quality aģents automātiski izmanto atjauninātos kritērijus nākamajā fāzē.

---

## Kā pievienot jaunu aģentu (/NEW-DEPT)

Automātiskais veids — izmanto slash komandu:
```
/NEW-DEPT "e-pasta dizaina speciālists"
```

Sistēma automātiski:
1. Nosaka F[N] numuru (nākamais brīvais)
2. Izveido `.claude/commands/F[N].md`
3. Izveido `agents/[dept]/[id].md`
4. Jautā vai pievienot anketas jautājumus
5. Atjaunina `registry/agents.json`

---

## Shared aģenti (QUALITY + DEBUG)

Darbojas automātiski pēc katras F-fāzes. Nav jāmaina bieži.

| Fails | Loma |
|------|------|
| `.claude/agents/QUALITY.md` | Novērtē izvadi /10 pēc F[N]_Q kritērijiem |
| `.claude/agents/DEBUG.md` | Minimālas korekcijas — labo deficītus bez pārdarbīšanas |

---

## Sesijas atmiņa (ātrai izpildei)

Lai neielādētu aģentu failus katru reizi, kompakts references fails:

```
memory/agents.md   ← F1–F10 kopsavilkums (input/output/standarti)
```

Atjaunina tikai ja aģents ir mainīts un Direktors liek "atjauno aģentu info".

→ Mainīgo fails: `docs/VARIABLES.md`
→ Komandu saraksts: `docs/COMMANDS.md`
