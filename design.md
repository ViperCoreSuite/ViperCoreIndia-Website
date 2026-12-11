# Design · ViperCore India

A locked design system for this app. Every page redesign reads this file before
emitting code. Do not regenerate per page; extend or amend this file when the
system needs to grow.

Produced by `hallmark redesign` on 2026-07-17, advised by the Gogh merged
rulebook (github.com/AgriciDaniel/gogh) at the user's request. Supersedes the
2026-07-16 modern-minimal Workbench system, which the user found too austere.

## Aesthetic direction commitment

Written before the build (Gogh distinctiveness gate):

**"Owned, printed, permanent: a licence on good paper."** The site reads as a
printed licence document for a thing you buy once: high-contrast serif
display, cream paper, hairline and double-rule framing, one dark close where
the gold finally speaks.

Amended 2026-07-18 (poster / manifesto home page): the signature element is
now the opening declaration set large in the serif, with the gold "Built for"
band beneath it. The five-second description is "the POS page that opens like
a printed declaration of ownership"; the price waits in the certificate.

## Genre

**editorial.** Shifted from modern-minimal. The buyer is a shop owner making
a considered, one-time purchase; the brand palette (cream, gold) is printed
matter's native material. The previous instrument voice was honest but read
as austere; this register keeps the same honesty (real numbers, real
captures, no invented proof) and dresses it in print discipline.

Tone: **premium-editorial.** Composed, specific, unhurried.

## Macrostructure family

Pages within a family share the family's shape; they vary only in component
archetypes. Across pages, **consistency is the goal, not variety**. The
diversification rule that governs one-off Hallmark builds is inverted here.

