import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Trades } from "@/components/Trades";
import { Tour } from "@/components/Tour";
import { SpecSheet } from "@/components/SpecSheet";
import { HowItWorks } from "@/components/HowItWorks";
import { Pricing } from "@/components/Pricing";
import { Comparison } from "@/components/Comparison";
import { FAQ } from "@/components/FAQ";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { MobileTrialBar } from "@/components/MobileTrialBar";

/* Manifesto (poster). The page opens with the belief (a paired declaration),
 * puts the argument second (own vs rent), then proves it: plates, steps, spec,
 * the licence certificate carrying the price, FAQ, and the single ink band at
 * the close. Same sections as the Stat-Led build; the order now argues.
 * See design.md § Macrostructure family, amended 2026-07-18. */

/* Structured data for search engines: who makes it, what it is, what it
 * costs. Keep the prices in step with Pricing.tsx. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vipercore.in/#org",
      name: "ViperCore",
      url: "https://vipercore.in",
      logo: "https://vipercore.in/ViperCoreLOGO.png",
      email: "support@vipercore.in",
    },
    {
      "@type": "SoftwareApplication",
      name: "ViperCore POS",
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Restaurant point of sale",
      operatingSystem: "Windows 10, Windows 11",
      url: "https://vipercore.in",
      image: "https://vipercore.in/share.png",
      description:
        "Offline restaurant and cafe billing software for India, with GST billing, kitchen display, waiter ordering, stock and reports.",
      publisher: { "@id": "https://vipercore.in/#org" },
      offers: [
        { "@type": "Offer", name: "Monthly", price: "499", priceCurrency: "INR" },
        { "@type": "Offer", name: "Yearly", price: "4999", priceCurrency: "INR" },
        { "@type": "Offer", name: "7 days", price: "5", priceCurrency: "INR" },
      ],
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Hero />
        <Trades />
        <Comparison />
        <Tour />
        <HowItWorks />
        <SpecSheet />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <MobileTrialBar />
    </>
  );
}
