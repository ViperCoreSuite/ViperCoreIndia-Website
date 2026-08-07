import type { Metadata } from "next";
import { LegalDoc } from "@/components/LegalDoc";

/* Long Document · design-system: design.md · designed-as-app
 * Copy is unchanged from the previous build. Only the typography moved. */

export const metadata: Metadata = {
  title: "Privacy Policy · ViperCore POS",
  description:
    "Privacy Policy for ViperCore POS system. Learn how we handle your data.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalDoc title="Privacy Policy" updated="18 June 2026">
      <section>
        <h2>1. Introduction</h2>
        <p>
          ViperCore (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;)
          is committed to protecting your privacy. This Privacy Policy explains
          how we collect, use, and safeguard information when you purchase,
          download, or use our POS software and related services.
        </p>
      </section>

      <section>
        <h2>2. Information We Collect</h2>
        <p>
          <strong>Account Information:</strong>
        </p>
        <ul>
          <li>
            Business name, location, and contact details provided during setup
          </li>
          <li>Owner/admin name, email address, and phone number</li>
          <li>Goods and Services Tax Identification Number (GSTIN) for GST compliance</li>
        </ul>
        <p>
          <strong>Payment Information:</strong>
        </p>
        <ul>
          <li>
            Purchase transactions are processed through secure third-party
            payment providers
          </li>
          <li>
            We do not store credit card numbers or payment credentials on our
            servers
          </li>
        </ul>
        <p>
          <strong>Usage Data:</strong>
        </p>
        <ul>
          <li>
            App version, platform, and device fingerprint for license management
          </li>
          <li>Update check logs for version control purposes</li>
        </ul>
      </section>

      <section>
        <h2>3. How We Use Your Information</h2>
        <ul>
          <li>To process your purchase and deliver your download and activation keys</li>
          <li>To manage your license subscription and update entitlements</li>
          <li>To provide customer support when requested</li>
          <li>To send important product updates and security notifications</li>
          <li>To comply with legal obligations</li>
        </ul>
      </section>

      <section>
        <h2>4. Data Storage &amp; Security</h2>
        <p>
          ViperCore POS is an offline-first application. Your business data
          (orders, menu items, inventory, receipts) is stored locally on your
          own computer using an encrypted SQLite database. We do not have access
          to your operational business data.
        </p>
        <p>
          Account and license data is stored securely on Cloudflare
          infrastructure with industry-standard encryption at rest and in
          transit.
        </p>
      </section>

      <section>
        <h2>5. Data Sharing</h2>
        <p>
          We do not sell, trade, or rent your personal information to third
          parties. We may share limited information only:
        </p>
        <ul>
          <li>With payment processors to complete your purchase</li>
          <li>When required by law or to protect our legal rights</li>
          <li>
            With service providers who assist in operating our services (under
            strict confidentiality)
          </li>
        </ul>
      </section>

      <section>
        <h2>6. Your Rights</h2>
        <p>You have the right to:</p>
        <ul>
          <li>Access the personal information we hold about you</li>
          <li>Request correction of inaccurate information</li>
          <li>Request deletion of your account data</li>
          <li>Withdraw consent for marketing communications</li>
        </ul>
      </section>

      <section>
        <h2>7. Cookies &amp; Tracking</h2>
        <p>
          Our website uses minimal cookies necessary for basic functionality. We
          do not use third-party tracking or analytics cookies. The website does
          not serve advertisements.
        </p>
      </section>

      <section>
        <h2>8. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. Changes will be
          posted on this page with an updated revision date. Continued use of
          our services after changes constitutes acceptance of the updated
          policy.
        </p>
      </section>

      <section>
        <h2>9. Contact Us</h2>
        <p>
          If you have questions about this Privacy Policy, please contact us at{" "}
          <a href="mailto:alstondmendonca@gmail.com" className="link-cta">
            alstondmendonca@gmail.com
          </a>
          .
        </p>
      </section>
    </LegalDoc>
  );
}
