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
    q: "Do I need internet to use ViperCore?",
    a: "No. After one-time activation, the system runs fully offline. All data is stored locally on your PC, so you can process orders, print receipts, and pull reports with no connection at all.",
  },
  {
    q: "What is the difference between my download key and my activation key?",
    a: "You receive two keys by email after purchase. The download key is what you enter on this site's Download page to fetch your installer for the edition you bought. The activation key is different: you enter it once inside the app on first launch to license your copy. Keep both — the download key lets you re-download later, and the activation key lets you re-activate if you move to a new PC.",
  },
  {
    q: "How do updates work after I buy?",
    a: "A free update plan is included with your purchase: occasional updates and bug fixes at no extra cost. If you want more, Pro Maintenance is ₹2,000 a year and adds monthly updates, priority bug fixes, customer-requested features, priority email support, and early access to beta features. Either way, the app you own keeps working forever.",
  },
  {
    q: "Is it GST compliant for India?",
    a: "Yes. It prints your GSTIN on receipts, calculates GST with a CGST/SGST split, supports tax-inclusive or exclusive pricing, and produces the tax breakdown that GST-compliant invoices require.",
  },
  {
    q: "Can you migrate from my current POS?",
    a: "Yes. We handle migration of items, pricing, and GST settings for you. On-site installation is available, and setup is usually complete in under an hour.",
  },
  {
    q: "What hardware do I need?",
    a: "A Windows PC and a 58mm or 80mm thermal printer. A barcode scanner is optional, and useful mainly for the Retail edition.",
  },
  {
    q: "What happens if my computer crashes?",
    a: "You can restore from your local backup (USB or external drive). We also assist with license transfer to your new system.",
  },
  {
    q: "What if ViperCore shuts down?",
    a: "The software runs locally on your system and will continue to work. Your data remains fully accessible.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes. We offer a 7-day free trial and free installation, and every purchase carries a 30-day money-back guarantee.",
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
                href="mailto:alstondmendonca@gmail.com"
                className="link-cta"
              >
                alstondmendonca@gmail.com
              </a>{" "}
              or call{" "}
              <a href="tel:+919108816244" className="link-cta">
                +91 91088 16244
              </a>
              . Direct support, no call centers.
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
