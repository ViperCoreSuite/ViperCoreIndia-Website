# Design · ViperCore UAE

A locked design system for this app. Every page redesign reads this file before
emitting code. Do not regenerate per page; extend or amend this file when the
system needs to grow.

Produced by `hallmark redesign` on 2026-07-16. Supersedes the previous
Inter + hex + editorial-eyebrow system.

## Genre

**modern-minimal.** Shifted from editorial. ViperCore is a working tool a shop
owner buys to run a till, so the B2B-software register is the honest one. The
previous build spoke in magazine voice (a gold eyebrow rule over every section,
Inter Black display, generous editorial margins) about a thing you use standing
up during a lunch rush.

Tone: **utilitarian / technical.** Dense, precise, instrument-like.

## Macrostructure family

Pages within a family share the family's shape; they vary only in component
archetypes. Across pages, **consistency is the goal, not variety**. The
diversification rule that governs one-off Hallmark builds is inverted here.

| Family | Routes | Shape |
|---|---|---|
| Marketing | `/` | **Workbench.** The product tour *is* the page: real captures carry it, copy annotates. Varies on hero archetype and feature archetype. |
| App | `/download` | **Narrative Workflow.** The download flow is genuinely staged (select → fetch → download → done); the design says so. No variation. |
| Content | `/privacy`, `/terms` | **Long Document.** No variation. Numbered clauses are ordinal content, not decoration. |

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
| `--color-focus-on-ink` | `oklch(75% 0.085 82)` | ring on the dark bands |

Full set in [`tokens.css`](tokens.css). Values are declared once, there.

### The gold rule: the one colour law of this system

Measured, not assumed. Brand gold on brand cream is **1.80:1**. Body text needs
4.5:1. The old build used gold as text on cream in every section eyebrow and in
the support link. All of it was unreadable.

So: **gold only appears where it can be seen.**

| Surface | Gold appears as | Ratio |
|---|---|---|
| On ink (dark bands) | text, rules, figures, focus rings | 7.73:1 |
| On paper (cream) | **fill only**, ink sits on top of it | 7.71:1 |
| On paper, as text | **never.** Use `--color-accent-deep` | 5.83:1 |

A gold hairline on cream is 1.80:1, which is invisible. Structural rules on
cream use `--color-rule`. Anything gold on cream that carries *meaning* (the
ViperCore column marker in the comparison table, the download-complete flag)
uses `--color-accent-deep`. Gold is a signal, not a texture.

### Deviation on record

Hallmark's custom-theme protocol floors accent chroma at 0.12. ViperCore gold is
0.085. **The brand value is kept.** The brand instruction outranks the skill
default, the logo depends on it, and it clears 7.71:1 in every role it actually
holds. Recorded here rather than silently drifted to `#D4A64C`.

## Typography

Three families, the ceiling. Inter is out: it is on-distribution for every LLM,
and it was previously doing display, body, and UI simultaneously.

- **Display**: Space Grotesk, weight 700, style normal. Tracking `-0.03em`.
- **Body**: IBM Plex Sans, weight 400. Weight 600 for emphasis and labels.
- **Mono**: JetBrains Mono, weight 400/500.
- Type scale anchor: `--text-display` = `clamp(2.75rem, 5vw + 1rem, 4.75rem)`
- Ratio: 1.25 (major third) off a 16px base.

Weight contrast runs 400 → 700, a 300-unit gap. The old build ran 400 → 900 in
one family, which is contrast by brute force.

**Mono carries exactly one role: machine-read values.** Prices, VAT figures,
spec values, version strings, file sizes, SHA hashes, licence terms. If a number
is read by a person to make a decision, it is mono and it is
`font-variant-numeric: tabular-nums`. Mono is never used for prose, never for
section labels, never for decoration. (Hallmark's gate 38 caps an *outlier* face
at two slots; mono here is the data register, which `typography.md` explicitly
blesses as a role, applied consistently rather than sprinkled.)

**Headings are roman.** No italic headers, ever. Emphasis is weight, accent, or a
drawn underline.

### No em dashes

