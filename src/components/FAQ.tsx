"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { clsx } from "clsx";
import { FadeIn } from "./FadeIn";
import { Kicker } from "./Kicker";

const faqs = [
  {
    q: "What happens after the first year?",
    a: "Your POS keeps working — forever, offline, and it never locks out. To keep receiving new updates and features after year one, renew for AED 200/yr. It's optional: if you skip it, the app you already have just keeps running as-is.",
  },
  {
    q: "Does it work without internet?",
    a: "Yes. ViperCore is fully offline. All data is stored locally on your PC. You can process orders, print receipts, and generate reports with zero internet connection.",
  },
  {
    q: "Is it VAT compliant for UAE?",
    a: "Yes. ViperCore supports TRN display on receipts, 5% VAT calculation, tax-inclusive or exclusive pricing, and proper VAT breakdowns aligned with UAE Federal Tax Authority standards.",
  },
  {
    q: "Which printers are supported?",
    a: "Any USB thermal receipt printer that uses EPSON-compatible commands. Most 58mm and 80mm thermal printers work out of the box. No cloud print services required.",
  },
  {
    q: "Can I migrate from another POS?",
    a: "Yes. You can import your menu items via the built-in inventory tools. Historical data from other systems can be discussed during onboarding.",
  },
  {
    q: "How many users can I add?",
    a: "Unlimited. Create admin and employee accounts with individual PINs. Track sales per cashier in your reports.",
  },
  {
    q: "What OS is supported?",
    a: "Windows 10 and above. We're working on macOS and Linux support for future releases.",
  },
  {
    q: "How do I get started?",
    a: "Purchase lifetime access, receive your activation key via email, download the installer, and follow the 5-minute setup wizard. We also offer free onboarding assistance.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-28 bg-charcoal text-cream">
      <div className="container-main">
        <div className="text-center mb-16">
          <Kicker invert className="justify-center">FAQ</Kicker>
          <h2 className="section-title text-cream">Questions? Answered.</h2>
        </div>

        <div className="max-w-[720px] mx-auto flex flex-col gap-2">
          {faqs.map((faq, i) => (
            <FadeIn key={faq.q} delay={i * 60}>
              <div
                className={clsx(
                  "rounded-[10px] border transition-all duration-300",
                  openIndex === i
                    ? "border-cream/20"
                    : "border-cream/[0.08]"
                )}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between py-5 px-6 bg-transparent border-none cursor-pointer text-left"
                  aria-expanded={openIndex === i}
                  aria-controls={`faq-answer-${i}`}
                  id={`faq-question-${i}`}
                >
                  <span className="text-[0.95rem] font-semibold text-cream">
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={20}
                    className={clsx(
                      "text-gold shrink-0 ml-4 transition-transform duration-300",
                      openIndex === i && "rotate-180"
                    )}
                  />
                </button>
                <div
                  id={`faq-answer-${i}`}
                  role="region"
                  aria-labelledby={`faq-question-${i}`}
                  className={clsx(
                    "overflow-hidden transition-all duration-300",
                    openIndex === i ? "max-h-[400px]" : "max-h-0"
                  )}
                >
                  <p className="px-6 pb-5 text-[0.88rem] text-cream/50 leading-[1.7]">
                    {faq.a}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
