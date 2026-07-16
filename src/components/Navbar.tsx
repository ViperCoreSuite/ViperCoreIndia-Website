"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Menu } from "lucide-react";
import { clsx } from "clsx";

/* N1b · canonical SaaS three-section bar. Wordmark left, centred link cluster,
 * filled CTA right, frosts on scroll. Replaces N1a (wordmark + right-grouped
 * links + button), the most-recognised AI nav fingerprint.
 * Knobs: centre links=4 · dropdowns=none · scroll=frost-on-scroll. */

const links = [
  { href: "/#tour", label: "Features" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#how-it-works", label: "Setup" },
  { href: "/#faq", label: "FAQ" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Escape closes the sheet. A menu you can't dismiss by keyboard is a trap.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-sticky border-b transition-colors duration-short ease-out",
        scrolled
          ? "border-rule bg-frost backdrop-blur-md backdrop-saturate-150"
          : "border-transparent bg-transparent"
      )}
    >
      <nav className="shell flex h-[4.5rem] items-center justify-between gap-lg">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-sm"
          aria-label="ViperCore home"
        >
          <Image
            src="/ViperCoreLOGO.png"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 rounded-sm object-contain"
            priority
          />
          <span className="font-display text-md font-bold tracking-[-0.03em] text-ink">
            ViperCore
          </span>
        </Link>

        {/* Centre cluster: the balance point N1a doesn't have */}
        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-xl md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="whitespace-nowrap text-sm font-semibold text-muted transition-colors duration-micro ease-out hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-sm">
          <Link
            href="/download"
            className="btn btn--primary hidden md:inline-flex"
          >
            Download
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-content-center rounded-input text-ink md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="nav-sheet"
          >
            {menuOpen ? (
              <X size={22} aria-hidden />
            ) : (
              <Menu size={22} aria-hidden />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile sheet. The row collapses, the labels never wrap.
       * Toggled with a display class, not the `hidden` attribute: `[hidden]`
       * is a UA rule, and any author `display` (our `flex`) beats it, which
       * left the sheet permanently open on every phone. */}
      <div
        id="nav-sheet"
        className={clsx(
          "fixed inset-x-0 bottom-0 top-[4.5rem] z-dropdown flex-col overflow-y-auto border-t border-rule bg-paper px-md pb-2xl pt-lg md:hidden",
          menuOpen ? "flex" : "hidden"
        )}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="flex min-h-[48px] items-center whitespace-nowrap border-b border-rule-2 font-display text-md font-bold tracking-[-0.03em] text-ink"
          >
            {link.label}
          </a>
        ))}
        <Link
          href="/download"
          onClick={() => setMenuOpen(false)}
          className="btn btn--primary btn--lg btn--block mt-lg"
        >
          Download ViperCore
        </Link>
      </div>
    </header>
  );
}
