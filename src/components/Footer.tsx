import Link from "next/link";
import Image from "next/image";

const productLinks = [
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "/download", label: "Downloads" },
  { href: "#faq", label: "FAQ" },
];

const editionLinks = [
  { href: "/download", label: "Restaurant Edition" },
  { href: "/download", label: "Retail Edition" },
];

const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
];

export function Footer() {
  return (
    <footer className="border-t border-charcoal/[0.06] pt-12">
      <div className="container-main flex justify-between pb-12 max-md:flex-col max-md:gap-8">
        <div>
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
          <p className="text-[0.85rem] text-muted mt-2">
            Premium POS for UAE businesses.
          </p>
          <p className="text-[0.75rem] text-muted mt-1">
            Restaurant & Retail editions available.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-10 sm:gap-16">
          <div className="flex flex-col gap-2">
            <h4 className="text-[0.75rem] font-bold uppercase tracking-[0.1em] mb-2">
              Product
            </h4>
            {productLinks.map((link) =>
              link.href.startsWith("#") ? (
                <a
                  key={link.href + link.label}
                  href={link.href}
                  className="text-[0.85rem] text-muted hover:text-charcoal transition-colors"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.href + link.label}
                  href={link.href}
                  className="text-[0.85rem] text-muted hover:text-charcoal transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-[0.75rem] font-bold uppercase tracking-[0.1em] mb-2">
              Editions
            </h4>
            {editionLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[0.85rem] text-muted hover:text-charcoal transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-[0.75rem] font-bold uppercase tracking-[0.1em] mb-2">
              Legal
            </h4>
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[0.85rem] text-muted hover:text-charcoal transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-charcoal/[0.06] py-6">
        <div className="container-main">
          <p className="text-[0.78rem] text-muted">
            &copy; {new Date().getFullYear()} ViperCore. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