| Family | Routes | Shape |
|---|---|---|
| Marketing | `/` | **Manifesto (poster).** Amended 2026-07-18 at user request (previously Stat-Led). The hero is a paired declaration set large in the display face; the argument (own vs rent) follows immediately as position two; the price waits in the licence certificate and the close. Adapted to this system: type stays roman (no tilt), hairline framing stays (it is the brand's print language), and the one bleed-colour block is the gold "Built for" band. |
| App | `/download` | **Narrative Workflow.** The download flow is genuinely staged (select → fetch → download → done); the design says so. No variation. |
| Content | `/privacy`, `/terms` | **Long Document.** No variation. Numbered clauses are ordinal content, not decoration. |

### The hero metric decision, on record

Impeccable (via the Gogh merge) bans the "hero metric template". This hero was
kept deliberately: the figure is the published price, user-supplied fact, the
product's entire argument (own vs. rent), and it was paired with a worded
headline inside the same `h1` (a bare number as hero text stays banned). The
contested row was resolved brief-led, as the rulebook itself provides.

**Amended 2026-07-18.** The user chose a poster / manifesto direction for the
home page. The hero figure retires: the page now opens with the declaration
("Own your POS. Stop renting it.") and the price appears where it is a fact,
in the licence certificate and the closing strip, not where it is a poster.
The count-up motion primitive retires with it. If a future amendment brings
the figure back, this section is the reasoning to re-read first.

### The download gate, on record (2026-07-21)

Audited and redesigned after download-key generation shipped. The governing
rule the page now follows: **failure is a state of the current step, never a
screen of its own.** A rejected key used to swap the whole page for an error
screen, which took the stage rail, the typed key, the aftercare and the
support address with it, at the one moment the customer needed all four.
Errors are drawn inside the step that produced them, and the key survives
every rejection.

Three more decisions the page carries:

- **Confirm-build is set in the licence certificate** (`.cert`). That step is
  literally a certificate of what the key entitles you to, so it uses the
  system's existing double rule rather than a fourth panel style.
- **Keys are normalised on input**, not validated against the customer. The
  issued shape is five groups of five (`scripts/gen-download-keys.mjs`) and
  the worker matches the string exactly, so a paste carrying lowercase,
  spaces or no hyphens would have been told it was invalid when it was in
  fact the right key.
- **No progress bar without a content-length.** A bar pinned at zero for a
  whole transfer reads as a hang. Without a total, the byte counter is the
  honest instrument. This avoids inventing an indeterminate-bar animation,
  which would have been a fourth motion primitive.

### Hero discipline (Gogh merge, adopted as blocking)

Headline ≤ 2 desktop lines · lede ≤ 20 words · CTA visible without scroll ·
≤ 4 text elements in the hero stack · no trust walls above the fold.

## Theme

Custom, brand-locked. Paper and accent are the **exact** published ViperCore
cream and gold, re-derived in OKLCH from `#EEE5DA` and `#C9A96E`. Ink and greys
are retinted warm to sit under the gold anchor.

| Token | Value | Note |
|---|---|---|
| `--color-paper` | `oklch(92.6% 0.018 76)` | `#EEE5DA`, brand cream, exact |
| `--color-paper-2` | `oklch(95.7% 0.012 76)` | raised surface |
| `--color-ink` | `oklch(22% 0.012 70)` | warm charcoal |
| `--color-ink-2` | `oklch(34% 0.011 70)` | |
| `--color-muted` | `oklch(46% 0.010 74)` | |
| `--color-rule` | `oklch(80% 0.014 76)` | hairlines |
| `--color-accent` | `oklch(75% 0.085 82)` | `#C9A96E`, brand gold, exact |
| `--color-accent-deep` | `oklch(46% 0.13 72)` | gold that survives as text |
| `--color-focus` | `oklch(52% 0.19 82)` | ring on paper |
| `--color-focus-on-ink` | `oklch(75% 0.085 82)` | ring on the ink band |

Full set in [`tokens.css`](tokens.css). Values are declared once, there.

### The gold rule: the one colour law of this system

Measured, not assumed. Brand gold on brand cream is **1.80:1**. Body text needs
4.5:1. So: **gold only appears where it can be seen.**

| Surface | Gold appears as | Ratio |
|---|---|---|
| On ink (the dark close) | text, rules, figures, focus rings, the CTA fill | 7.73:1 |
| On paper (cream) | **fill only**, ink sits on top of it. Held by the full-bleed "Built for" band under the hero (since 2026-07-18; before that the role sat unused after the nav status banner was removed) | 7.71:1 |
| On paper, as text | **never.** Use `--color-accent-deep` | 5.83:1 |

Structural rules on cream use `--color-rule`. Anything on cream that carries
meaning in gold (the ViperCore column marker, plate step numerals, the FAQ
glyph, the legal list markers) uses `--color-accent-deep`. Gold is a signal,
not a texture.

### Deviations on record

1. **Accent chroma.** Hallmark floors custom accents at 0.12; ViperCore gold
   is 0.085. The brand value is kept: the logo depends on it and it clears
   7.71:1 in every role it holds.
2. **Cream + brass.** The Gogh merge records "premium beige plus brass" as a
   banned default palette (Taste Skill) and warm cream as a known AI default
   (Anthropic). Both waived as **brief-led**: the palette is the published
   brand, and the user locked it explicitly ("keep the same color scheme").
   A waiver is not a loophole; if the brand ever rebrands, this row goes.

## Typography

Three families, the ceiling.

- **Display**: Fraunces, weights 600 and 700, style normal. Tracking `-0.015em`
  (a high-contrast serif needs less negative tracking than a grotesk).
  Carries headings, the hero figure, the certificate price, the wordmark,
  FAQ questions, and the step numerals.
- **Body**: IBM Plex Sans, weight 400. Weight 600 for emphasis and labels.
- **Mono**: JetBrains Mono, weight 400/500. **Exactly one role: machine-read
  values.** Prices in tables, GST figures, spec values, version strings, file
  sizes, SHA hashes. Never prose, never labels, never decoration.
- Type scale anchor: 1.25 major third off 16px; `--text-display` =
  `clamp(2.75rem, 5vw + 1rem, 4.75rem)`. `--text-figure` =
  `clamp(4.25rem, 14vw, 10.5rem)` is reserved for a single stat (≤ 6
  characters, one line); it held the hero price until 2026-07-18 and
  currently has no user.

**Headings are roman. No italic headers, ever.** Emphasis is weight, accent,
or a drawn underline.

### No dashes in rendered copy

Rendered copy uses **no em dashes and no en dashes** (user rule, reinforced
by the Taste Skill visible-character ban in the Gogh merge). Rewrite the
sentence: full stop, colon, comma, or middot. Ranges are written in words:
"₹2,000 to 5,000 a month", never "₹2,000–5,000". Hyphens inside compound words
("offline-first", "one-time") are words, not dashes, and stay. Code comments
are not rendered copy.

## Spacing

4-point named scale. Values in [`tokens.css`](tokens.css). Pages must use
named tokens (`var(--space-md)`), never raw values.

Section rhythm is deliberately uneven: `--space-4xl` above a section break and
`--space-3xl` below. The page's one dark band (CTA + footer) closes it.

## Motion

- Easings: `--ease-out` `cubic-bezier(0.16, 1, 0.3, 1)`, plus `--ease-in` and
  `--ease-in-out`. Never the browser default `ease`. Never bounce or overshoot.
- Durations: `--dur-micro` 120ms · `--dur-short` 220ms · `--dur-long` 420ms.
- **Three motion primitives on the whole site. That is the budget.**
  1. The hero entrance: a ~70ms-staggered reveal. (The count-up retired with
     the hero figure, 2026-07-18; see § The hero metric decision.)
  2. The FAQ accordion (`grid-template-rows: 0fr → 1fr`).
  3. State shifts on interactive chrome: hover shifts colour, press scales to
     `scale(0.96)` (MIFB value; never below 0.95), and the nav bar frosts on
     scroll (colour-only).
- Reduced-motion fallback: opacity-only, ≤ 150ms. Functional motion (the
  download progress bar, the release spinner) keeps running.

**Phone pass (2026-12-11).** The two smallest type steps were raised
(`--text-xs` 0.64 → 0.75rem, `--text-sm` 0.8 → 0.875rem): nothing on the page
is under 12px now. On phones the hero shows a still of the billing screen (the
live demo stays desktop-only), the spec sheet folds by group, and a bottom bar
keeps the price and the trial button in reach wherever the page shows no
trial button of its own. The hero demo opens on the billing step. Tour
posters are WebP.

**User-requested (2026-12-11): rotating trade in the hero headline.** The
headline reads "POS for" with the trade under it changing every 2.2s
(`RotatingTrade.tsx`). This is the one permitted loop on the site. It pauses
under the pointer and in a hidden tab, does not run with reduced motion, and
screen readers get one fixed sentence.

**Deferred, user-requested (2026-07-17): more visible animation.** The user
asked for typewriter-style animation and richer motion, then deferred it.
When it lands, amend this budget first. The agreed shapes: a typed hero
headline whose caret stops after typing, and one-shot scroll reveals using
the MIFB enter values (opacity 0 → 1, translateY(12px) → 0, blur(4px) → 0).
Never infinite loops, always reduced-motion fallbacks.

## Microinteractions stance

- Silent success. No celebratory toasts.
- Hover delay 800ms, focus delay 0ms. Different intents, different timing.
- **Focus rings appear instantly.** Never transition `outline` on focus.
- Never `transition: all`. Name the properties.
- One signal per state. Hover shifts colour; press scales. Not both at once.
- Every hover affordance has a focus equivalent and works on coarse pointers.
- Hit targets ≥ 44×44px everywhere interactive, including the inline nav and
  footer link runs (`min-h-11`).

## CTA voice

- **Primary**: ink fill, paper text, `--radius-input` (2px), weight 600,
  verb-first: "Get ViperCore", "Download". On the ink band the primary is the
  **gold fill** (`.btn--on-ink`), ink text, 7.71:1.
- **Secondary**: transparent, 1px `--color-rule` border, ink text.
- **Tertiary**: typographic link. `--color-accent-deep` on paper, brand gold
  on ink. 1px underline that thickens on hover. No box.
- Labels never wrap. `white-space: nowrap` on every affordance.
- Never two primary CTAs in one row. The closing strip gets one button.
- **Two buttons side by side use `.btn-row`** (2026-07-21). Because labels
  never wrap, a phone-width row of two buttons either overflows or breaks to
  two lines of unequal width, which reads as a mistake rather than a choice.
  Below `sm` the pair stacks and shares one width; from `sm` up it sits
  inline at natural widths. Measured at 320 / 375 / 414: the hero pair is
  273 / 328 / 366px, identical on both buttons.

## Per-page allowances

- Marketing pages MAY use enrichment: real product captures in hairline
  `<figure>` frames, presented as numbered plates. **Tier: real screenshots
  only.**
- App pages MUST NOT use enrichment. Function carries the page.
- Content pages: typography only.

## Imagery

**Real screenshots or nothing.** No hand-drawn fake UI, no re-drawn browser
chrome, no fake phone frames, no traffic-light dots. Captures sit in
`<figure>` with a hairline border and a real `<figcaption>` carrying the
plate number ("Plate I · …"). Until real captures land, frames render a
labelled placeholder naming the exact file and dimensions expected. **A
placeholder ships as a placeholder**; it never pretends to be product.

Capture list lives in [`public/screenshots/README.md`](public/screenshots/README.md).

**Hero enrichment (2026-07-18, owner request; amended same day):** the app's
onboarding wizard runs LIVE in the hero's right column, inside the hairline
frame. This is not a re-drawn imitation (which stays banned): the component
is ported from the app source
(`ViperCoreUAERestaurant/src/renderer/components/OnboardingWizard.jsx` via
`src/components/WizardEmbed.tsx` + `wizard-embed.css`, scoped under
`.wizemb`), its step previews use the app's real design-system CSS, and the
theme-picker step genuinely re-themes the demo with the app's three presets.
It replaced a static wizard screenshot the same day. Rules it carries:

- Provenance: re-sync `WizardEmbed.tsx` when the app's wizard changes; the
  sync date is stamped in that file's header comment.
- The embed uses the app's own Geist Sans/Mono, scoped inside `.wizemb`.
  This is product imagery showing its own typeface, not a fourth site
  family; the three-family ceiling applies to site typography.
- Desktop-only (hidden below `md`): transform-scaled below ~700px the
  controls fall under the 44px floor, and Hallmark's default for a manifesto
  hero is typography-only, so phones get exactly that.
- Mock screens are `inert` (out of the tab order); only wizard chrome is
  interactive. The chrome (dots, Back and Next) renders at native size
  outside the transform, so hit areas hold the floor at every embed scale
  (dots 24px minimum, nav buttons 44px); the scaled stage is sized by CSS
  aspect-ratio, so hydration causes no layout shift. Focus rings inside the
  dark embed use `--color-focus-on-ink`, per the dark-surface convention. A
  polite live region announces the step for screen readers. Audited
  2026-07-18 (hallmark audit: 0 critical, majors fixed same day).
- Auto-cycle (owner request, 2026-07-18): untouched, the tour advances
  itself every 4 seconds. The auto-rotating-hero ban is waived only with
  all four guards, and they ship: pointer-over or focus-within pauses it,
  any click or keypress stops it permanently, `prefers-reduced-motion`
  never starts it, and it runs only while the embed is on screen.
- The "survives deletion" test still applies at every review: the hero must
  work with the embed removed.

An earlier decision on record: a single still was chosen over a carousel
(banned, WCAG 2.2.2) and a hero video (LCP risk). The live embed keeps both
properties: it is user-paced, and its first paint is styled DOM, not media.
`hero-billing.png` and `hero-wizard.png` remain unassigned; the four tour
plates are the other capture surface. All four shipped 2026-07-18 as motion
clips (`<Frame clip>` via `FrameClip`, muted loop with poster, off-screen
pause, reduced-motion poster, a Pause control). The amended decisions and
their reasoning live in that README's Motion section.

## What pages MUST share

- The wordmark: logo mark plus "ViperCore" in Fraunces 700, tracking `-0.015em`.
- The gold rule above. On light surfaces gold now appears only through
  `--color-accent-deep`; the gold fill lives on the ink close.
- Fraunces display, IBM Plex Sans body, JetBrains Mono values.
- The CTA voice: 2px radius, 600 weight, verb-first, never wrapping.
- Section heads: **stacked single column, no eyebrow.** See below.
- A `--color-focus` ring, 2px, instant, on every interactive element
  (`--color-focus-on-ink` on the dark close). **A text input wears the ring
  on its wrapper** (`.field:has(:focus-visible)`), never `focus:outline-none`
  with a border tint standing in for it. A border shifting from `--color-rule`
  to `--color-ink` is a 1px change of grey; it is not a focus indicator.

## What pages MAY differ on

- Macrostructure, within the page-type family declared above.
- Hero archetype, on marketing pages only.
- Section padding rhythm. Uneven is correct.

## Section heads: no eyebrows

**Zero eyebrows.** Section heads are a display heading, stacked, single
column, left-aligned. No label above, no number beside. The tag-left /
heading-right two-column pattern is banned outright.

Three exceptions, all genuinely ordinal or referential **content**:

- `HowItWorks` step numbers (01 to 04). You must do them in that order.
- Plate numerals in tour figcaptions (Plate I to IV). Figure numbering is a
  print convention and lives in the caption, under the image, never above a
  heading.
- `terms` and `privacy` clause numbers. Legal documents cite by number.

The test: removing the number must lose information.

## Exports

### tokens.css

Canonical. See [`tokens.css`](tokens.css) at the project root. It is the
source of truth and is imported by `src/app/globals.css`. Not duplicated
here, so the two can never drift.

### Tailwind v3 `theme.extend`

This project is on Tailwind v3, so tokens are mapped in
[`tailwind.config.ts`](tailwind.config.ts) via `var()` references. Because
the colour tokens are OKLCH `var()`s, **Tailwind opacity modifiers
(`bg-paper/50`) do not work on them.** Every alpha value is its own named
token (`--color-scrim`, `--color-frost`). Deliberate: it keeps the system
closed. `theme.screens` **replaces** Tailwind's defaults rather than
extending them.

### DTCG `tokens.json`

```json
{
  "color": {
    "paper":       { "$value": "oklch(92.6% 0.018 76)", "$type": "color" },
    "paper-2":     { "$value": "oklch(95.7% 0.012 76)", "$type": "color" },
    "ink":         { "$value": "oklch(22% 0.012 70)",   "$type": "color" },
    "ink-2":       { "$value": "oklch(34% 0.011 70)",   "$type": "color" },
    "muted":       { "$value": "oklch(46% 0.010 74)",   "$type": "color" },
    "rule":        { "$value": "oklch(80% 0.014 76)",   "$type": "color" },
    "accent":      { "$value": "oklch(75% 0.085 82)",   "$type": "color" },
    "accent-deep": { "$value": "oklch(46% 0.13 72)",    "$type": "color" },
    "focus":       { "$value": "oklch(52% 0.19 82)",    "$type": "color" }
  },
  "font": {
    "display": { "$value": "Fraunces",       "$type": "fontFamily" },
    "body":    { "$value": "IBM Plex Sans",  "$type": "fontFamily" },
    "mono":    { "$value": "JetBrains Mono", "$type": "fontFamily" }
  },
  "space": {
    "md": { "$value": "1rem",   "$type": "dimension" },
    "lg": { "$value": "1.5rem", "$type": "dimension" },
    "xl": { "$value": "2.5rem", "$type": "dimension" }
  }
}
```

### shadcn/ui CSS variables

Not in use; this project has no shadcn dependency. If one is added, map
`--background` → paper, `--foreground` → ink, `--primary` → ink (accent is a
signal, not a button fill on light surfaces), `--ring` → focus, and
`--radius` → 2px.

## Verified

Measured, not asserted. Colour tokens are unchanged from the previous build,
so these WCAG ratios carry over; re-run them if you change a colour token.

| Pair | Ratio | Needs |
|---|---|---|
| ink on paper | 13.89:1 | 4.5 |
| ink-2 on paper | 9.44:1 | 4.5 |
| muted on paper | 5.75:1 | 4.5 |
| muted on paper-2 | 6.33:1 | 4.5 |
| accent-deep on paper | 5.83:1 | 4.5 |
| accent-deep on paper-2 | 5.90:1 | 4.5 |
| ink on accent (the gold CTA on the ink close) | 7.71:1 | 4.5 |
| accent on ink (gold on the dark close) | 7.73:1 | 4.5 |
| paper on ink | 13.89:1 | 4.5 |
| ink-body on ink | 8.59:1 | 4.5 |
| ink-muted on ink | 4.74:1 | 4.5 |
| focus on paper | 4.48:1 | 3.0 |
| focus-on-ink on ink | 7.73:1 | 3.0 |
| muted on paper-sunk (placeholder note) | 5.30:1 | 4.5 |
| ink-2 on paper-sunk (placeholder label) | 8.75:1 | 4.5 |
| accent-deep on paper-sunk (progress fill) | 5.41:1 | 3.0 |
| stop on paper (error icon) | 5.71:1 | 3.0 |
| ok on paper | 4.99:1 | 3.0 |
| warn on paper | 4.97:1 | 3.0 |
| muted on frost, worst case (bar over the ink close) | 4.90:1 | 4.5 |
| muted strikethrough on paper (done rail steps) | 5.73:1 | 3.0 |

The frost overlay is 0.92 alpha, not lower: at 0.82 the muted nav links
measured 3.99:1 when the frosted bar floated over the dark close.

Responsive floor: no horizontal scroll, no overflowing element, and no
two-line clickable affordance at 320 / 375 / 414 / 768px, on all four routes.
Verified by measurement on 2026-07-17 (scrollWidth == clientWidth at all four
widths, in real fixed-width viewports).

Re-verified 2026-07-21 after the `.btn-row` and download-gate changes, same
method: `/` and `/download` (key step and certificate step both) measure
scrollWidth == clientWidth at all four widths, zero elements past the right
edge, and every `.btn` renders on one line. The key field's focus ring was
confirmed drawn (2px `--color-focus`) on real keyboard focus and on the
programmatic focus that follows a rejected submit.
