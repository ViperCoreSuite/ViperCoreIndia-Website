# Capture list

**2026-12-11:** every plate was re-recorded from the current India app (a demo
outlet, "Saffron Leaf Kitchen", with an Indian menu and two days of bills) at
1280×800, scripted so the clips can be redone when the app changes:
`tour-billing`, `tour-kitchen` (new), `tour-receipts`, `tour-reports`,
`tour-inventory`, each as `.mp4` / `.webm` / `-poster.png`. Plate III is four
phone stills of the waiter ordering page (`phone-*.png`, 780×1560). The notes
below this point describe the earlier captures and are kept for history.

Real product captures carry the homepage tour, presented as numbered plates
(Stat-Led macrostructure, 2026-07-17 redesign). Until these files exist, each
frame renders a labelled placeholder naming the file it wants. Nothing fake
ships.

**2026-07-23 (India conversion):** `tour-reports.*` and `tour-inventory.*`
were the UAE edition's captures — the Reports plate's Z-report showed AED
prices and the Inventory plate showed a VAT line, both baked into the video
frames and posters. Re-encoding the copy around them (AED→₹, VAT→GST) does
nothing to pixels already recorded, so the files have been deleted and both
plates reverted to `pending` until someone records the India app for real.
`tour-billing.*` and `tour-receipts.*` were re-checked and already read GST
on screen (recorded after the India conversion), so they were left alone.

## How to add a still

1. Capture the real app at **1600×1000** (16:10), PNG.
2. Save it here with the exact filename below.
3. Open the component listed and pass `src` + `alt` to `<Frame>`:

```tsx
<Frame
  src="/screenshots/tour-billing.png"
  alt="The billing screen with a three-line dine-in order and GST applied."
  caption="Dine-in order, three lines, GST applied."
/>
```

The `pending` prop can then be removed. `alt` is not optional. It is the
caption's job to add context, and alt's job to describe the image for someone
who can't see it. They should not be the same sentence.

## The shots

| File | Used in | What to capture |
|---|---|---|
| ~~`hero-wizard.png`~~ | `src/components/Hero.tsx` | Superseded 2026-07-18, same day it shipped: the hero now runs the onboarding wizard LIVE (ported app code, `WizardEmbed.tsx`), so the still came out. See design.md § Imagery. |
| `hero-billing.png` | *(no slot right now)* | Unassigned since the hero went typographic (2026-07-17) and then took the wizard still instead (2026-07-18). If the hero ever wants a billing capture, this is the file it takes. |
| ~~`tour-billing.png`~~ | `src/components/Tour.tsx` | Superseded — the motion clip below landed 2026-07-18 and holds this slot (`tour-billing.mp4` / `.webm` / `-poster.png`). |
| ~~`tour-receipts.png`~~ | `src/components/Tour.tsx` | Superseded — the receipts clip landed 2026-07-18 (`tour-receipts.mp4` / `.webm` / `-poster.png`; 1440×810 source, 24s). |
| ~~`tour-reports.png`~~ | `src/components/Tour.tsx` | Superseded twice on 2026-07-18: first shipped as a still extracted from the "Inventory" recording, then replaced the same day by the reports clip (`tour-reports.mp4` / `.webm` / `-poster.png`) when the owner recorded one. |
| `tour-reports.mp4` / `.webm` / `-poster.png` | `src/components/Tour.tsx` | The 2026-07-18 clip was the UAE capture (AED prices baked into the Z-report frame) and was deleted 2026-07-23 during the India conversion. Plate III is back to `pending`; needs a fresh India recording. |
| ~~`tour-inventory.png`~~ | `src/components/Tour.tsx` | Superseded — the inventory clip landed 2026-07-18 (`tour-inventory.mp4` / `.webm` / `-poster.png`). |
| `tour-inventory.mp4` / `.webm` / `-poster.png` | `src/components/Tour.tsx` | The 2026-07-18 clip was the UAE capture (a VAT line in the item summary) and was deleted 2026-07-23 during the India conversion. Plate IV is back to `pending`; needs a fresh India recording. |

## Two rules

**Capture real data, not `Test Item 1`.** A screenshot of a seeded demo database
is the second-most-obvious tell after a hand-drawn mockup. Use plausible menu
items and prices from a real Indian venue.

**No window chrome in the capture.** Crop to the app's own viewport: no
Windows title bar, no taskbar. The `<figure>` supplies a hairline border and
that is the entire frame. See `design.md` § Imagery.

---

# Motion: built 2026-07-18

All four plates are motion clips, all real captures scaled to 1280 per the
spec below:

- **Billing** (Plate I): `tour-billing.*` from "Placing Order", 13.3s,
  1920×1198 source.
- **Receipts** (Plate II): `tour-receipts.*` from "Receipt Editing", 24s,
  1440×810 source, cropped to the 1296×810 app window (the raw capture had
  desktop wallpaper on both flanks; the no-chrome rule applies to video too).
- **Reports** (Plate III): `tour-reports.*` from "Reports", 13.8s, recorded
  by the owner specifically for this slot after the first attempt shipped as
  a still (the combined recording had only ~4s of static reports footage).
  Walks day end summary, the Z-report, best in category, and item summary,
  all with real data. Same window crop.
- **Inventory** (Plate IV): `tour-inventory.*`, the first 11s of the
  combined "Inventory" recording: list, an adjustment saved, the audit trail
  updating. The recorder's zoom moves are part of the capture; the 72px
  window crop holds through them because the window sits centered at scale 1.

`<Frame>` takes a `clip` prop; playback rules live in
`src/components/FrameClip.tsx`. This section keeps the decision and the spec,
so whoever wants to re-capture has the reasoning rather than just the outcome.

**Amendments, 2026-07-18:** the original decision below was one clip (billing
only), because billing claims *time* and the others claim *content*. The owner
requested a second clip for receipts the same day (the live preview is itself
a time-claim), then supplied a combined inventory-and-reports recording asking
for one clip and one still. Inventory took the clip (an adjustment is an
action; watching it happen is the claim) and reports took the still (a summary
is read, not watched). Of the original one-clip reasoning, only the reports
plate survives as a still. The section below is kept as written.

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

The audience is Indian shop owners on phones, often on cellular. Five GIFs is a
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
- **Receipts / Reports / Inventory** claim *content*: the GSTIN on the receipt, the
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
| Content | One full dine-in order: a few items tapped, GST applied, payment taken. A real venue's menu, real prices. |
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

## How it is built

`<Frame>` takes an optional `clip` prop and renders `<video muted loop
playsinline poster>` (via `FrameClip`) in place of the `<img>`, with:

- **A poster frame**, always. It is what shows before play and under reduced
  motion, and it prevents a blank box during load.
- **Pause when off-screen** via `IntersectionObserver`. A clip looping in a
  viewport nobody is looking at is wasted battery on a phone.
- **`prefers-reduced-motion: reduce` renders the poster only.** No autoplay, no
  loop. This is not optional; it is the same rule the rest of the site follows.
- **A real pause control**, so the clip is dismissible. WCAG 2.2.2.
- **Never `loading="lazy"` or `fetchpriority` games** if it ever moves to the
  hero, where it would be the LCP element.

The poster is the clip's own first frame (`tour-billing-poster.png`), so it
matches what plays; no separate still is needed for this slot.
