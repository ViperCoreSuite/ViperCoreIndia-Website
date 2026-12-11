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

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main">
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
