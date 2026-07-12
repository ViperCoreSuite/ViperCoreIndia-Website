import { Check, X } from "lucide-react";
import { FadeIn } from "./FadeIn";
import { Kicker } from "./Kicker";

const rows = [
  { label: "Upfront Cost", viper: "AED 1,500 once", other: "AED 200–500/mo" },
  { label: "Annual Cost (Year 2+)", viper: "AED 0 – 200/yr", other: "AED 2,400 – 6,000/yr" },
  { label: "Works Offline", viper: true, other: false },
  { label: "Data Ownership", viper: "100% Local", other: "Their servers" },
  { label: "VAT Compliance", viper: true, other: true },
  { label: "Thermal Printer", viper: "Native USB", other: "Cloud-dependent" },
  { label: "Lock-in Risk", viper: "None", other: "High" },
];

function CellValue({ value }: { value: boolean | string }) {
  if (value === true) return <Check size={18} strokeWidth={2.5} />;
  if (value === false) return <X size={18} strokeWidth={2.5} />;
  return <span>{value}</span>;
}

export function Comparison() {
  return (
    <section className="py-28">
      <div className="container-main">
        <div className="max-w-xl mb-16">
          <Kicker>Why ViperCore</Kicker>
          <h2 className="section-title">Stop renting your POS.</h2>
          <p className="section-sub">
            Cloud POS platforms bill you every month for as long as you use
            them. ViperCore is a licence you buy once and run on your own
            machine.
          </p>
        </div>

        <FadeIn>
          <div className="max-w-[800px] mx-auto rounded-[16px] border border-charcoal/[0.06] overflow-hidden">
            {/* Header */}
            <div className="grid grid-cols-[1fr_1fr] sm:grid-cols-3 bg-charcoal text-cream">
              <div className="py-4 px-4 sm:px-6 hidden sm:block" />
              <div className="py-4 px-4 sm:px-6 font-bold bg-gold text-ink">ViperCore</div>
              <div className="py-4 px-4 sm:px-6">Typical Cloud POS</div>
            </div>

            {/* Rows */}
            {rows.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[1fr_1fr] sm:grid-cols-3 border-b border-charcoal/[0.06] last:border-b-0"
              >
                <div className="py-4 px-4 sm:px-6 font-semibold text-[0.88rem]">
                  {row.label}
                </div>
                <div className="py-4 px-4 sm:px-6 font-bold bg-gold/[0.06]">
                  <CellValue value={row.viper} />
                </div>
                <div className="py-4 px-6 text-[0.88rem]">
                  <CellValue value={row.other} />
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
