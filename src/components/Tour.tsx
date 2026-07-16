import { Frame } from "./Frame";
import { clsx } from "clsx";

/* F5 · annotated screenshot, the Workbench body. A sequence of capture blocks,
 * each with a caption and a short margin list. Knobs: callouts=margin labels ·
 * frame=plain hairline · anchor=alternating.
 *
 * Replaces the old tab switcher. Tabs hid three quarters of the product behind
 * a click and needed JS, state, and a 180px min-height to stop the layout
 * jumping between panels. A tour you scroll shows all four. No JS, no state,
 * no motion: the page is composed, not performed.
 *
 * The four hand-drawn mockups it used to switch between are gone. See
 * design.md § Imagery. */

const steps = [
  {
    id: "billing",
    title: "Billing that stays out of your way",
    description:
      "Tap items, adjust quantities, apply discounts. The whole flow takes seconds. Hold bills mid-order, split payments, and send to kitchen without breaking stride. Built for speed during rush hour.",
    marginalia: ["Hold & recall bills", "Split payments", "Send to kitchen"],
    pending: "tour-billing.png · 1600×1000",
    caption: "Dine-in order, three lines, VAT applied at 5%.",
  },
  {
    id: "receipts",
    title: "Receipts that look like yours",
    description:
      "Full receipt editor with your TRN, logo, business hours, and custom fields. Preview live before you print. Thermal printer native: no drivers, no fuss.",
    marginalia: ["Your TRN & logo", "Live preview", "58mm / 80mm"],
    pending: "tour-receipts.png · 1600×1000",
    caption: "The receipt editor, with a live thermal preview.",
  },
  {
    id: "reports",
    title: "Numbers that actually help",
    description:
      "Revenue by hour, category breakdowns, cashier performance, tax summaries, all updated in real-time. Export to Excel when your accountant asks. No waiting for end-of-month.",
    marginalia: ["Revenue by hour", "Tax summaries", "Excel export"],
    pending: "tour-reports.png · 1600×1000",
    caption: "A day's summary: revenue, orders, average ticket.",
  },
  {
    id: "inventory",
    title: "Know what you have before you run out",
    description:
      "Track stock in real-time. Get low-stock alerts before it's too late. Auto-deduct on sales. See exactly what costs you money and what moves fast.",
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
          No bloat, no learning curve. Just the tools a UAE restaurant or retail
          shop needs, running on hardware you already own.
        </p>

        <div className="mt-3xl flex flex-col gap-3xl">
          {steps.map((step, i) => (
            <article
              key={step.id}
              className="grid items-center gap-xl md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
            >
              <div className={clsx(i % 2 === 1 && "md:order-2")}>
                <h3 className="text-lg text-ink">{step.title}</h3>
                <p className="mt-sm max-w-[52ch] text-muted">
                  {step.description}
                </p>
                <ul className="mt-lg flex flex-col">
                  {step.marginalia.map((item) => (
                    <li
                      key={item}
                      className="border-t border-rule py-sm text-sm text-ink-2"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <Frame
                className={clsx(i % 2 === 1 && "md:order-1")}
                pending={step.pending}
                caption={step.caption}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
