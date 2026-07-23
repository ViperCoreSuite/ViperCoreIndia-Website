import Link from "next/link";
import Image from "next/image";

/* Ft1 · mast-headed footer, continuing the ink close. The wordmark anchors a
 * single band: mark + name set large in the display face, tagline beside,
 * one inline link run, colophon line below. Replaces Ft2 from the previous
 * build. A five-page site does not have a sitemap; it has a line.
 * Knobs: wordmark=display-xl · tagline=roman body · links=inline. */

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
    <footer className="on-ink border-t border-rule-dark bg-ink-paper text-ink-body">
      <div className="shell flex flex-col gap-xl py-2xl md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-sm">
            <Image
              src="/ViperCoreLOGO.png"
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 rounded-sm object-contain"
            />
            <span className="font-display text-xl font-bold tracking-[-0.015em] text-paper">
              ViperCore
            </span>
          </div>
          <p className="mt-sm max-w-[40ch] text-sm text-ink-muted">
            Offline POS software built for Indian businesses. Runs on your
            machine, not in the cloud.
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center gap-x-md gap-y-xs">
            {links.map((link, i) => (
              <li key={link.href} className="flex items-center gap-x-md">
                {i > 0 && (
                  <span aria-hidden className="text-sm text-ink-muted max-sm:hidden">
                    ·
                  </span>
                )}
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center whitespace-nowrap text-sm text-ink-body transition-colors duration-micro ease-out hover:text-paper"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="shell flex flex-col gap-xs border-t border-rule-dark-2 py-lg sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink-muted">
          &copy; {new Date().getFullYear()} ViperCore. All rights reserved.
        </p>
        <p className="text-xs text-ink-muted">
          <a
            href="mailto:alstondmendonca@gmail.com"
            className="transition-colors duration-micro ease-out hover:text-paper"
          >
            alstondmendonca@gmail.com
          </a>{" "}
          ·{" "}
          <a
            href="tel:+919108816244"
            className="transition-colors duration-micro ease-out hover:text-paper"
          >
            +91 91088 16244
          </a>
        </p>
      </div>
    </footer>
  );
}
