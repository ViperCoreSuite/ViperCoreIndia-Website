import Link from "next/link";

/* One plan, so one panel. The honest shape for a single-plan product is a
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
  "Tables, kitchen tickets & kitchen display",
  "Waiter ordering on any phone",
  "Sizes, add-ons, split bills & UPI QR",
  "QR table ordering for guests",
  "Stock, recipes & purchases",
  "Staff roles, shifts & attendance",
  "Loyalty points",
  "Reports, Tally & Excel export",
  "Data backup, restore & audit trail",
];

const terms = [
  { label: "Billed", value: "Monthly or yearly" },
  { label: "Yearly", value: "₹4,999, two months free" },
  { label: "Try it first", value: "₹5 for 7 days, paid once" },
  { label: "Updates", value: "All included" },
  { label: "Tills", value: "1 per outlet" },
  { label: "If you stop paying", value: "Read-only, data stays yours" },
];

export function Pricing() {
  return (
    <section id="pricing" className="section">
      <div className="shell">
        <h2 className="section__title">One plan. Everything in it.</h2>
        <p className="section__lede">
          One price per outlet. Every feature and every update is included,
          and it still runs offline on your own PC. Pay monthly, or yearly and
          get two months free.
        </p>

        <div className="mt-3xl grid gap-2xl md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-3xl">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-muted">
              Everything, in every plan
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
                  ViperCore subscription
                  <span className="ml-2xs font-normal normal-case tracking-normal">
                    · per outlet
                  </span>
                </h3>
                <p className="mt-sm flex items-baseline gap-xs">
                  <span className="font-display text-md font-bold text-accent-deep">
                    ₹
                  </span>
                  <span className="font-display text-3xl font-bold tabular-nums tracking-[-0.015em] text-ink">
                    499
                  </span>
                  <span className="text-sm text-muted">a month</span>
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
                  href="/buy"
                  data-trial-cta
                  className="btn btn--primary btn--lg btn--block"
                >
                  Start with a free trial
                </Link>
                <p className="mt-sm text-sm text-ink">
                  Or{" "}
                  <Link href="/buy?plan=week" className="link-cta">
                    try it for 7 days at ₹5
                  </Link>
                  , paid once with no mandate.
                </p>
                <p className="mt-md text-sm text-muted">
                  7-day free trial, free installation, and a 30-day money-back
                  guarantee. Cancel any time: your data stays on your PC and
                  stays readable.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
