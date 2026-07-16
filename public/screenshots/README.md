# Screenshot shot list

The redesign puts real product captures at the centre of the homepage
(Workbench macrostructure). Until these files exist, each frame renders a
labelled placeholder naming the file it wants. Nothing fake ships.

## How to add one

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
| `hero-billing.png` | `src/components/Hero.tsx` | ViperCore Restaurant mid-order. The money shot: this is the LCP image and the first thing anyone sees. Show a real-looking order with a few lines and the VAT total visible. |
| `tour-billing.png` | `src/components/Tour.tsx` | The billing screen. Ideally showing a held bill or a split payment, since that's what the copy claims. |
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
