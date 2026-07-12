import { Check } from "lucide-react";
import { FadeIn } from "./FadeIn";

const includedFeatures = [
  "Full POS — billing, orders, receipts",
  "Restaurant or Retail edition (choose one)",
  "VAT-compliant receipts with TRN",
  "Thermal printer integration",
  "Reports, analytics & Excel export",
  "Multi-user with role management",
  "1 year of updates & maintenance included",
  "3 premium themes included",
  "Free onboarding assistance",
];

export function Pricing() {
  return (
    <section id="pricing" className="py-28">
      <div className="container-main">
        <div className="text-center mb-16">
          <span className="section-tag">Pricing</span>
          <h2 className="section-title">
            One price. Full access.
            <br />
            No hidden fees.
          </h2>
          <p className="section-sub">
            Pay once, own it forever. Per edition — first year of updates included.
          </p>
        </div>

        <FadeIn>
          <div className="relative p-10 rounded-[16px] bg-charcoal text-cream border border-charcoal max-w-[520px] mx-auto">
            <span className="absolute -top-3 left-8 py-1.5 px-4 bg-gold text-ink text-[0.7rem] font-bold uppercase tracking-[0.08em] rounded-full">
              Lifetime Access
            </span>

            <h3 className="text-2xl font-[800] mb-6">ViperCore POS</h3>

            <div className="flex items-baseline gap-1.5 mb-2">
              <span className="text-xl font-bold text-gold">AED</span>
              <span className="text-[clamp(2.5rem,8vw,3.5rem)] font-[900] tracking-[-0.04em] leading-none">
                1,500
              </span>
              <span className="text-[0.85rem] text-cream/40 ml-1">one-time, per edition</span>
            </div>

            <p className="text-[0.9rem] text-cream/50 mb-6">
              Choose Restaurant or Retail. Installed on your PC — works offline, forever.
            </p>

            <ul className="flex flex-col gap-3 list-none mb-6">
              {includedFeatures.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-[0.88rem] text-cream/75">
                  <Check size={18} className="text-gold shrink-0" strokeWidth={2.5} />
                  <span
                    dangerouslySetInnerHTML={{
                      __html: f.includes("1 year")
                        ? `<strong>${f}</strong>`
                        : f,
                    }}
                  />
                </li>
              ))}
            </ul>

            <a href="/download" className="btn btn-primary btn-block !bg-cream !text-charcoal hover:!bg-cream-dark mb-6">
              Get Lifetime Access
            </a>

            <div className="pt-6 border-t border-cream/[0.08]">
              <p className="text-[0.8rem] text-cream/45 leading-relaxed">
                <strong className="text-cream/70">After year one:</strong> renew for AED
                200/yr to keep receiving updates &amp; new features. Optional — your POS keeps
                working offline, forever, even if you don&apos;t renew.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
