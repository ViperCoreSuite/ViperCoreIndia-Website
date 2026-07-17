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

/* Stat-Led. Same information architecture as before; the hero leads with the
 * one number the whole page argues for (the once-only price), the tour shows
 * the product as numbered plates, and the single ink band moved to the close
 * (CTA + footer). See design.md § Macrostructure family. */

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Trades />
        <Tour />
        <SpecSheet />
        <HowItWorks />
        <Pricing />
        <Comparison />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
