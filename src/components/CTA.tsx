import Link from "next/link";

/* The closing strip, on the site's one ink band, where brand gold is finally
 * legible as more than a fill (7.73:1). One button: the repetition down the
 * page is the call to action, and a second button here just splits the
 * decision. "Book a demo" survives as a typographic link. */

export function CTA() {
  return (
    <section id="contact" className="section--ink py-4xl">
      <div className="shell">
        <div className="flex flex-col gap-xl md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="max-w-[16ch] text-balance text-display-s">
              Your POS, on your terms.
            </h2>
            <p className="mt-md max-w-[46ch] text-ink-muted">
              ₹499 a month or ₹4,999 a year per outlet. Download the
              installer, activate with your key, and you&rsquo;re taking
              orders in about five minutes. Or we come to you and set
              everything up.
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-md md:items-end">
            <Link href="/buy" data-trial-cta className="btn btn--on-ink btn--xl">
              Start free trial
            </Link>
            <p className="text-sm text-ink-muted">
              <a
                href="tel:+919108816244"
                className="link-cta link-cta--on-ink"
              >
                Call +91 91088 16244
              </a>{" "}
              or{" "}
              <a
                href="mailto:alstondmendonca@gmail.com?subject=ViperCore%20Demo%20Request%20(India)"
                className="link-cta link-cta--on-ink"
              >
                book a demo
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
