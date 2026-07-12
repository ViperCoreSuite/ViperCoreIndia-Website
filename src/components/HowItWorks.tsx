import { FadeIn } from "./FadeIn";
import { Kicker } from "./Kicker";

const steps = [
  {
    number: "01",
    title: "Purchase",
    description:
      "Pay AED 1,500 once. You receive an activation key via email within minutes.",
  },
  {
    number: "02",
    title: "Install",
    description:
      "Download ViperCore on any Windows PC. Run the installer. No server required.",
  },
  {
    number: "03",
    title: "Activate",
    description:
      "Enter your activation key and set a master PIN. Your business details are configured during setup.",
  },
  {
    number: "04",
    title: "Configure",
    description:
      "Add your menu items, set prices with 5% VAT, connect your printer. You're live.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28 bg-charcoal text-cream">
      <div className="container-main">
        <div className="text-center mb-16">
          <Kicker invert className="justify-center">How It Works</Kicker>
          <h2 className="section-title text-cream">
            Up and running in minutes.
          </h2>
        </div>

        <div className="flex items-start max-md:flex-col max-md:items-stretch">
          {steps.map((step, i) => (
            <div key={step.number} className="contents">
              <FadeIn delay={i * 120} className="flex-1 text-center px-6 max-md:px-0 max-md:py-4">
                <div className="text-[3rem] font-[900] text-gold leading-none tracking-[-0.04em] mb-4">
                  {step.number}
                </div>
                <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-[0.88rem] text-cream/50 leading-[1.6]">
                  {step.description}
                </p>
              </FadeIn>
              {i < steps.length - 1 && (
                <div className="w-[60px] h-px bg-cream/[0.12] mt-8 shrink-0 max-md:w-px max-md:h-10 max-md:mx-auto max-md:mt-0 max-md:my-0" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
