import Link from "next/link";
import { RotatingTrade } from "./RotatingTrade";
import { WizardEmbed } from "./WizardEmbed";

/* Manifesto hero, enriched: "POS for" and a rotating trade left, the app's real
 * onboarding wizard right, running live inside a hairline frame. Ported from
 * the app source (see WizardEmbed.tsx), not re-drawn: clicking through the
 * twelve steps IS the product proof, and the theme-picker step genuinely
 * re-themes the demo. Decision recorded in design.md § Imagery.
 *
 * Phones get the same live demo in its compact form (see WizardEmbed.tsx):
 * no app sidebar, a narrower canvas, and the caption and controls at full
 * size outside the scaled area, so nothing falls under the tap-target floor.
 *
 * Hero discipline (gogh merge, recorded in design.md): headline ≤ 2 lines,
 * lede ≤ 20 words, CTA in the first viewport, ≤ 4 text elements. The three
 * assertion lines are element four: real facts, not invented metrics. */

const assertions = [
  "₹499 a month, or ₹4,999 a year.",
  "Works even when the internet doesn't.",
  "Set up in about five minutes.",
];

export function Hero() {
  return (
    <section className="pb-3xl pt-[calc(var(--bar-h)+var(--space-2xl))]">
      <div className="shell">
        <div className="grid items-center gap-x-2xl gap-y-2xl lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <h1
              className="reveal text-balance font-display text-display-s font-bold tracking-[-0.015em]"
              style={{ "--i": 0 } as React.CSSProperties}
            >
              <span className="block text-ink">POS for</span>
              <span className="block text-accent-deep">
                <RotatingTrade />
              </span>
            </h1>

            <p
              className="reveal mt-lg max-w-[46ch] text-md text-muted"
              style={{ "--i": 1 } as React.CSSProperties}
            >
              Offline-first GST billing that runs on your own PC, not in
              someone else&rsquo;s cloud. From ₹499 a month.
            </p>

            <div
              className="reveal btn-row mt-xl"
              style={{ "--i": 2 } as React.CSSProperties}
            >
              <Link href="/buy" data-trial-cta className="btn btn--primary btn--lg">
                Start free trial
              </Link>
              <a href="#tour" className="btn btn--secondary btn--lg">
                See it work
              </a>
            </div>
          </div>

          <figure
            className="frame reveal"
            style={{ "--i": 3 } as React.CSSProperties}
          >
            <WizardEmbed />
          </figure>
        </div>

        {/* Manifesto body: one assertion per line, large enough to read
         * across the room. Same real facts the old stat strip carried. */}
        <ul
          className="reveal mt-2xl grid gap-x-xl border-t border-rule pt-lg sm:grid-cols-3"
          style={{ "--i": 4 } as React.CSSProperties}
        >
          {assertions.map((assertion) => (
            <li
              key={assertion}
              className="py-2xs font-display text-md font-semibold tracking-[-0.015em] text-ink-2 sm:text-lg"
            >
              {assertion}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
