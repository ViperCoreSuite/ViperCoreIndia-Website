import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { clsx } from "clsx";
import "./globals.css";
/* The hero's live wizard embed (WizardEmbed.tsx). CSS imported here rather
 * than in the client component: CSS imports inside a client component broke
 * `next build` static export (the /404 Html prerender error). Geist is the
 * app's own typeface, scoped inside .wizemb; see design.md § Imagery. */
import "@fontsource/geist-sans/400.css";
import "@fontsource/geist-sans/500.css";
import "@fontsource/geist-sans/600.css";
import "@fontsource/geist-sans/700.css";
import "@fontsource/geist-mono/400.css";
import "@fontsource/geist-mono/500.css";
import "../components/wizard-embed.css";

/* Three families, the ceiling. See design.md § Typography.
 * Fraunces carries display (headings, the price figure, the wordmark); body
 * carries prose; mono carries exactly one role: machine-read values (prices in
 * tables, GST figures, specs, versions, hashes).
 * Self-hosted variable woff2 (latin subset, vendored from Google Fonts, OFL)
 * so `next build` never needs the network — Google Fonts being unreachable
 * must not be able to fail a deploy. */
const display = localFont({
  src: "../fonts/fraunces-latin-var.woff2",
  weight: "600 700",
  display: "swap",
  variable: "--font-fraunces",
});

const body = localFont({
  src: "../fonts/ibm-plex-sans-latin-var.woff2",
  weight: "400 600",
  display: "swap",
  variable: "--font-plex-sans",
});

const mono = localFont({
  src: "../fonts/jetbrains-mono-latin-var.woff2",
  weight: "400 500",
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://vipercore-india-site.pages.dev"
  ),
  // The tab title carries the words people search for; the brand line
  // ("Works even when the internet doesn't") stays on the share card below.
  title: "ViperCore POS · Restaurant billing software that works offline",
  description:
    "Offline restaurant and cafe billing software for India. GST billing with CGST/SGST, kitchen display, waiter ordering and thermal printing, on your own PC from ₹499 a month.",
  keywords: [
    "POS system India",
    "point of sale India",
    "restaurant POS",
    "cafe POS",
    "cafe POS Mangalore",
    "GST compliant POS",
    "offline POS",
    "thermal printer POS",
  ],
  robots: {
    index: true,
    follow: true,
  },
  // Self-referencing canonical for the home page. The interior routes
  // (/download, /privacy, /terms) each override this with their own canonical.
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/ViperCoreLOGO.png",
    shortcut: "/ViperCoreLOGO.png",
    apple: "/ViperCoreLOGO.png",
  },
  openGraph: {
    title: "ViperCore POS · Works even when the internet doesn't",
    description:
      "Offline-first. GST ready. Built for restaurants and cafes. From ₹499 a month.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/share.png",
        width: 1200,
        height: 630,
        alt: "ViperCore POS: billing that works even when the internet doesn't. From ₹499 a month.",
      },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#EEE5DA",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-IN"
      dir="ltr"
      className={clsx(display.variable, body.variable, mono.variable)}
    >
      <body className="font-body">{children}</body>
    </html>
  );
}
