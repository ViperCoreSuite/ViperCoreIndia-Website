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

/* Workbench. Same information architecture as before, one merge:
 * Features + BentoGrid → SpecSheet. See design.md § Macrostructure family.
 *
 * Marquee → Trades (same content, no conveyor belt).
 * Features → Tour (same content, real captures instead of hand-drawn fakes). */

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
