import Link from "next/link";
import { Frame } from "./Frame";

/* H8 · mockup split. Headline, lede and CTAs left; product capture right.
 * Knobs: frame=minimal-hairline · tilt=0deg · count=1.
 *
 * Tilt is 0 on purpose. A 3deg tilt says "marketing asset"; this page's whole
 * argument is that the software is a tool you work on. Show it square.
 *
 * The old hero's eyebrow ("Built for UAE businesses") is gone. It was gold on
 * cream at 1.80:1, and its claim is carried by the lede's "across the UAE".
 * See design.md § Section heads. */

const stats = [
  { value: "AED 1,500", label: "One-time licence, per edition", accent: true },
  { value: "5%", label: "UAE VAT built in" },
  { value: "100%", label: "Works fully offline" },
];

export function Hero() {
  return (
    <section className="pb-4xl pt-[calc(4.5rem+var(--space-3xl))]">
      <div className="shell">
        <div className="grid items-center gap-2xl md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-xl lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <h1
              className="reveal text-display text-balance text-ink"
              style={{ "--i": 0 } as React.CSSProperties}
            >
              The POS system you actually own.
            </h1>

            <p
              className="reveal mt-lg max-w-[46ch] text-md text-muted"
              style={{ "--i": 1 } as React.CSSProperties}
            >
              Offline-first billing for restaurants and retail across the UAE.
              Built-in 5% VAT, thermal receipt printing, and a licence you buy
              once instead of rent every month.
            </p>

            <div
              className="reveal mt-xl flex flex-wrap gap-sm"
              style={{ "--i": 2 } as React.CSSProperties}
            >
              <Link href="/download" className="btn btn--primary btn--lg">
                Get ViperCore
              </Link>
              <a href="#tour" className="btn btn--secondary btn--lg">
                See it work
              </a>
            </div>
          </div>

          <Frame
            className="reveal"
            pending="hero-billing.png · 1600×1000"
            caption="ViperCore Restaurant, taking a dine-in order."
            priority
          />
        </div>

        {/* T4 · numbered stat strip, 3-up. Figures are mono and tabular,
         * because these are numbers a buyer reads to make a decision. */}
        <dl
          className="reveal mt-3xl grid gap-lg border-t border-rule pt-xl sm:grid-cols-3"
          style={{ "--i": 3 } as React.CSSProperties}
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span
                  className={`block font-mono text-xl font-medium tabular-nums tracking-[-0.02em] ${
                    stat.accent ? "text-accent-deep" : "text-ink"
                  }`}
                >
                  {stat.value}
                </span>
                <span
                  aria-hidden
                  className="mt-2xs block text-sm text-muted"
                >
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
