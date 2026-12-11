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
    a: "Only to activate and to renew your licence. Billing, printing and reports run fully offline, and all data is stored on your PC. The till renews itself whenever it is online and needs a connection at least once every 7 days; past that it turns read-only until it reconnects.",
  },
  {
    q: "What is the difference between my download key and my activation key?",
    a: "Two keys are shown on screen as soon as you sign up; save them. The download key is what you enter on this site's Download page to fetch your installer for the edition you bought. The activation key is different: you enter it once inside the app on first launch to license your copy. Keep both: the download key lets you re-download later, and the activation key lets you re-activate if you move to a new PC.",
  },
  {
    q: "How do updates work?",
    a: "Every update is included while your subscription is active. The app takes a backup of your data before it installs one.",
  },
  {
    q: "What happens if I stop paying?",
    a: "ViperCore turns read-only. You can still log in, see every report, run the Z-report, and back up or export your data. New bills pause until you renew, and nothing is ever deleted.",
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
    q: "Can waiters take orders on their phones?",
    a: "Yes, and it is included. Waiters open the ordering page on their own phone over your Wi-Fi and sign in with their PIN. Orders go straight to the kitchen ticket or kitchen screen. There is no app to install, and it keeps working when the internet is down.",
  },
  {
    q: "Does it work with Swiggy and Zomato?",
    a: "Your Swiggy and Zomato partner dashboards open inside ViperCore, so you do not need a second tablet. Orders from them do not flow into billing automatically yet: you enter them with Add order, which takes a few taps.",
  },
  {
    q: "What hardware do I need?",
    a: "A Windows PC and a 58mm or 80mm thermal printer. A barcode scanner, a second printer for the kitchen, and phones or a tablet for waiters and the kitchen screen are all optional.",
  },
  {
    q: "What happens if my computer crashes?",
    a: "You can restore from your local backup (USB or external drive). We also assist with license transfer to your new system.",
  },
  {
    q: "What if ViperCore shuts down?",
    a: "Your data lives on your own PC in an encrypted database, and you can back it up or export it at any time. It never depends on our servers to stay readable.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes. We offer a 7-day free trial and free installation, and every purchase carries a 30-day money-back guarantee.",
  },
  {
    q: "Which businesses and computers is it for?",
    a: "Restaurants, cafes, bakeries, cloud kitchens and food trucks, on Windows 10 and above. A retail edition, macOS and Linux are on the roadmap.",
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
