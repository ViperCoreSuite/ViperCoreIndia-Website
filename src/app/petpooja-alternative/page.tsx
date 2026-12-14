import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

/* Comparison page: ViperCore POS against Petpooja.
 *
 * Why it exists: people in India search for Petpooja by name, and for
 * "Petpooja alternative" and "Petpooja pricing". This page is the honest
 * answer to that search, so it can rank for it.
 *
 * Rules for editing it. Every statement about Petpooja must come from
 * Petpooja's own published pages and carry the date it was read (PRICES_READ).
 * No "better than", no claims about their uptime, support or customers. Where
 * they are ahead, the page says so. If their pricing page changes, update the
 * figures and the date together, or remove the row.
 *
 * Rendered copy ships no dash characters (design.md § Typography). */

const PRICES_READ = "13 December 2026";
const SOURCE = "petpooja.com/pricing";

export const metadata: Metadata = {
  title: "Petpooja alternative that works offline · ViperCore POS",
  description:
    "Comparing ViperCore POS with Petpooja for Indian restaurants and cafes: price, offline billing, kitchen display, waiter ordering and where your data lives. ViperCore is ₹4,999 a year.",
  alternates: { canonical: "/petpooja-alternative" },
  keywords: [
    "Petpooja alternative",
    "Petpooja pricing",
    "Petpooja vs ViperCore",
    "offline restaurant POS India",
    "restaurant billing software India",
    "cafe billing software",
  ],
  openGraph: {
    title: "A Petpooja alternative that works offline · ViperCore POS",
    description:
      "Price, offline billing, kitchen display and waiter ordering, side by side. ViperCore POS is ₹4,999 a year.",
    type: "article",
    locale: "en_IN",
    url: "/petpooja-alternative",
    images: [
      {
        url: "/share.png",
        width: 1200,
        height: 630,
        alt: "ViperCore POS: billing that works even when the internet doesn't. From ₹499 a month.",
      },
    ],
  },
};

const rows = [
  {
    label: "Starting price",
    viper: "₹4,999 a year, or ₹499 a month",
    other: "Base Plan listed at ₹12,000 before tax",
  },
  {
    label: "Number of plans",
    viper: "One. Everything is in it",
    other: "Base Plan, Operations Manager and Marketing Manager",
  },
  {
    label: "Waiter ordering on phones",
    viper: "Included",
    other: "Captain App, listed in Operations Manager from ₹20,000 before tax",
  },
  {
    label: "Kitchen display",
    viper: "Included",
    other: "Listed in Operations Manager from ₹20,000 before tax",
  },
  {
    label: "Loyalty points",
    viper: "Included",
    other: "CRM and Loyalty, listed in Marketing Manager from ₹10,000 before tax",
  },
  {
    label: "Where billing runs",
    viper: "On your own Windows PC",
    other: "Cloud Billing, listed in the Base Plan",
  },
  {
    label: "Billing with no internet",
    viper: "Yes. It is how the app works",
    other: "Ask Petpooja how their offline mode behaves",
  },
  {
    label: "Swiggy and Zomato",
    viper: "Partner dashboards open inside the app. Orders are entered by hand",
    other: "Food aggregator integrations, listed in the Base Plan",
  },
  {
    label: "Try before you commit",
    viper: "₹5 for 7 days, paid once",
    other: "Ask Petpooja for a demo",
  },
];

