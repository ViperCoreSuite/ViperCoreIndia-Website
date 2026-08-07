import type { Metadata } from "next";
import { LegalDoc } from "@/components/LegalDoc";

/* Long Document · design-system: design.md · designed-as-app
 * Copy is unchanged from the previous build. Only the typography moved. */

export const metadata: Metadata = {
  title: "Terms of Service · ViperCore POS",
  description:
    "Terms of Service for ViperCore POS system. Read our usage terms and conditions.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalDoc title="Terms of Service" updated="25 July 2026">
      <section>
        <h2>1. Acceptance of Terms</h2>
        <p>
          By purchasing, downloading, or using ViperCore POS software
          (&ldquo;the Software&rdquo;), you agree to be bound by these Terms of
          Service. If you do not agree to these terms, do not use the Software.
        </p>
      </section>

      <section>
        <h2>2. License Grant</h2>
        <p>
          Upon successful purchase, you are granted a non-exclusive,
          non-transferable, perpetual license to use one edition (Restaurant or
          Retail) of ViperCore POS on your devices. Each edition requires a
          separate license purchase.
        </p>
        <p>This license includes:</p>
        <ul>
          <li>Full access to all features within the purchased edition</li>
          <li>
            A free update plan included with your purchase (occasional updates
            and bug fixes at no extra cost)
          </li>
          <li>
            Continued use of the Software indefinitely, whether or not the
            optional Pro Maintenance plan is subscribed
          </li>
          <li>
            Assisted license transfer to a new machine if your PC is replaced
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Pricing &amp; Payment</h2>
        <ul>
          <li>
            Lifetime access is priced at ₹10,000 per edition, one-time, with a
            free update plan included
          </li>
          <li>
            The optional Pro Maintenance plan (monthly updates, priority fixes
            and priority support) is ₹2,000 per year
          </li>
          <li>All prices are in Indian Rupees (INR)</li>
          <li>Payments are processed securely through our payment providers</li>
          <li>Prices are subject to change with notice for new purchases</li>
        </ul>
      </section>

      <section>
        <h2>4. Refund Policy</h2>
        <p>
          Every purchase carries a 30-day money-back guarantee. If ViperCore is
          not right for your business, or you experience technical issues that
          prevent the Software from functioning as described, contact us within
          30 days of purchase for a full refund.
        </p>
      </section>

      <section>
        <h2>5. Usage Restrictions</h2>
        <p>You agree not to:</p>
        <ul>
          <li>Copy, modify, or distribute the Software to third parties</li>
          <li>Reverse engineer, decompile, or disassemble the Software</li>
          <li>
            Share your activation key with others or use it on unauthorized
            devices
          </li>
          <li>Use the Software for any unlawful purpose</li>
          <li>Remove or alter any proprietary notices or labels</li>
        </ul>
      </section>

      <section>
        <h2>6. Data Ownership</h2>
        <p>
          You retain full ownership of all business data created using ViperCore
          POS. All data is stored locally on your computer. We do not access,
          collect, or store your operational business data (orders, menu items,
          inventory, financial records).
        </p>
      </section>

      <section>
        <h2>7. Software Updates</h2>
        <p>
          The free update plan included with your purchase provides occasional
          updates and bug fixes. The optional Pro Maintenance plan (₹2,000 per
          year) provides monthly updates, priority bug fixes, and priority
          support. If a Pro Maintenance subscription lapses, the Software
          continues to function fully and indefinitely. It will not lock,
          expire, or stop working. It simply returns to the free update plan.
        </p>
      </section>

      <section>
        <h2>8. Limitation of Liability</h2>
        <p>
          ViperCore is provided &ldquo;as is&rdquo; without warranties of any
          kind. We are not liable for any indirect, incidental, special, or
          consequential damages arising from the use of the Software. Our total
          liability shall not exceed the amount you paid for the Software.
        </p>
      </section>

      <section>
        <h2>9. Tax Compliance</h2>
        <p>
          ViperCore POS includes built-in GST calculation and receipt formatting
          aligned with India&rsquo;s Goods and Services Tax framework. However,
          you are solely responsible for ensuring your business complies with
          all applicable tax laws and regulations.
        </p>
      </section>

      <section>
        <h2>10. Termination</h2>
        <p>
          Your license is perpetual and does not expire. We reserve the right to
          suspend access to update services if these terms are violated. You may
          stop using the Software at any time.
        </p>
      </section>

      <section>
        <h2>11. Changes to Terms</h2>
        <p>
          We may update these Terms of Service from time to time. Significant
          changes will be communicated via email or in-app notification.
          Continued use of the Software after changes constitutes acceptance of
          the updated terms.
        </p>
      </section>

      <section>
        <h2>12. Governing Law &amp; Jurisdiction</h2>
        <p>
          These Terms of Service are governed by and construed in accordance with
          the laws of India. Any dispute arising out of or in connection with
          these terms shall be subject to the exclusive jurisdiction of the
          courts at Mangalore, Karnataka, India. Nothing in these terms limits any
          rights you may have as a consumer under the Consumer Protection Act,
          2019, or other applicable Indian law.
        </p>
      </section>

      <section>
        <h2>13. Contact Us</h2>
        <p>
          If you have questions about these Terms of Service, please contact us
          at{" "}
          <a href="mailto:alstondmendonca@gmail.com" className="link-cta">
            alstondmendonca@gmail.com
          </a>
          .
        </p>
      </section>
    </LegalDoc>
  );
}
