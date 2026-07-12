import Link from "next/link";
import { Kicker } from "./Kicker";

const stats = [
  {
    value: "AED 1,500",
    label: "One-time licence, per edition",
    highlight: true,
  },
  { value: "5%", label: "UAE VAT built in" },
  { value: "100%", label: "Works fully offline" },
];

export function Hero() {
  return (
    <section className="pt-40 pb-20">
      <div className="container-main">
        <div className="max-w-[42rem]">
          <Kicker>Built for UAE businesses</Kicker>

          <h1 className="text-[clamp(2.8rem,7vw,5rem)] font-[900] leading-[1.05] tracking-[-0.04em] text-ink">
            The POS system
            <br />
            you actually own.
          </h1>

          <span className="rule-gold mt-8 mb-8" />

          <p className="text-xl text-muted max-w-xl leading-relaxed">
            Offline-first billing for restaurants and retail across the UAE —
            built-in 5% VAT, thermal receipt printing, and a licence you buy
            once instead of rent every month.
          </p>

          <div className="flex gap-4 mt-10 flex-wrap">
            <Link href="/download" className="btn btn-primary btn-lg">
              Get ViperCore
            </Link>
            <a href="#features" className="btn btn-ghost btn-lg">
              See Features
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-baseline gap-x-12 gap-y-6 mt-16 pt-10 border-t border-charcoal/10">
          {stats.map((stat) => (
            <div key={stat.label}>
              <span
                className={`block text-[1.7rem] font-[800] tracking-[-0.03em] ${
                  stat.highlight ? "text-gold" : "text-ink"
                }`}
              >
                {stat.value}
              </span>
              <span className="block text-[0.78rem] text-muted mt-1 uppercase tracking-[0.08em] font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