const faqs = [
  {
    q: "Is ViperCore POS cheaper than Petpooja?",
    a: `ViperCore POS costs ₹4,999 a year or ₹499 a month per outlet, with every feature included. Petpooja's own pricing page listed its Base Plan at ₹12,000 before tax when we read it on ${PRICES_READ}, with waiter ordering and the kitchen display in a separate Operations Manager plan from ₹20,000 before tax. Their page did not state the billing period, so confirm it with them before comparing totals.`,
  },
  {
    q: "Does ViperCore POS work without internet?",
    a: "Yes. ViperCore POS is installed on your own Windows PC. Billing, GST invoices, kitchen tickets, printing and reports all run with no internet. The till goes online only to activate and to renew its licence, at least once every 7 days.",
  },
  {
    q: "Can I move my menu from Petpooja to ViperCore POS?",
    a: "If you can get your menu into a spreadsheet, ViperCore POS can import it. The import reads item names, categories, prices, veg or non-veg and tax rates, creates the categories for you, and flags any row that needs fixing before it goes in.",
  },
  {
    q: "What does Petpooja do that ViperCore POS does not?",
    a: "Petpooja lists direct food aggregator integrations, so Swiggy and Zomato orders can reach billing automatically. In ViperCore POS the partner dashboards open inside the app and you enter those orders by hand. Petpooja also lists add-ons such as a self-service kiosk and table reservations that ViperCore POS does not have.",
  },
  {
    q: "Is ViperCore connected to Petpooja?",
    a: "No. ViperCore POS is an independent product. Petpooja is a trademark of its owner and is named here only so the two can be compared.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function PetpoojaAlternativePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <section className="pb-2xl pt-[calc(var(--bar-h)+var(--space-2xl))]">
          <div className="shell">
            <h1 className="max-w-[20ch] text-balance font-display text-display-s font-bold tracking-[-0.015em] text-ink">
              A Petpooja alternative that works offline.
            </h1>
            <p className="mt-lg max-w-[58ch] text-md text-muted">
              Petpooja is the restaurant POS most people in India have heard
              of. ViperCore POS is a newer one that runs on your own PC, keeps
              billing when the internet is down, and costs ₹4,999 a year with
              every feature included. This page puts the two side by side.
            </p>
            <div className="btn-row mt-xl">
              <Link href="/buy?plan=week" className="btn btn--primary btn--lg">
                Try ViperCore for ₹5
              </Link>
              <Link href="/#tour" className="btn btn--secondary btn--lg">
                See it work
              </Link>
            </div>
          </div>
        </section>

        <section className="section--tight border-y border-rule bg-paper-2 py-3xl">
          <div className="shell">
            <h2 className="section__title">ViperCore POS and Petpooja, side by side.</h2>
            <p className="section__lede">
              The Petpooja column is taken from their own pricing page, as
              listed on {PRICES_READ}. Their prices are shown before tax, and
              that page does not state the billing period.
            </p>

            <div className="mt-xl max-w-[60rem]">
              <table className="spec max-sm:block">
                <caption className="sr-only">
                  ViperCore POS compared with Petpooja
                </caption>
                <thead className="max-sm:hidden">
                  <tr>
                    <th scope="col" className="w-[26%]" />
                    <th
                      scope="col"
                      className="w-[34%] border-b-2 border-accent-deep pb-xs pe-lg text-start text-sm font-semibold text-ink"
                    >
                      ViperCore POS
                    </th>
                    <th
                      scope="col"
                      className="pb-xs text-start text-sm font-semibold text-muted"
                    >
                      Petpooja
                    </th>
                  </tr>
                </thead>
                <tbody className="max-sm:block">
                  {rows.map((row) => (
                    <tr
                      key={row.label}
                      className="border-t border-rule align-top max-sm:block max-sm:py-md"
                    >
                      <th
                        scope="row"
                        className="py-md pe-lg text-start text-sm font-normal text-muted max-sm:block max-sm:py-0"
                      >
                        {row.label}
                      </th>
                      <td className="py-md pe-lg text-sm font-medium text-ink max-sm:block max-sm:py-0 max-sm:pt-2xs">
                        <span className="text-xs font-normal text-muted sm:hidden">
                          ViperCore ·{" "}
                        </span>
                        {row.viper}
                      </td>
                      <td className="py-md text-sm text-muted max-sm:block max-sm:py-0 max-sm:pt-2xs">
                        <span className="text-xs sm:hidden">Petpooja · </span>
                        {row.other}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-lg max-w-[70ch] text-xs text-muted">
              Source for the Petpooja column: {SOURCE}, read on {PRICES_READ}.
              Plans and prices change, so check their site for current
              figures. ViperCore POS is an independent product and is not
              affiliated with Petpooja. Petpooja is a trademark of its owner.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="shell grid gap-x-3xl gap-y-2xl md:grid-cols-2">
            <div>
              <h2 className="text-lg text-ink">Where ViperCore POS is the better fit</h2>
              <ul className="mt-md border-t border-rule">
                {[
                  "Your internet drops during service and billing cannot stop.",
                  "You want one price with the kitchen display, waiter ordering, stock and loyalty already in it.",
                  "You want your bills and customer list on your own PC, readable even if you stop paying.",
                  "You run one outlet and do not want an onboarding call to get started.",
                ].map((item) => (
                  <li key={item} className="border-b border-rule-2 py-sm text-ink-2">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-lg text-ink">Where Petpooja is ahead</h2>
              <ul className="mt-md border-t border-rule">
                {[
                  "Swiggy and Zomato orders arriving in billing automatically.",
                  "A long list of add-ons, such as a self-service kiosk and table reservations.",
                  "Unlimited users and terminals, listed in the Base Plan.",
                  "A large, established company with a wide partner network.",
                ].map((item) => (
                  <li key={item} className="border-b border-rule-2 py-sm text-ink-2">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-md max-w-[52ch] text-sm text-muted">
                If automatic Swiggy and Zomato orders are the heart of your
                business, Petpooja is the safer choice today.
              </p>
            </div>
          </div>
        </section>

        <section className="section--tight border-t border-rule py-3xl">
          <div className="shell-narrow">
            <h2 className="section__title">Questions people ask.</h2>
            <dl className="mt-xl border-t border-rule">
              {faqs.map((f) => (
                <div key={f.q} className="border-b border-rule py-lg">
                  <dt className="font-display text-md font-semibold text-ink">{f.q}</dt>
                  <dd className="mt-sm text-muted">{f.a}</dd>
                </div>
              ))}
            </dl>

            <div className="btn-row mt-2xl">
              <Link href="/buy?plan=week" className="btn btn--primary btn--lg">
                Try ViperCore for ₹5
              </Link>
              <Link href="/#pricing" className="btn btn--secondary btn--lg">
                See pricing
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
