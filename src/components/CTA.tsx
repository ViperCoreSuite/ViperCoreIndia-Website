import Link from "next/link";
import { FadeIn } from "./FadeIn";

export function CTA() {
  return (
    <section id="contact" className="py-28">
      <div className="container-main">
        <FadeIn>
          <span className="rule-gold mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-8 items-end">
            <div className="lg:col-span-7">
              <h2 className="text-[clamp(2.2rem,5vw,3.4rem)] font-[900] leading-[1.05] tracking-[-0.04em] text-ink">
                Own your POS —
                <br />
                for good.
              </h2>
              <p className="text-lg text-muted mt-5 max-w-md leading-relaxed">
                AED 1,500 per edition, one-time. Download the installer, activate
                with your key, and you&apos;re taking orders in about five minutes.
              </p>
            </div>

            <div className="lg:col-span-5 lg:text-right">
              <div className="flex gap-3 flex-wrap lg:justify-end">
                <Link href="/download" className="btn btn-primary btn-lg">
                  Get ViperCore
                </Link>
                <a
                  href="mailto:support@viper-core.com?subject=ViperCore%20Demo%20Request%20%E2%80%94%20UAE"
                  className="btn btn-ghost btn-lg"
                >
                  Book a demo
                </a>
              </div>
              <p className="mt-5 text-[0.82rem] text-muted">
                Questions?{" "}
                <a
                  href="mailto:support@viper-core.com"
                  className="text-gold font-semibold hover:underline"
                >
                  support@viper-core.com
                </a>
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
