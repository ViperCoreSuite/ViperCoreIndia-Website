import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — ViperCore POS",
  description: "Privacy Policy for ViperCore POS system. Learn how we handle your data.",
};

export default function PrivacyPage() {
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
          Privacy Policy
        </h1>
        <p className="text-sm text-muted mb-10">
          Last updated: June 18, 2026
        </p>

        <div className="prose prose-charcoal max-w-none space-y-8 text-[15px] leading-relaxed text-charcoal/80">
          <section>
            <h2 className="text-xl font-bold text-charcoal mb-3">1. Introduction</h2>
            <p>
              ViperCore (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy.
              This Privacy Policy explains how we collect, use, and safeguard information when you
              purchase, download, or use our POS software and related services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-charcoal mb-3">2. Information We Collect</h2>
            <p className="font-semibold">Account Information:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>Business name, location, and contact details provided during setup</li>
              <li>Owner/admin name, email address, and phone number</li>
              <li>Tax Registration Number (TRN) for VAT compliance</li>
            </ul>
            <p className="font-semibold mt-4">Payment Information:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>Purchase transactions are processed through secure third-party payment providers</li>
              <li>We do not store credit card numbers or payment credentials on our servers</li>
            </ul>
            <p className="font-semibold mt-4">Usage Data:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>App version, platform, and device fingerprint for license management</li>
              <li>Update check logs for version control purposes</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-charcoal mb-3">3. How We Use Your Information</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>To process your purchase and deliver your activation key</li>
              <li>To manage your license subscription and update entitlements</li>
              <li>To provide customer support when requested</li>
              <li>To send important product updates and security notifications</li>
              <li>To comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-charcoal mb-3">4. Data Storage & Security</h2>
            <p>
              ViperCore POS is an offline-first application. Your business data (orders, menu items,
              inventory, receipts) is stored locally on your own computer using an encrypted SQLite
              database. We do not have access to your operational business data.
            </p>
            <p className="mt-3">
              Account and license data is stored securely on Cloudflare infrastructure with
              industry-standard encryption at rest and in transit.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-charcoal mb-3">5. Data Sharing</h2>
            <p>
              We do not sell, trade, or rent your personal information to third parties. We may share
              limited information only:
            </p>
            <ul className="list-disc pl-5 space-y-2 mt-2">
              <li>With payment processors to complete your purchase</li>
              <li>When required by law or to protect our legal rights</li>
              <li>With service providers who assist in operating our services (under strict confidentiality)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-charcoal mb-3">6. Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc pl-5 space-y-2 mt-2">
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your account data</li>
              <li>Withdraw consent for marketing communications</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-charcoal mb-3">7. Cookies & Tracking</h2>
            <p>
              Our website uses minimal cookies necessary for basic functionality. We do not use
              third-party tracking or analytics cookies. The website does not serve advertisements.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-charcoal mb-3">8. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Changes will be posted on this page
              with an updated revision date. Continued use of our services after changes constitutes
              acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-charcoal mb-3">9. Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, please contact us at{" "}
              <a href="mailto:alstondmendonca@gmail.com" className="text-gold font-semibold hover:underline">
                alstondmendonca@gmail.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
