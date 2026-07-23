"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { Plus } from "lucide-react";

/* Accordion, motion primitive 2 of 3. Animates grid-template-rows 0fr → 1fr,
 * not height: height can't animate to `auto`.
 *
 * Questions are set in the display face: on an editorial page the question IS
 * the heading. The `+` rotates to `×` on open. That is the whole interaction.
 * Now on paper (the ink band closes the page instead), so the icon is
 * accent-deep: small gold glyphs are invisible on cream (1.80:1). */

const faqs = [
  {
    q: "What happens after the first year?",
    a: "Your POS keeps working forever, offline, and it never locks out. To keep receiving new updates and features after year one, renew for ₹4,999/yr. It’s optional: if you skip it, the app you already have just keeps running as-is.",
  },
  {
    q: "Does it work without internet?",
    a: "Yes. ViperCore is fully offline. All data is stored locally on your PC, so you can process orders, print receipts, and pull reports with no connection at all.",
  },
  {
    q: "Is it GST compliant for India?",
    a: "Yes. It prints your GSTIN on receipts, calculates GST with a CGST/SGST split, supports tax-inclusive or exclusive pricing, and produces the tax breakdown that GST-compliant invoices require.",
  },
  {
    q: "Which printers are supported?",
    a: "Any USB thermal receipt printer that speaks EPSON-compatible commands. Most 58mm and 80mm printers work out of the box, with no cloud print service in between.",
  },
  {
    q: "Can I move over from another POS?",
    a: "Yes. Import your products or menu through the built-in inventory tools, and we’ll help with any historical data during onboarding.",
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
    <section id="faq" className="section">
      <div className="shell">
        <div className="grid gap-xl md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-3xl">
          <div>
            <h2 className="section__title">Questions, answered.</h2>
            <p className="mt-md text-sm text-muted">
              Still unsure about something? Email{" "}
              <a
                href="mailto:support@viper-core.com"
                className="link-cta"
              >
                support@viper-core.com
              </a>
              .
            </p>
          </div>

          <div className="border-t border-rule">
            {faqs.map((faq, i) => {
              const isOpen = open === i;
              return (
                <div key={faq.q} className="border-b border-rule">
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
                          "font-display text-md font-semibold tracking-[-0.015em] transition-colors duration-micro ease-out",
                          isOpen
                            ? "text-ink"
                            : "text-ink-2 group-hover:text-ink"
                        )}
                      >
                        {faq.q}
                      </span>
                      <Plus
                        size={18}
                        aria-hidden
                        className={clsx(
                          "mt-3xs shrink-0 text-accent-deep transition-transform duration-short ease-in-out",
                          isOpen && "rotate-45"
                        )}
                      />
                    </button>
                  </h3>
                  {/* aria-hidden when closed: the 0fr collapse is a visual
                   * clip, and without this a screen reader still walks the
                   * "closed" answer while the trigger claims it's collapsed */}
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${i}`}
                    aria-hidden={!isOpen}
                    className={clsx(
                      "grid transition-[grid-template-rows] duration-short ease-in-out",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[60ch] pb-lg text-sm text-muted">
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
