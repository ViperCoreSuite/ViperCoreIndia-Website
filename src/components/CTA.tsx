import { FadeIn } from "./FadeIn";

export function CTA() {
  return (
    <section id="contact" className="py-28">
      <div className="container-main">
        <FadeIn>
          <div className="text-center py-16 px-8 bg-cream-light rounded-[16px] border border-charcoal/[0.06]">
            <h2 className="text-[clamp(1.8rem,4vw,2.5rem)] font-[900] tracking-[-0.03em]">
              Ready to own your POS?
            </h2>
            <p className="text-lg text-muted mt-4 leading-relaxed">
              AED 1,500 per edition. One-time. Lifetime access.
            </p>
            <div className="flex gap-4 justify-center mt-8 flex-wrap">
              <a
                href="/download"
                className="btn btn-primary btn-lg"
              >
                Get ViperCore
              </a>
              <a
                href="mailto:alstondmendonca@gmail.com?subject=ViperCore%20Demo%20Request%20%E2%80%94%20UAE"
                className="btn btn-ghost btn-lg"
              >
                Request a Demo
              </a>
            </div>
            <p className="mt-6 text-[0.82rem] text-muted">
              Questions? Email us at{" "}
              <a
                href="mailto:alstondmendonca@gmail.com"
                className="text-gold font-semibold"
              >
                alstondmendonca@gmail.com
              </a>
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
