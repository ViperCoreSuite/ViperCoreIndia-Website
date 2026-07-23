import Link from "next/link";

/* One price, so one panel. The honest shape for a single-SKU product is a
 * licence certificate: a double-rule frame, the price set in the display
 * face, the terms as aligned values. Not a three-tier grid with a fake
 * "recommended" badge.
 *
 * The double rule is drawn the print way (hairline, paper, hairline) in
 * .cert / .cert__inner. One containment layer; the inner border is a frame
 * stroke, not a nested card. */

const included = [
  "Fast billing & GST invoices (CGST/SGST)",
  "100% offline operation",
  "Encrypted local storage (AES-256)",
  "Thermal printing (58 / 80mm)",
  "Inventory tracking",
  "Reports, analytics & Excel export",
  "Multi-user roles & PIN login",
  "Data backup, restore & audit trail",
];

const terms = [
  { label: "Licence", value: "One-time" },
  { label: "Subscriptions", value: "None, ever" },
  { label: "Free update plan", value: "Included" },
  { label: "Pro Maintenance", value: "₹2,000 / yr, optional" },
  { label: "If you never subscribe", value: "Keeps working, offline" },
];

export function Pricing() {
  return (
    <section id="pricing" className="section">
      <div className="shell">
        <h2 className="section__title">Buy it once. Run it forever.</h2>
        <p className="section__lede">
          One flat price per edition. No subscriptions, no monthly fees, ever.
          A free update plan is included; Pro Maintenance adds monthly updates
          and priority support if you want them.
        </p>

        <div className="mt-3xl grid gap-2xl md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-3xl">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-muted">
              Everything, in every edition
            </h3>
            <ul className="mt-md grid gap-x-xl sm:grid-cols-2">
              {included.map((item) => (
                <li
                  key={item}
                  className="border-t border-rule-2 py-sm text-sm text-ink-2"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* The licence certificate */}
          <div className="cert self-start">
            <div className="cert__inner">
              <div className="border-b border-rule p-lg">
                <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-muted">
                  ViperCore licence
                  <span className="ml-2xs font-normal normal-case tracking-normal">
                    · per edition
                  </span>
                </h3>
                <p className="mt-sm flex items-baseline gap-xs">
                  <span className="font-display text-md font-bold text-accent-deep">
                    ₹
                  </span>
                  <span className="font-display text-3xl font-bold tabular-nums tracking-[-0.015em] text-ink">
                    10,000
                  </span>
                </p>
              </div>

              <dl className="p-lg">
                {terms.map((term) => (
                  <div
                    key={term.label}
                    className="flex flex-wrap items-baseline justify-between gap-x-md gap-y-3xs py-xs"
                  >
                    <dt className="text-sm text-muted">{term.label}</dt>
                    <dd className="font-mono text-sm tabular-nums text-ink">
                      {term.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="p-lg pt-0">
                <Link
                  href="/download"
                  className="btn btn--primary btn--lg btn--block"
                >
                  Get lifetime access
                </Link>
                <p className="mt-md text-sm text-muted">
                  7-day free trial, free installation, and a 30-day money-back
                  guarantee. The copy on your PC keeps running offline whether
                  you subscribe to updates or not.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
