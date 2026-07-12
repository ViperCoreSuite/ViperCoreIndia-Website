"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { Kicker } from "./Kicker";

const faqs = [
  {
    q: "What happens after the first year?",
    a: "Your POS keeps working — forever, offline, and it never locks out. To keep receiving new updates and features after year one, renew for AED 200/yr. It's optional: if you skip it, the app you already have just keeps running as-is.",
  },
  {
    q: "Does it work without internet?",
    a: "Yes. ViperCore is fully offline. All data is stored locally on your PC, so you can process orders, print receipts, and pull reports with no connection at all.",
  },
  {
    q: "Is it VAT compliant for the UAE?",
    a: "Yes. It prints your TRN on receipts, calculates 5% VAT, supports tax-inclusive or exclusive pricing, and produces the VAT breakdown that UAE Federal Tax Authority tax invoices require.",
  },
  {
    q: "Which printers are supported?",
    a: "Any USB thermal receipt printer that speaks EPSON-compatible commands. Most 58mm and 80mm printers work out of the box — no cloud print service in between.",
  },
  {
    q: "Can I move over from another POS?",
    a: "Yes. Import your products or menu through the built-in inventory tools, and we'll help with any historical data during onboarding.",
  },
  {
    q: "How many users can I add?",
    a: "As many as you need. Give each admin and cashier their own PIN, and sales are tracked per user in your reports.",
  },
  {
    q: "Which editions and OS?",
    a: "Two editions — Restaurant and Retail — on Windows 10 and above. macOS and Linux are on the roadmap.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-28 bg-charcoal text-cream">
      <div className="container-main">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-16 gap-y-10">
          <div className="lg:col-span-4">
            <Kicker invert>FAQ</Kicker>
            <h2 className="section-title text-cream">
              Questions,
              <br />
              answered.
            </h2>
            <p className="text-cream/45 mt-5 text-[0.95rem] leading-relaxed">
              Still unsure about something? Email{" "}
              <a href="mailto:support@viper-core.com" className="text-gold hover:underline">
                support@viper-core.com
              </a>
              .
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-cream/[0.12]">
            {faqs.map((faq, i) => {
              const isOpen = open === i;
              return (
                <div key={faq.q} className="border-b border-cream/[0.12]">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-start justify-between gap-6 py-5 bg-transparent border-none cursor-pointer text-left group"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${i}`}
                    id={`faq-question-${i}`}
                  >
                    <span
                      className={clsx(
                        "text-[1rem] font-semibold transition-colors",
                        isOpen ? "text-cream" : "text-cream/85 group-hover:text-cream"
                      )}
                    >
                      {faq.q}
                    </span>
                    <span
                      className={clsx(
                        "font-mono text-gold text-lg leading-none mt-0.5 shrink-0 transition-transform duration-300",
                        isOpen && "rotate-45"
                      )}
                      aria-hidden
                    >
                      +
                    </span>
                  </button>
                  <div
                    id={`faq-answer-${i}`}
                    role="region"
                    aria-labelledby={`faq-question-${i}`}
                    className={clsx(
                      "grid transition-all duration-300 ease-out",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pr-10 text-[0.9rem] text-cream/55 leading-[1.75] max-w-[54ch]">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
