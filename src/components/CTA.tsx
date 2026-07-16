import Link from "next/link";

/* The closing strip. One button, because the repetition down the page is the
 * call to action, and a second button here just splits the decision the reader
 * has already been walked to. "Book a demo" survives as a typographic link,
 * which is what a secondary action should look like. */

export function CTA() {
  return (
    <section id="contact" className="section--tight py-3xl">
      <div className="shell">
        <div className="flex flex-col gap-xl border-t-2 border-accent pt-xl md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-xl text-ink">Own your POS, for good.</h2>
            <p className="mt-sm max-w-[46ch] text-muted">
              AED 1,500 per edition, one-time. Download the installer, activate
              with your key, and you&rsquo;re taking orders in about five
              minutes.
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-md md:items-end">
            <Link href="/download" className="btn btn--primary btn--lg">
              Get ViperCore
            </Link>
            <p className="text-sm text-muted">
              Or{" "}
              <a
                href="mailto:support@viper-core.com?subject=ViperCore%20Demo%20Request%20%E2%80%94%20UAE"
                className="link-cta"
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
