# Capture list

Real product captures carry the homepage tour, presented as numbered plates
(Stat-Led macrostructure, 2026-07-17 redesign). Until these files exist, each
frame renders a labelled placeholder naming the file it wants. Nothing fake
ships.

## How to add a still

1. Capture the real app at **1600×1000** (16:10), PNG.
2. Save it here with the exact filename below.
3. Open the component listed and pass `src` + `alt` to `<Frame>`:

```tsx
<Frame
  src="/screenshots/tour-billing.png"
  alt="The billing screen with a three-line dine-in order and 5% VAT applied."
  caption="Dine-in order, three lines, VAT applied at 5%."
/>
```

The `pending` prop can then be removed. `alt` is not optional. It is the
caption's job to add context, and alt's job to describe the image for someone
who can't see it. They should not be the same sentence.

## The shots

| File | Used in | What to capture |
|---|---|---|
| `hero-billing.png` | *(no slot right now)* | The 2026-07-17 Stat-Led hero is typographic; the price figure is the hero. If a future amendment gives the hero a capture again, this is the file it takes: ViperCore Restaurant mid-order, a real-looking order with the VAT total visible. |
| `tour-billing.png` | `src/components/Tour.tsx` | The billing screen. Ideally showing a held bill or a split payment, since that's what the copy claims. Superseded if the motion clip below lands. |
| `tour-receipts.png` | `src/components/Tour.tsx` | The receipt editor with the live thermal preview visible, TRN and logo populated. |
| `tour-reports.png` | `src/components/Tour.tsx` | A day's summary: revenue, order count, average ticket, the by-hour chart. |
| `tour-inventory.png` | `src/components/Tour.tsx` | Stock list showing all three states: in stock, low, out. |

## Two rules

**Capture real data, not `Test Item 1`.** A screenshot of a seeded demo database
is the second-most-obvious tell after a hand-drawn mockup. Use plausible menu
items and prices from a real UAE venue.

**No window chrome in the capture.** Crop to the app's own viewport: no
Windows title bar, no taskbar. The `<figure>` supplies a hairline border and
that is the entire frame. See `design.md` § Imagery.

---

# Motion: planned, not built

A screen recording showing the mouse working a real order is planned. `<Frame>`
does **not** support video yet. This section is the decision and the spec, so
whoever wires it up (or whoever asks why there's only one clip) has the reasoning
rather than just the outcome.

## The decision

**One clip, in the billing slot. Video, not GIF. Everything else stays a still.**

### Video, not GIF

GIF has no real inter-frame compression and caps at 256 colours. The same
8-second capture:

| Format | Rough size |
|---|---|
| GIF @ 1600×1000 | ~5–15 MB |
| MP4 (H.264) | ~300–800 KB |
| WebM (VP9) | ~200–500 KB |

The audience is UAE shop owners on phones, often on cellular. Five GIFs is a
30–70 MB page, which is a "does not load" problem rather than a taste one. GIF
also cannot be paused (auto-playing content over 5s without a pause control fails
WCAG 2.2.2), ignores `prefers-reduced-motion` entirely, and will band and dither
visibly on this cream-and-gold UI at 256 colours. Video fixes all four and costs
nothing.

### One, not five

The site's whole motion budget is three primitives (`design.md` § Motion). Five
looping clips would rebuild the exact "page never settles" tell the redesign
removed, and a loop actively prevents reading.

Which slot earns it comes down to what each one claims:

- **Billing** claims *time*: "the whole flow takes seconds", "without breaking
  stride", "built for speed during rush hour". A still cannot prove a claim about
  time. **This is the one.**
- **Receipts / Reports / Inventory** claim *content*: the TRN on the receipt, the
  tax summary, the low-stock states. These are meant to be read, and a 6-second
  loop pulls the page out from under a reader mid-sentence.

Motion where the claim is speed; stills where the claim is substance.

### Billing slot, not the hero

The hero's job is the headline and the CTA; a loop beside them competes for the
eye, and a hero video is an LCP risk on mobile. By the tour, the reader has opted
in. If the hero takes it later, that is defensible, but it is a deliberate change
and not a default.

## Capture spec

| | |
|---|---|
| File | `tour-billing.mp4` + `tour-billing.webm` + `tour-billing-poster.png` |
| Length | ~8 seconds. Long enough to ring up an order, short enough to loop without boring. |
| Size | 1280×800 is enough. 1600×1000 if the UI needs it. 16:10 either way, matching the stills. |
| Content | One full dine-in order: a few items tapped, VAT applied, payment taken. A real venue's menu, real prices. |
| Audio | None. Record without it; do not rely on `muted` to hide it. |
| Cursor | Real recorded cursor, **not** a synthetic one drawn in post. A drawn cursor is re-drawn chrome and lands in the same bucket as the fake title bars this redesign deleted. |
| Movement | Deliberate and slow. A cursor that darts and overshoots reads amateur. Slow purposeful clicks read as "this is how fast the real thing is". |
| Chrome | Same rule as the stills: crop to the app's viewport. No title bar, no taskbar. |

`ffmpeg` for both encodes, from one source recording:

```bash
ffmpeg -i source.mov -an -vf scale=1280:-2 -c:v libx264 -crf 23 -pix_fmt yuv420p -movflags +faststart tour-billing.mp4
ffmpeg -i source.mov -an -vf scale=1280:-2 -c:v libvpx-vp9 -crf 34 -b:v 0 tour-billing.webm
ffmpeg -i source.mov -vf "select=eq(n\,0),scale=1280:-2" -vframes 1 tour-billing-poster.png
```

`-an` strips audio. `+faststart` moves the MP4 index to the front so it starts
without downloading the whole file.

## What building it involves

`<Frame>` gains an optional clip prop and renders `<video muted loop playsinline
poster>` in place of the `<img>`, with:

- **A poster frame**, always. It is what shows before play and under reduced
  motion, and it prevents a blank box during load.
- **Pause when off-screen** via `IntersectionObserver`. A clip looping in a
  viewport nobody is looking at is wasted battery on a phone.
- **`prefers-reduced-motion: reduce` renders the poster only.** No autoplay, no
  loop. This is not optional; it is the same rule the rest of the site follows.
- **A real pause control**, so the clip is dismissible. WCAG 2.2.2.
- **Never `loading="lazy"` or `fetchpriority` games** if it ever moves to the
  hero, where it would be the LCP element.

The still (`tour-billing.png`) stays as the poster source, so nothing is wasted
if the clip never lands.
