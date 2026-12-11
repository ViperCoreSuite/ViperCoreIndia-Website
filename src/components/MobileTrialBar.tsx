"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/* Phones only. The page is about twenty screens long there, so once the hero
 * buttons have scrolled away the price and the trial button stay within reach
 * at the bottom edge. It steps aside wherever the page already shows a trial
 * button (the hero, the pricing card, the closing band) and in the footer. */

export function MobileTrialBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const targets = document.querySelectorAll("[data-trial-cta], footer");
    if (!targets.length) return;
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setShow(visible.size === 0);
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <div
      aria-hidden={!show}
      className={
        "fixed inset-x-0 bottom-0 z-sticky border-t border-rule bg-paper px-md pt-sm transition-[opacity,transform] duration-short ease-out md:hidden " +
        (show ? "opacity-100" : "pointer-events-none translate-y-full opacity-0")
      }
      style={{ paddingBottom: "calc(var(--space-sm) + env(safe-area-inset-bottom))" }}
    >
      <div className="flex items-center justify-between gap-md">
        <p className="text-sm text-muted">
          <span className="font-display text-md font-bold text-ink">₹499</span> a month
          <span className="block">7-day free trial</span>
        </p>
        <Link href="/buy" tabIndex={show ? 0 : -1} className="btn btn--primary">
          Start free trial
        </Link>
      </div>
    </div>
  );
}
