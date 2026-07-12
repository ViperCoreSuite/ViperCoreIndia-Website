import Link from "next/link";
import { Check } from "lucide-react";
import { FadeIn } from "./FadeIn";
import { Kicker } from "./Kicker";

const includedFeatures = [
  { text: "Full POS — billing, orders, receipts" },
  { text: "Restaurant or Retail edition (choose one)" },
  { text: "VAT-compliant tax invoices with TRN" },
  { text: "Thermal printer support (58/80mm)" },
  { text: "Reports, analytics & Excel export" },
  { text: "Multi-user with PIN or password login" },
  { text: "First year of updates included", strong: true },
  { text: "3 built-in themes" },
];

const specRows = [
  { label: "Edition", value: "Restaurant or Retail" },
  { label: "Licence", value: "AED 1,500 one-time" },
  { label: "Year 1 updates", value: "Included" },
  { label: "Year 2+ updates", value: "AED 200/yr, optional" },
  { label: "If you don't renew", value: "App keeps working, offline" },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-28">
      <div className="container-main">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-10 items-start">
          {/* Left: intro + spec box */}
          <div className="lg:col-span-5">
            <FadeIn>
              <Kicker>Pricing</Kicker>
              <h2 className="section-title">
                One price.
                <br />
                Full access.
              </h2>
              <p className="section-sub">
                Pay once and the licence is yours for good. It&apos;s priced
                per edition, and the first year of updates is included.
              </p>

              <div className="spec-box mt-8">
                {specRows.map((row) => (
                  <div key={row.label} className="spec-row">
                    <span className="text-muted uppercase tracking-[0.05em] text-[0.7rem]">
                      {row.label}
                    </span>
                    <span className="text-charcoal font-semibold text-right">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Right: pricing card */}
          <div className="lg:col-span-7">
            <FadeIn delay={80}>
              <div className="p-10 rounded-[16px] bg-charcoal text-cream border border-charcoal">
                <div className="flex items-baseline gap-1.5 mb-2">
                  <span className="text-xl font-bold text-gold">AED</span>
                  <span className="text-[clamp(2.5rem,6vw,3.5rem)] font-[900] tracking-[-0.04em] leading-none">
                    1,500
                  </span>
                  <span className="text-[0.85rem] text-cream/40 ml-1">
                    one-time, per edition
                  </span>
                </div>

                <p className="text-[0.9rem] text-cream/50 mb-8">
                  Installed on your own PC. Works offline, forever — with the
                  first year of feature updates included.
                </p>

                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3 list-none mb-8">
                  {includedFeatures.map((f) => (
                    <li
                      key={f.text}
                      className="flex items-center gap-2.5 text-[0.88rem] text-cream/75"
                    >
                      <Check size={16} className="text-gold shrink-0" strokeWidth={2.5} />
                      <span className={f.strong ? "text-cream font-semibold" : ""}>
                        {f.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/download"
                  className="btn btn-primary btn-block !bg-cream !text-charcoal hover:!bg-cream-dark mb-6"
                >
                  Get Lifetime Access
                </Link>

                <div className="pt-6 border-t border-cream/[0.08]">
                  <p className="text-[0.8rem] text-cream/45 leading-relaxed">
                    <strong className="text-cream/70">After year one:</strong>{" "}
                    renewing for AED 200/yr is optional and only affects
                    whether you keep receiving new updates — the app you
                    already installed keeps working offline either way.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
