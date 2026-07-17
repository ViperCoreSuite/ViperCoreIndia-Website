import { Frame } from "./Frame";

/* F5 · annotated screenshot, image-led. The tour reads as numbered plates in
 * a printed manual: a full-width capture, its plate caption, then the words
 * in an asymmetric 7/5 split beneath. Knobs: anchor=image-led · callouts=
 * margin list · frame=plain hairline. (The previous build ran the same
 * archetype text-led and alternating; both knobs changed.)
 *
 * Plate numerals are figure numbering, print convention, referenceable
 * content: they live in the caption, never above a section heading. */

const steps = [
  {
    id: "billing",
    plate: "Plate I",
    title: "Billing that stays out of your way",
    description:
      "Tap items, adjust quantities, apply discounts. The whole flow takes seconds. Hold bills mid-order, split payments, and send to kitchen without breaking stride. Built for speed during rush hour.",
    marginalia: ["Hold & recall bills", "Split payments", "Send to kitchen"],
    pending: "tour-billing.png · 1600×1000",
    caption: "Dine-in order, three lines, VAT applied at 5%.",
  },
  {
    id: "receipts",
    plate: "Plate II",
    title: "Receipts that look like yours",
    description:
      "Full receipt editor with your TRN, logo, business hours, and custom fields. Preview live before you print. Thermal printer native: no drivers, no fuss.",
    marginalia: ["Your TRN & logo", "Live preview", "58mm / 80mm"],
    pending: "tour-receipts.png · 1600×1000",
    caption: "The receipt editor, with a live thermal preview.",
  },
  {
    id: "reports",
    plate: "Plate III",
    title: "Numbers that actually help",
    description:
      "Revenue by hour, category breakdowns, cashier performance, tax summaries, all updated in real-time. Export to Excel when your accountant asks. No waiting for end-of-month.",
    marginalia: ["Revenue by hour", "Tax summaries", "Excel export"],
    pending: "tour-reports.png · 1600×1000",
    caption: "A day’s summary: revenue, orders, average ticket.",
  },
  {
    id: "inventory",
    plate: "Plate IV",
    title: "Know what you have before you run out",
    description:
      "Track stock in real-time. Get low-stock alerts before it’s too late. Auto-deduct on sales. See exactly what costs you money and what moves fast.",
    marginalia: ["Low-stock alerts", "Auto-deduct on sale", "Cost tracking"],
    pending: "tour-inventory.png · 1600×1000",
    caption: "Stock levels, with low and out-of-stock states.",
  },
];

export function Tour() {
  return (
    <section id="tour" className="section">
      <div className="shell">
        <h2 className="section__title">Built for how you actually work.</h2>
        <p className="section__lede">
          No bloat, no learning curve. Just the tools a UAE restaurant or
          retail shop needs, running on hardware you already own.
        </p>

        <div className="mt-3xl flex flex-col gap-3xl">
          {steps.map((step) => (
            <article key={step.id}>
              <Frame
                pending={step.pending}
                caption={`${step.plate} · ${step.caption}`}
              />
              <div className="mt-lg grid gap-x-3xl gap-y-md md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
                <div>
                  <h3 className="text-lg text-ink">{step.title}</h3>
                  <p className="mt-sm max-w-[58ch] text-muted">
                    {step.description}
                  </p>
                </div>
                <ul className="self-end">
                  {step.marginalia.map((item) => (
                    <li
                      key={item}
                      className="border-t border-rule-2 py-sm text-sm text-ink-2"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
