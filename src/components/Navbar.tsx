"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { X } from "lucide-react";
import { clsx } from "clsx";

const links = [
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <nav
        className={clsx(
          "fixed top-0 left-0 right-0 z-50 py-4 transition-colors duration-300",
          scrolled && "bg-cream border-b border-charcoal/[0.06]"
        )}
      >
        <div className="container-main flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/ViperCoreLOGO.png"
              alt="ViperCore"
              width={36}
              height={36}
              className="h-9 w-9 rounded-lg object-contain"
            />
            <span className="font-[800] text-lg tracking-[-0.02em]">
              ViperCore
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[0.85rem] font-medium text-muted hover:text-charcoal transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link href="/download" className="btn btn-primary btn-sm hidden md:flex">
              Download
            </Link>
            <button
              className="md:hidden flex flex-col gap-[5px] bg-transparent border-none cursor-pointer p-3 min-w-[44px] min-h-[44px] items-center justify-center"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <X size={22} className="text-charcoal" />
              ) : (
                <>
                  <span className="block w-[22px] h-[2px] bg-charcoal rounded-sm" />
                  <span className="block w-[22px] h-[2px] bg-charcoal rounded-sm" />
                  <span className="block w-[22px] h-[2px] bg-charcoal rounded-sm" />
                </>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={clsx(
          "fixed inset-0 z-40 bg-cream flex flex-col items-center justify-center gap-6 text-xl font-semibold transition-opacity duration-300 md:hidden",
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="text-charcoal"
          >
            {link.label}
          </a>
        ))}
        <Link
          href="/download"
          onClick={() => setMenuOpen(false)}
          className="btn btn-primary mt-4"
        >
          Download
        </Link>
      </div>
    </>
  );
}
