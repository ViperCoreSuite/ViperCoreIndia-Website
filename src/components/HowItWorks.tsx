/* F4 · step sequence. Knobs this build: numbering=01/02/03 · layout=vertical
 * stack · connector=none. (Previous build drew a connector line and sat on
 * the ink band; the ink band now closes the page instead.)
 *
 * These numbers survive the site-wide eyebrow ban because they are content,
 * not decoration: you cannot activate before you install. Removing them loses
 * information. That is the test. See design.md § Section heads. */

const steps = [
  {
    number: "01",
    title: "Purchase",
    description:
      "Choose monthly or yearly. Two keys appear on screen as soon as you sign up: a download key to fetch your installer, and an activation key to license the app.",
  },
  {
    number: "02",
    title: "Install",
    description:
      "Enter your download key on this site to download ViperCore, then run the installer on any Windows PC. No server required.",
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
      "Add your menu items, set prices with GST, connect your printer. You’re live.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section">
      <div className="shell">
        <h2 className="section__title">Up and running in minutes.</h2>
        <p className="section__lede">
          No server to provision, no onboarding call to book. Four steps
          between paying and taking your first order.
        </p>

        {/* role="list" restored explicitly: Tailwind preflight strips the
         * list styling, and VoiceOver drops list semantics with it */}
        <ol role="list" className="mt-3xl max-w-[52rem]">
          {steps.map((step, i) => (
            <li
              key={step.number}
              className={
                "grid grid-cols-[minmax(3.5rem,auto)_minmax(0,1fr)] items-baseline gap-x-lg py-lg" +
                (i > 0 ? " border-t border-rule-2" : "")
              }
            >
              <span
                aria-hidden
                className="font-display text-xl font-semibold tabular-nums tracking-[-0.015em] text-accent-deep"
              >
                {step.number}
              </span>

              <div>
                <h3 className="text-md text-ink">{step.title}</h3>
                <p className="mt-2xs max-w-[54ch] text-sm text-muted">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-xl max-w-[54ch] border-t border-rule-2 pt-lg text-sm text-muted">
          Prefer hands-off? We offer on-site installation, migrate your items,
          prices and GST settings from your current POS, and have most setups
          finished in under an hour.
        </p>
      </div>
    </section>
  );
}
