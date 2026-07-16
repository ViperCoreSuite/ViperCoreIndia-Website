"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { Plus } from "lucide-react";

/* Accordion, motion primitive 2 of 3. Animates grid-template-rows 0fr → 1fr,
 * not height: height can't animate to `auto`, which is why the old build had to
 * pick between a hard-coded max-height and a jump.
 *
 * The `+` rotates to `×` on open. That is the whole interaction. */

const faqs = [
  {
    q: "What happens after the first year?",
    a: "Your POS keeps working forever, offline, and it never locks out. To keep receiving new updates and features after year one, renew for AED 200/yr. It's optional: if you skip it, the app you already have just keeps running as-is.",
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
    a: "Any USB thermal receipt printer that speaks EPSON-compatible commands. Most 58mm and 80mm printers work out of the box, with no cloud print service in between.",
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
    a: "Two editions, Restaurant and Retail, on Windows 10 and above. macOS and Linux are on the roadmap.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section section--ink">
      <div className="shell">
        <div className="grid gap-xl md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-3xl">
          <div>
            <h2 className="section__title">Questions, answered.</h2>
            <p className="mt-md text-sm text-ink-muted">
              Still unsure about something? Email{" "}
              <a
                href="mailto:support@viper-core.com"
                className="link-cta link-cta--on-ink"
              >
                support@viper-core.com
              </a>
              .
            </p>
          </div>

          <div className="border-t border-rule-dark">
            {faqs.map((faq, i) => {
              const isOpen = open === i;
              return (
                <div key={faq.q} className="border-b border-rule-dark">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex w-full items-start justify-between gap-lg py-md text-start"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-trigger-${i}`}
                    >
                      <span
                        className={clsx(
                          "font-body text-base font-semibold transition-colors duration-micro ease-out",
                          isOpen
                            ? "text-paper"
                            : "text-ink-body group-hover:text-paper"
                        )}
                      >
                        {faq.q}
                      </span>
                      <Plus
                        size={18}
                        aria-hidden
                        className={clsx(
                          "mt-3xs shrink-0 text-accent transition-transform duration-short ease-in-out",
                          isOpen && "rotate-45"
                        )}
                      />
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${i}`}
                    className={clsx(
                      "grid transition-[grid-template-rows] duration-short ease-in-out",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[60ch] pb-lg text-sm text-ink-muted">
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
