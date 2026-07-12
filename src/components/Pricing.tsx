import Link from "next/link";
import { FadeIn } from "./FadeIn";
import { Kicker } from "./Kicker";

const included = [
  "Billing, orders & receipts",
  "VAT tax invoices with TRN",
  "Refunds, cash drawer & Z-report",
  "Inventory & customer records",
  "Thermal printing (58 / 80mm)",
  "Reports & Excel export",
  "Multi-user PIN or password login",
  "Local backups & auto-updates",
];

// Licence terms, shown as itemised invoice lines with dotted leaders.
const terms = [
  { label: "Licence", value: "One-time" },
  { label: "Year one updates", value: "Included" },
  { label: "After year one", value: "AED 200 / yr, optional" },
  { label: "If you don't renew", value: "Keeps working, offline" },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-28">
      <div className="container-main">
        <div className="max-w-xl mb-14">
          <Kicker>Pricing</Kicker>
          <h2 className="section-title">Buy it once.<br />Run it forever.</h2>
          <p className="section-sub">
            One flat price per edition — no monthly bill, no per-terminal fee.
            The first year of updates is on us.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-16 gap-y-12 items-start">
          {/* Included — a quiet editorial list, no checkmark grid */}
          <FadeIn className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted mb-6">
              Everything, in every edition
            </p>
            <ul className="grid sm:grid-cols-2 gap-x-10">
              {included.map((item) => (
                <li
                  key={item}
                  className="flex items-baseline gap-3 py-3 border-b border-charcoal/[0.08] text-[0.95rem]"
                >
                  <span className="w-4 h-px bg-gold shrink-0 translate-y-[-0.3em]" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>

          {/* Licence — a light invoice-style card, not a dark SaaS pricing box */}
          <FadeIn delay={80} className="lg:col-span-5">
            <div className="border border-charcoal/12 rounded-[14px] bg-cream-light overflow-hidden">
              <div className="px-7 pt-7 pb-6 border-b border-dashed border-charcoal/15">
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
                  ViperCore licence · per edition
                </p>
                <div className="flex items-baseline gap-2 mt-3">
                  <span className="font-mono text-sm text-gold font-semibold">AED</span>
                  <span className="text-[3.4rem] leading-none font-[900] tracking-[-0.04em] text-ink">
                    1,500
                  </span>
                </div>
              </div>

              <div className="px-7 py-5 font-mono text-[0.8rem]">
                {terms.map((t) => (
                  <div key={t.label} className="flex items-baseline gap-2 py-2">
                    <span className="text-muted">{t.label}</span>
                    <span className="flex-1 border-b border-dotted border-charcoal/25 translate-y-[-0.2em]" />
                    <span className="text-charcoal font-semibold">{t.value}</span>
                  </div>
                ))}
              </div>

              <div className="px-7 pb-7 pt-1">
                <Link href="/download" className="btn btn-primary btn-block !mt-0">
                  Get lifetime access
                </Link>
                <p className="text-[0.78rem] text-muted mt-4 leading-relaxed">
                  Renewing after year one only affects new updates — the copy on
                  your PC keeps running offline whether you renew or not.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
