import { FadeIn } from "./FadeIn";
import { Kicker } from "./Kicker";

const rows = [
  { label: "What you pay upfront", viper: "AED 1,500, once", other: "AED 200–500 / month" },
  { label: "Year two onward", viper: "AED 0–200 / year", other: "AED 2,400–6,000 / year" },
  { label: "Runs offline", viper: "Always", other: "Needs a connection" },
  { label: "Where your data lives", viper: "On your PC", other: "Their servers" },
  { label: "Thermal printing", viper: "Direct USB", other: "Via cloud print" },
  { label: "If you stop paying", viper: "Keeps working", other: "Access ends" },
];

export function Comparison() {
  return (
    <section className="py-28 bg-cream-light border-y border-charcoal/[0.06]">
      <div className="container-main">
        <div className="max-w-xl mb-14">
          <Kicker>How it compares</Kicker>
          <h2 className="section-title">Stop renting your POS.</h2>
          <p className="section-sub">
            Cloud platforms bill you every month for as long as you use them.
            ViperCore is a licence you buy once and run on your own machine.
          </p>
        </div>

        <FadeIn>
          <div className="max-w-[860px]">
            {/* Column heads */}
            <div className="grid grid-cols-[1.3fr_1fr_1fr] items-end pb-3">
              <span />
              <span className="pl-5 border-t-2 border-gold pt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-charcoal">
                ViperCore
              </span>
              <span className="pl-5 pt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Typical cloud POS
              </span>
            </div>

            {rows.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[1.3fr_1fr_1fr] items-baseline border-t border-charcoal/[0.09] py-4"
              >
                <span className="text-[0.9rem] text-muted pr-4">{row.label}</span>
                <span className="pl-5 text-[0.95rem] font-semibold text-charcoal">
                  {row.viper}
                </span>
                <span className="pl-5 text-[0.9rem] text-muted">{row.other}</span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
