import Link from "next/link";
import Image from "next/image";

/* Ft2 · inline single line. Wordmark, one link run, credit. Hairline rule
 * above, no columns. Replaces Ft3 (Product / Editions / Legal columns +
 * copyright tail), the AI-footer fingerprint. A five-page site does not have
 * a sitemap; it has a line.
 * Knobs: order=wordmark/links/credit · separator=vertical rule · density=spaced. */

const links = [
  { href: "/#tour", label: "Features" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/download", label: "Downloads" },
  { href: "/#faq", label: "FAQ" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="shell flex flex-col gap-lg py-xl md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-sm">
          <Image
            src="/ViperCoreLOGO.png"
            alt=""
            width={28}
            height={28}
            className="h-7 w-7 rounded-sm object-contain"
          />
          <span className="font-display text-base font-bold tracking-[-0.03em] text-ink">
            ViperCore
          </span>
          <span className="hidden h-4 w-px bg-rule md:block" aria-hidden />
          <span className="text-sm text-muted">
            Premium POS for UAE businesses. Restaurant &amp; Retail editions.
          </span>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center gap-x-md gap-y-xs">
            {links.map((link, i) => (
              <li key={link.href} className="flex items-center gap-x-md">
                {i > 0 && (
                  <span className="h-3 w-px bg-rule max-sm:hidden" aria-hidden />
                )}
                <Link
                  href={link.href}
                  className="whitespace-nowrap text-sm text-muted transition-colors duration-micro ease-out hover:text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="shell pb-xl">
        <p className="text-xs text-muted">
          &copy; {new Date().getFullYear()} ViperCore. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