Rendered copy does not use `—`. It is a recognisable AI tell. Rewrite the
sentence: use a full stop, a colon, a comma, or a middot separator. En dashes
stay in numeric ranges (`AED 200–500`), where they are typographically correct
and carry meaning. This overrides Hallmark's own `anti-patterns.md`, which
prefers em dashes over double hyphens; the project instruction wins.

## Spacing

4-point named scale. Values in [`tokens.css`](tokens.css). Pages must use named
tokens (`var(--space-md)`), never raw values.

Section rhythm is deliberately uneven: `--space-4xl` above a section break and
`--space-3xl` below, so the page doesn't read as a stack of equal boxes.

## Motion

- Easings: `--ease-out` `cubic-bezier(0.16, 1, 0.3, 1)`, plus `--ease-in` and
  `--ease-in-out`. Never the browser default `ease`. Never bounce or overshoot.
- Durations: `--dur-micro` 120ms · `--dur-short` 220ms · `--dur-long` 420ms.
- **Reveal pattern: one orchestrated hero entrance on load.** CSS-only, staggered
  by `--i` on DOM index, capped at ~500ms total. Nothing else reveals.
- Reduced-motion fallback: opacity-only, ≤ 150ms. Functional motion (the
  download progress bar, the release spinner) keeps running, because it carries
  information.

**Three motion primitives on the whole site. That is the budget.**

1. The hero load stagger.
2. The FAQ accordion (`grid-template-rows: 0fr → 1fr`).
3. State shifts on interactive elements (one signal each: hover shifts colour,
   press moves 1px).

**Cut from the old build:** scroll-triggered fade-up on every section (`FadeIn`
wrapped nearly everything, so the page never settled), and the infinite `linear`
marquee loop (banned: infinite loops pull the eye and never release it, and
`linear` is for progress bars). The marquee's *content* survives as a static
band. The trades list is real information; the conveyor belt was not.

## Microinteractions stance

- Silent success. No celebratory toasts.
- Hover delay 800ms, focus delay 0ms. Different intents, different timing.
- **Focus rings appear instantly.** Never transition `outline` on focus.
- Never `transition: all`. Name the properties.
- One signal per state. Hover shifts colour; press moves. Not both at once.
- Every hover affordance has a focus equivalent and works on coarse pointers.
- Hit targets ≥ 44×44px below 40rem. Never below.

## CTA voice

- **Primary**: ink fill, paper text, `--radius-input` (4px), weight 600,
  `--space-sm` / `--space-lg` padding. Verb-first: "Get ViperCore", "Download".
- **Secondary**: transparent, 1px `--color-rule` border, ink text. Same metrics.
- **Tertiary**: typographic link. `--color-accent-deep`, 1px underline that
  thickens on hover. No box.
- Labels never wrap. `white-space: nowrap` on every affordance.
- Never two primary CTAs in one row. The final CTA strip gets one button.

## Per-page allowances

- Marketing pages MAY use enrichment: real product captures in hairline
  `<figure>` frames. **Tier: real screenshots only.**
- App pages MUST NOT use enrichment. Function carries the page.
- Content pages: typography only.

## Imagery

**Real screenshots or nothing.** No hand-drawn fake UI, no re-drawn browser
chrome, no fake phone frames, no traffic-light dots. The old build hand-built
four fake POS mockups including a fake window title bar with a "Terminal 01"
status pill, which was the most reliable AI tell on the page.

Captures sit in `<figure>` with at most a hairline border and a real
`<figcaption>`. Until real captures land, frames render a labelled placeholder
naming the exact file and dimensions expected. **A placeholder ships as a
placeholder**; it never pretends to be product.

Capture list lives in [`public/screenshots/README.md`](public/screenshots/README.md).

### Motion in imagery: planned, not built

