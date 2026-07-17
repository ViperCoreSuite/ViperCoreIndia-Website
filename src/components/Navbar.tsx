"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Menu } from "lucide-react";
import { clsx } from "clsx";

/* One clean bar: Fraunces wordmark left, four anchors and the Download CTA
 * right, frost on scroll. The N12 status banner that sat above this bar was
 * removed at the user's request (2026-07-17); the price now leads the page
 * only where it is the argument, in the hero and the certificate. */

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
    const onScroll = () => setScrolled(window.scrollY > 8);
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

  // The sheet covers the page; while it's open the page behind it is inert,
  // so Tab can't wander into content the user can't see.
  useEffect(() => {
    const covered = document.querySelectorAll("main, footer");
    covered.forEach((el) =>
      menuOpen ? el.setAttribute("inert", "") : el.removeAttribute("inert")
    );
    return () => covered.forEach((el) => el.removeAttribute("inert"));
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-sticky">
      <div
        className={clsx(
          "border-b transition-colors duration-short ease-out",
          scrolled
            ? "border-rule bg-frost backdrop-blur-md backdrop-saturate-150"
            : "border-transparent bg-paper"
        )}
      >
        <nav className="shell flex h-[var(--bar-h)] items-center justify-between gap-lg">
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
            <span className="font-display text-md font-bold tracking-[-0.015em] text-ink">
              ViperCore
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-lg">
            <ul className="hidden items-center gap-lg md:flex">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-semibold text-muted transition-colors duration-micro ease-out hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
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
      </div>

      {/* Mobile sheet. Toggled with a display class, not the `hidden`
       * attribute: `[hidden]` is a UA rule, and any author `display` beats it. */}
      <div
        id="nav-sheet"
        className={clsx(
          "absolute inset-x-0 top-full h-[calc(100dvh-var(--bar-h))] flex-col overflow-y-auto border-t border-rule bg-paper px-md pb-2xl pt-lg md:hidden",
          menuOpen ? "flex" : "hidden"
        )}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="flex min-h-[48px] items-center whitespace-nowrap border-b border-rule-2 font-display text-md font-bold tracking-[-0.015em] text-ink"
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
