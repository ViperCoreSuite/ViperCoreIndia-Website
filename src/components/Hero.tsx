import { Zap, Clock, WifiOff } from "lucide-react";

const stats = [
  { value: "100%", label: "Offline Capable", icon: WifiOff },
  { value: "0", label: "Recurring Fees", icon: Zap },
  { value: "5 min", label: "Setup Time", icon: Clock },
];

export function Hero() {
  return (
    <section className="pt-40 pb-20 text-center">
      <div className="container-main">
        <span className="section-tag">Built for UAE Businesses</span>

        <h1 className="text-[clamp(2.8rem,7vw,5rem)] font-[900] leading-[1.05] tracking-[-0.04em] mt-4">
          The POS system
          <br />
          <span className="bg-gradient-to-br from-gold to-gold-light bg-clip-text text-transparent">
            your business deserves.
          </span>
        </h1>

        <p className="text-xl text-muted mt-6 max-w-xl mx-auto leading-relaxed">
          Offline-first. VAT ready. Thermal printer native.
          <br />
          One-time purchase. No subscriptions. No surprises.
        </p>

        <div className="flex gap-4 justify-center mt-10 flex-wrap">
          <a href="/download" className="btn btn-primary btn-lg">
            Get ViperCore
          </a>
          <a href="#features" className="btn btn-ghost btn-lg">
            See Features
          </a>
        </div>

        <div className="flex items-center justify-center gap-10 mt-16 pt-12 border-t border-charcoal/10 max-md:flex-col max-md:gap-6">
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex items-center gap-6 max-md:gap-4">
              {i > 0 && (
                <div className="w-px h-10 bg-charcoal/15 max-md:w-10 max-md:h-px" />
              )}
              <div className="text-center">
                <span className="block text-[1.8rem] font-[800] tracking-[-0.03em]">
                  {stat.value}
                </span>
                <span className="block text-[0.78rem] text-muted mt-1 uppercase tracking-[0.08em] font-medium">
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
