import { Frame } from "./Frame";

/* F5 · annotated screenshot, image-led. The tour reads as numbered plates in
 * a printed manual: a full-width capture, its plate caption, then the words
 * in an asymmetric 7/5 split beneath. Knobs: anchor=image-led · callouts=
 * margin list · frame=plain hairline. (The previous build ran the same
 * archetype text-led and alternating; both knobs changed.)
 *
 * Plate numerals are figure numbering, print convention, referenceable
 * content: they live in the caption, never above a section heading. */

interface Step {
  id: string;
  plate: string;
  title: string;
  description: string;
  marginalia: string[];
  /** Named placeholder until the capture lands. */
  pending?: string;
  /** A still capture. */
  src?: string;
  /** A capture in motion. See public/screenshots/README.md § Motion. */
  clip?: { webm: string; mp4: string; poster: string };
  alt?: string;
  caption: string;
}

const steps: Step[] = [
  {
    id: "billing",
    plate: "Plate I",
    title: "Billing that stays out of your way",
    description:
      "Tap items, adjust quantities, apply discounts. The whole flow takes seconds. Hold bills mid-order, split payments, and send to kitchen without breaking stride. Built for speed during rush hour.",
    marginalia: ["Hold & recall bills", "Split payments", "Send to kitchen"],
    clip: {
      webm: "/screenshots/tour-billing.webm",
      mp4: "/screenshots/tour-billing.mp4",
      poster: "/screenshots/tour-billing-poster.png",
    },
    alt: "The billing screen as a dine-in order is rung up: items tapped from the menu grid, the bill totalling on the right, payment taken.",
    caption: "A dine-in order rung up in real time.",
  },
  {
    id: "receipts",
    plate: "Plate II",
    title: "Receipts that look like yours",
    description:
      "Full receipt editor with your GSTIN, logo, business hours, and custom fields. Preview live before you print. Thermal printer native: no drivers, no fuss.",
    marginalia: ["Your GSTIN & logo", "Live preview", "58mm / 80mm"],
    clip: {
      webm: "/screenshots/tour-receipts.webm",
      mp4: "/screenshots/tour-receipts.mp4",
      poster: "/screenshots/tour-receipts-poster.png",
    },
    alt: "The receipt editor as fields are changed: business details typed in on the left, the thermal receipt preview updating live on the right.",
    caption: "The receipt editor, with a live thermal preview.",
  },
  {
    id: "reports",
    plate: "Plate III",
    title: "Numbers that actually help",
    description:
      "Revenue by hour, category breakdowns, cashier performance, tax summaries, all updated in real-time. Export to Excel when your accountant asks. No waiting for end-of-month.",
    marginalia: ["Revenue by hour", "Tax summaries", "Excel export"],
    clip: {
      webm: "/screenshots/tour-reports.webm",
      mp4: "/screenshots/tour-reports.mp4",
      poster: "/screenshots/tour-reports-poster.png",
    },
    alt: "The reports section walked through: the day end summary with its charts, the end of day Z-report with payment methods and cash drawer, then best in category and item summary.",
    caption: "Day end summary, Z-report, and item summaries.",
  },
  {
    id: "inventory",
    plate: "Plate IV",
    title: "Know what you have before you run out",
    description:
      "Track stock in real-time. Get low-stock alerts before it’s too late. Auto-deduct on sales. See exactly what costs you money and what moves fast.",
    marginalia: ["Low-stock alerts", "Auto-deduct on sale", "Cost tracking"],
    clip: {
      webm: "/screenshots/tour-inventory.webm",
      mp4: "/screenshots/tour-inventory.mp4",
      poster: "/screenshots/tour-inventory-poster.png",
    },
    alt: "The inventory screen as stock is adjusted: the item list with stock levels and reorder points, an adjustment dialog saved, and the audit trail updating below.",
    caption: "A stock adjustment saved, and the audit trail updates.",
  },
];

export function Tour() {
  return (
    <section id="tour" className="section">
      <div className="shell">
        <h2 className="section__title">Built for how you actually work.</h2>
        <p className="section__lede">
          No bloat, no learning curve. Just the tools an Indian restaurant or
          retail shop needs, running on hardware you already own.
        </p>

        <div className="mt-3xl flex flex-col gap-3xl">
          {steps.map((step) => (
            <article key={step.id}>
              <Frame
                pending={step.pending}
                src={step.src}
                clip={step.clip}
                alt={step.alt}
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
