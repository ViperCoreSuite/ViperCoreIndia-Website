/* F4 · step sequence. Knobs: numbering=01/02/03 · layout=vertical stack ·
 * connector=line.
 *
 * These numbers survive the site-wide eyebrow ban because they are content, not
 * decoration: you cannot activate before you install. Removing them loses
 * information. That is the test. See design.md § Section heads.
 *
 * Vertical, not the old four-across row. Across a row, step 04 sits as far from
 * step 01 as the eye can travel and the connectors read as dividers between
 * peers. Stacked, the sequence reads as a sequence. */

const steps = [
  {
    number: "01",
    title: "Purchase",
    description:
      "Pay AED 1,500 once. You receive an activation key via email within minutes.",
  },
  {
    number: "02",
    title: "Install",
    description:
      "Download ViperCore on any Windows PC. Run the installer. No server required.",
  },
  {
    number: "03",
    title: "Activate",
    description:
      "Enter your activation key and set a master PIN. Your business details are configured during setup.",
  },
  {
    number: "04",
    title: "Configure",
    description:
      "Add your menu items, set prices with 5% VAT, connect your printer. You're live.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section section--ink">
      <div className="shell">
        <h2 className="section__title">Up and running in minutes.</h2>
        <p className="section__lede">
          No server to provision, no onboarding call to book. Four steps between
          paying and taking your first order.
        </p>

        <ol className="mt-3xl max-w-[52rem]">
          {steps.map((step, i) => (
            <li
              key={step.number}
              className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-lg"
            >
              {/* the connector: a line, drawn only between steps */}
              <div className="flex flex-col items-center">
                <span className="font-mono text-sm font-medium tabular-nums text-accent">
                  {step.number}
                </span>
                {i < steps.length - 1 && (
                  <span className="my-xs w-px flex-1 bg-rule-dark" aria-hidden />
                )}
              </div>

              <div className={i < steps.length - 1 ? "pb-xl" : ""}>
                <h3 className="text-md text-paper">{step.title}</h3>
                <p className="mt-2xs max-w-[54ch] text-sm text-ink-muted">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
