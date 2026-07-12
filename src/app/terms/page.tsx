import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service — ViperCore POS",
  description: "Terms of Service for ViperCore POS system. Read our usage terms and conditions.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-3xl mx-auto px-6 pt-20 pb-24">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[13px] text-muted hover:text-charcoal transition-colors mb-12"
        >
          &larr; Back to ViperCore
        </Link>

        <h1 className="text-3xl font-[900] tracking-[-0.03em] text-charcoal mb-2">
          Terms of Service
        </h1>
        <p className="text-sm text-muted mb-10">
          Last updated: June 18, 2026
        </p>

        <div className="prose prose-charcoal max-w-none space-y-8 text-[15px] leading-relaxed text-charcoal/80">
          <section>
            <h2 className="text-xl font-bold text-charcoal mb-3">1. Acceptance of Terms</h2>
            <p>
              By purchasing, downloading, or using ViperCore POS software (&quot;the Software&quot;), you
              agree to be bound by these Terms of Service. If you do not agree to these terms, do not
              use the Software.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-charcoal mb-3">2. License Grant</h2>
            <p>
              Upon successful purchase, you are granted a non-exclusive, non-transferable, perpetual
              license to use one edition (Restaurant or Retail) of ViperCore POS on your devices.
              Each edition requires a separate license purchase.
            </p>
            <p className="mt-3">
              This license includes:
            </p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>Full access to all features within the purchased edition</li>
              <li>One year of updates and maintenance included from the date of purchase</li>
              <li>Continued use of the Software indefinitely, whether or not the annual update plan is renewed after the first year</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-charcoal mb-3">3. Pricing &amp; Payment</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Lifetime access is priced at AED 1,500 per edition, which includes the first year of updates and maintenance</li>
              <li>Renewing the annual update plan (optional, after year one) is AED 200 per year</li>
              <li>All prices are in United Arab Emirates Dirhams (AED)</li>
              <li>Payments are processed securely through our payment providers</li>
              <li>Prices are subject to change with notice for new purchases</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-charcoal mb-3">4. Refund Policy</h2>
            <p>
              Due to the digital nature of the Software, all sales are final once the activation key
              has been delivered. If you experience technical issues that prevent the Software from
              functioning as described, contact us within 14 days of purchase for resolution or a
              full refund.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-charcoal mb-3">5. Usage Restrictions</h2>
            <p>You agree not to:</p>
            <ul className="list-disc pl-5 space-y-2 mt-2">
              <li>Copy, modify, or distribute the Software to third parties</li>
              <li>Reverse engineer, decompile, or disassemble the Software</li>
              <li>Share your activation key with others or use it on unauthorized devices</li>
              <li>Use the Software for any unlawful purpose</li>
              <li>Remove or alter any proprietary notices or labels</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-charcoal mb-3">6. Data Ownership</h2>
            <p>
              You retain full ownership of all business data created using ViperCore POS. All data
              is stored locally on your computer. We do not access, collect, or store your
              operational business data (orders, menu items, inventory, financial records).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-charcoal mb-3">7. Software Updates</h2>
            <p>
              During your active update plan (the first year is included with your purchase), you
              receive access to feature updates, improvements, and priority support. If your update
              plan lapses, the Software continues to function fully and indefinitely — it will not
              lock, expire, or stop working — but it will no longer receive new updates until the
              annual plan is renewed.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-charcoal mb-3">8. Limitation of Liability</h2>
            <p>
              ViperCore is provided &quot;as is&quot; without warranties of any kind. We are not liable for
              any indirect, incidental, special, or consequential damages arising from the use of the
              Software. Our total liability shall not exceed the amount you paid for the Software.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-charcoal mb-3">9. Tax Compliance</h2>
            <p>
              ViperCore POS includes built-in VAT calculation and receipt formatting aligned with
              UAE Federal Tax Authority standards. However, you are solely responsible for ensuring
              your business complies with all applicable tax laws and regulations.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-charcoal mb-3">10. Termination</h2>
            <p>
              Your license is perpetual and does not expire. We reserve the right to suspend access
              to update services if these terms are violated. You may stop using the Software at any
              time.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-charcoal mb-3">11. Changes to Terms</h2>
            <p>
              We may update these Terms of Service from time to time. Significant changes will be
              communicated via email or in-app notification. Continued use of the Software after
              changes constitutes acceptance of the updated terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-charcoal mb-3">12. Contact Us</h2>
            <p>
              If you have questions about these Terms of Service, please contact us at{" "}
              <a href="mailto:support@viper-core.com" className="text-gold font-semibold hover:underline">
                support@viper-core.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
