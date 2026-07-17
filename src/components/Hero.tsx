"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

/* H4 · stat-led hero. The one number that IS the product argument: the price,
 * paid once. Knobs: number=tabular-display · qualifier=stacked-below ·
 * secondary=strip-of-3.
 *
 * The figure never stands alone: the worded headline completes it inside the
 * same h1 (H4 rule; a bare number as hero text fails gate 46). The figure is
 * user-supplied fact, not an invented metric: it is the published price, and
 * it also appears in the licence certificate and the terms.
 *
 * Hero discipline (gogh merge, recorded in design.md): headline ≤ 2 lines,
 * lede ≤ 20 words, CTA in the first viewport, ≤ 4 text elements. */

const TARGET = 1500;
const TICK_MS = 900;

const stats = [
  { value: "5%", label: "UAE VAT built in" },
  { value: "100%", label: "Works fully offline" },
  { value: "2", label: "Editions: Restaurant and Retail" },
];

export function Hero() {
  // Server-renders the final figure (the reveal's opacity ramp hides the
  // restart); the tick is part of the single orchestrated entrance.
  const [shown, setShown] = useState(TARGET);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / TICK_MS);
      const eased = 1 - Math.pow(1 - t, 3); // ease-out on the value
      setShown(Math.round(TARGET * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="pb-3xl pt-[calc(var(--bar-h)+var(--space-2xl))]">
      <div className="shell">
        <h1 className="reveal" style={{ "--i": 0 } as React.CSSProperties}>
          <span className="figure">
            <span className="figure__unit">AED</span>
            <span aria-hidden>{shown.toLocaleString("en-US")}</span>
            <span className="sr-only">1,500.</span>
          </span>
          <span className="mt-md block max-w-[18ch] text-balance font-display text-display-s font-bold tracking-[-0.015em] text-ink">
            The POS system you actually own.
          </span>
        </h1>

        <p
          className="reveal mt-lg max-w-[46ch] text-md text-muted"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          Offline-first billing for UAE restaurants and retail: thermal
          receipts out of the box, a licence bought once, not rented.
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

        {/* T4 · supporting stat strip, 3-up. Real figures only; the price
         * already leads the page, so it doesn't repeat here. */}
        <dl
          className="reveal mt-2xl grid gap-lg border-t border-rule pt-xl sm:grid-cols-3"
          style={{ "--i": 3 } as React.CSSProperties}
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-mono text-xl font-medium tabular-nums tracking-[-0.02em] text-ink">
                  {stat.value}
                </span>
                <span aria-hidden className="mt-2xs block text-sm text-muted">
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
