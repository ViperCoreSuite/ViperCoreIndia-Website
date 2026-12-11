import Image from "next/image";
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
  /** Phone captures shown as a row instead of one wide frame. */
  phones?: { src: string; alt: string }[];
  alt?: string;
  caption: string;
}

const clip = (name: string) => ({
  webm: `/screenshots/tour-${name}.webm`,
  mp4: `/screenshots/tour-${name}.mp4`,
  poster: `/screenshots/tour-${name}-poster.webp`,
});

const steps: Step[] = [
  {
    id: "billing",
    plate: "Plate I",
    title: "Billing that stays out of your way",
    description:
      "Pick the table, tap the items, choose a size or an add-on, and send it to the kitchen. When the guests are done, open the table, take part cash and part UPI if they ask, and save. The whole flow is a few taps.",
    marginalia: ["Tables and running bills", "Sizes, add-ons and kitchen notes", "Split payment and UPI QR"],
    clip: clip("billing"),
    alt: "The billing screen as a table's order is rung up: a dosa with extra ghee, a large lassi, the order sent to the kitchen, then the bill paid part in cash and part by UPI.",
    caption: "A table order, sent to the kitchen and settled with a split payment.",
  },
  {
    id: "kitchen",
    plate: "Plate II",
    title: "The kitchen sees every order the moment it is sent",
    description:
      "Each station gets its own tickets: food to the kitchen, drinks to the bar, on a screen, on a printer, or both. Adding to a table sends only what is new. Cooks tap a ticket as they start it and again when it is ready.",
    marginalia: ["Kitchen and bar stations", "Only new items are sent", "Works on any tablet"],
    clip: clip("kitchen"),
    alt: "The kitchen display with tickets for four tables, split between Kitchen and Bar; tickets are marked started, ready and served.",
    caption: "The kitchen display, with tickets by station.",
  },
  {
    id: "waiter",
    plate: "Plate III",
    title: "Waiters take orders on their own phones",
    description:
      "No app to install and nothing extra to pay. A waiter scans a code once, signs in with their PIN, and takes the order at the table. It lands on the table's bill and on the kitchen ticket. It runs over your own Wi-Fi, so it keeps working when the internet is down.",
    marginalia: ["Any phone, no app", "Sign in with a PIN", "Works without internet"],
    phones: [
      { src: "/screenshots/phone-tables.png", alt: "A phone showing the list of tables, with running totals on the occupied ones." },
      { src: "/screenshots/phone-menu.png", alt: "A phone showing the menu for Table 3 with items being added." },
      { src: "/screenshots/phone-options.png", alt: "A phone asking for add-ons and a kitchen note for a masala dosa." },
      { src: "/screenshots/phone-review.png", alt: "A phone showing the order for Table 3 ready to send to the kitchen." },
    ],
    caption: "Tables, the menu, add-ons and a note, then send.",
  },
  {
    id: "receipts",
    plate: "Plate IV",
    title: "Receipts that look like yours",
    description:
      "Full receipt editor with your GSTIN, address, and custom lines. Preview live before you print, for the bill and for the kitchen ticket. Thermal printer native: 58mm or 80mm over USB.",
    marginalia: ["Your GSTIN and details", "Live preview", "58mm / 80mm"],
    clip: clip("receipts"),
    alt: "The receipt editor as fields are typed in: business name, GSTIN and address on the left, the thermal receipt preview updating live on the right.",
    caption: "The receipt editor, with a live thermal preview.",
  },
  {
    id: "reports",
    plate: "Plate V",
    title: "Numbers that actually help",
    description:
      "Today against yesterday, the day-end Z-report with cash, card and UPI, what sold and what did not, tax collected. Export to Excel or to Tally when your accountant asks. No waiting for end-of-month.",
    marginalia: ["Day-end Z-report", "GST summaries", "Excel and Tally export"],
    clip: clip("reports"),
    alt: "The reports screens in turn: the day end summary with charts, the Z-report with payment methods and the cash drawer, top items, category sales and the item summary.",
    caption: "Day end summary, Z-report, and item summaries.",
  },
  {
    id: "inventory",
    plate: "Plate VI",
    title: "Know what you have before you run out",
    description:
      "Track stock as it sells. Low-stock warnings, a restock forecast from your own sales, and a full record of every change. Add recipes and the dosa batter comes out of stock with every dosa sold.",
    marginalia: ["Low-stock alerts", "Auto-deduct on sale", "Recipes and food cost"],
    clip: clip("inventory"),
    alt: "The inventory screen as a delivery of mineral water is added to stock, and the change appears in the activity record.",
    caption: "A delivery added to stock, and the record updates.",
  },
];

export function Tour() {
  return (
    <section id="tour" className="section">
      <div className="shell">
        <h2 className="section__title">Built for how you actually work.</h2>
        <p className="section__lede">
          No bloat, no learning curve. Just the tools an Indian restaurant or
          cafe needs, running on hardware you already own.
        </p>

        <div className="mt-3xl flex flex-col gap-3xl">
          {steps.map((step) => (
            <article key={step.id}>
              {step.phones ? (
                <figure className="frame">
                  {/* Four phone captures in a row. Plain captures, no drawn
                      phone bezel (design.md § Imagery). */}
                  <div className="grid grid-cols-2 gap-md p-md md:grid-cols-4">
                    {step.phones.map((phone) => (
                      <Image
                        key={phone.src}
                        src={phone.src}
                        alt={phone.alt}
                        width={780}
                        height={1560}
                        loading="lazy"
                        sizes="(min-width: 48rem) 25vw, 50vw"
                        className="h-auto w-full border border-rule"
                      />
                    ))}
                  </div>
                  <figcaption>{`${step.plate} · ${step.caption}`}</figcaption>
                </figure>
              ) : (
                <Frame
                  pending={step.pending}
                  src={step.src}
                  clip={step.clip}
                  alt={step.alt}
                  width={1280}
                  height={800}
                  caption={`${step.plate} · ${step.caption}`}
                />
              )}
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