One screen recording is planned, in the tour's **billing** slot only. `<Frame>`
does not support video yet. The decision and the capture spec are in
[`public/screenshots/README.md`](public/screenshots/README.md#motion-planned-not-built).
The short version, because it is a design rule and not just a to-do:

- **Video, not GIF.** GIF is 10–20× the bytes, cannot be paused (WCAG 2.2.2),
  ignores `prefers-reduced-motion`, and bands at 256 colours on this palette.
- **One clip, not five.** The motion budget above is three primitives. Billing
  earns it because its copy claims *time* ("the whole flow takes seconds"), which
  a still cannot prove. Receipts, reports and inventory claim *content*, which is
  meant to be read, and a loop stops you reading.
- **Real recorded cursor only.** A cursor drawn in post is re-drawn chrome, same
  bucket as the fake title bars this redesign removed.

Adding a second clip is a change to the motion budget, not a content decision.
Amend this file first.

## What pages MUST share

- The wordmark: logo mark plus "ViperCore" in Space Grotesk 700, tracking `-0.03em`.
- The gold rule above, and the accent's ≤3% viewport footprint.
- Space Grotesk display, IBM Plex Sans body, JetBrains Mono values.
- The CTA voice: 4px radius, 600 weight, verb-first, never wrapping.
- Section heads: **stacked single column, no eyebrow.** See below.
- A `--color-focus` ring, 2px, instant, on every interactive element.

## What pages MAY differ on

- Macrostructure, within the page-type family declared above.
- Hero archetype, on marketing pages only.
- Section padding rhythm. Uneven is correct.

## Section heads: no eyebrows

**Zero eyebrows.** The old build ran a `Kicker` (gold rule plus tracked mono
caps) above every single section: "Built for UAE businesses", "What you get",
"Also included", "Pricing", "How it compares", "FAQ". When every section is
chaptered, none of them are, and the labels were unreadable gold-on-cream anyway.

Section heads are a display heading, stacked, single column, left-aligned. No
label above it. No number beside it. The tag-left / heading-right two-column
pattern is banned outright.

Two exceptions, both genuinely ordinal:

- `HowItWorks` step numbers (01–04). You must do them in that order.
- `terms` and `privacy` clause numbers. Legal documents cite by number.

Those are **content**. An eyebrow is decoration. The difference is whether
removing the number loses information.

## Exports

### tokens.css

Canonical. See [`tokens.css`](tokens.css) at the project root. It is the source
of truth and is imported by `src/app/globals.css`. Not duplicated here, so the
two can never drift.

### Tailwind v3 `theme.extend`

This project is on Tailwind v3, so tokens are mapped in
[`tailwind.config.ts`](tailwind.config.ts) via `var()` references rather than a
v4 `@theme` block. Because the colour tokens are OKLCH `var()`s, **Tailwind
opacity modifiers (`bg-paper/50`) do not work on them.** Every alpha value the
design needs is declared as its own named token (`--color-scrim`,
`--color-frost`). This is deliberate: it keeps the system closed.

`theme.screens` **replaces** Tailwind's defaults rather than extending them.
Mixing `rem` breakpoints into the `px` defaults silently disables the `min-` and
`max-` variants.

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
    "display": { "$value": "Space Grotesk",  "$type": "fontFamily" },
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
`--background` → paper, `--foreground` → ink, `--primary` → ink (not accent,
because accent is a signal and not a button fill), `--ring` → focus, and
`--radius` → 4px.

## Verified

Measured, not asserted. Re-run these if you change a colour token.

| Pair | Ratio | Needs |
|---|---|---|
| ink on paper | 13.89:1 | 4.5 |
| ink-2 on paper | 9.44:1 | 4.5 |
| muted on paper | 5.75:1 | 4.5 |
| muted on paper-2 | 6.33:1 | 4.5 |
| accent-deep on paper | 5.83:1 | 4.5 |
| accent-deep on paper-2 | 5.90:1 | 4.5 |
| ink on accent (text on a gold fill) | 7.71:1 | 4.5 |
| accent on ink (gold on a dark band) | 7.73:1 | 4.5 |
| paper on ink | 13.89:1 | 4.5 |
| ink-body on ink | 8.59:1 | 4.5 |
| ink-muted on ink | 4.74:1 | 4.5 |
| focus on paper | 4.48:1 | 3.0 |
| focus-on-ink on ink | 7.73:1 | 3.0 |

No horizontal scroll, no overflowing element, and no two-line clickable
affordance at 320 / 375 / 414 / 768px, on all four routes.
