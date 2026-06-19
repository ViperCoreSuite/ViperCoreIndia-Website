import { Check } from "lucide-react";
import { FadeIn } from "./FadeIn";

const lifetimeFeatures = [
  "Full POS — billing, orders, receipts",
  "Restaurant or Retail edition (choose one)",
  "VAT-compliant receipts with TRN",
  "Thermal printer integration",
  "Reports, analytics & Excel export",
  "Multi-user with role management",
  "1 year premium updates & maintenance",
  "3 premium themes included",
  "Free onboarding assistance",
];

const freeTier = [
  "Core maintenance & bug fixes",
  "Security patches",
  "Occasional feature enhancements",
];

const premiumTier = [
  "All Free tier benefits",
  "Consistent feature updates",
  "User-requested features",
  "Priority support",
  "Early access to new modules",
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
            Pay once, use forever. Per edition. Premium updates for 1 year.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-[960px] mx-auto">
          {/* Lifetime */}
          <FadeIn>
            <div className="relative p-10 rounded-[16px] bg-charcoal text-cream border border-charcoal">
              <span className="absolute -top-3 left-8 py-1.5 px-4 bg-gold text-ink text-[0.7rem] font-bold uppercase tracking-[0.08em] rounded-full">
                Best Value
              </span>

              <h3 className="text-2xl font-[800] mb-6">Lifetime Access</h3>

              <div className="flex items-baseline gap-1.5 mb-2">
                <span className="text-xl font-bold text-gold">AED</span>
                <span className="text-[clamp(2.5rem,8vw,3.5rem)] font-[900] tracking-[-0.04em] leading-none">
                  1,500
                </span>
                <span className="text-[0.85rem] text-cream/40 ml-1">per edition</span>
              </div>

              <p className="text-[0.9rem] text-cream/50 mb-6">
                Choose Restaurant or Retail. Yours forever.
              </p>

              <ul className="flex flex-col gap-3 list-none">
                {lifetimeFeatures.map((f) => (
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

              <a href="/download" className="btn btn-primary btn-block !bg-cream !text-charcoal hover:!bg-cream-dark">
                Get Lifetime Access
              </a>
            </div>
          </FadeIn>

          {/* Post-Year Tiers */}
          <FadeIn delay={100}>
            <div className="p-10 rounded-[16px] border border-charcoal/[0.06] bg-cream-light">
              <h3 className="text-2xl font-[800] mb-1">After Year One</h3>
              <p className="text-[0.9rem] text-muted mb-6">
                Choose your update tier
              </p>

              {/* Free Tier */}
              <div className="mb-6">
                <div className="flex items-baseline justify-between mb-3">
                  <h4 className="text-base font-bold">Free Tier</h4>
                  <span className="text-2xl font-[800] tracking-[-0.03em]">
                    AED 0
                    <span className="text-[0.8rem] font-medium text-muted">/yr</span>
                  </span>
                </div>
                <ul className="flex flex-col gap-1.5 list-none">
                  {freeTier.map((f) => (
                    <li
                      key={f}
                      className="text-[0.85rem] text-muted pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.5em] before:w-[5px] before:h-[5px] before:bg-gold before:rounded-full"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="h-px bg-charcoal/[0.08] my-6" />

              {/* Premium Tier */}
              <div>
                <div className="flex items-baseline justify-between mb-3">
                  <h4 className="text-base font-bold">Premium Tier</h4>
                  <span className="text-2xl font-[800] tracking-[-0.03em]">
                    AED 200
                    <span className="text-[0.8rem] font-medium text-muted">/yr</span>
                  </span>
                </div>
                <ul className="flex flex-col gap-1.5 list-none">
                  {premiumTier.map((f) => (
                    <li
                      key={f}
                      className="text-[0.85rem] text-muted pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.5em] before:w-[5px] before:h-[5px] before:bg-gold before:rounded-full"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
