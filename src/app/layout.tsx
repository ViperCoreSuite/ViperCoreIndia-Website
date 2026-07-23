import type { Metadata, Viewport } from "next";
import { Fraunces, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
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
 * tables, GST figures, specs, versions, hashes). */
const display = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  variable: "--font-fraunces",
});

const body = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
  variable: "--font-plex-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://vipercore-india-site.pages.dev"
  ),
  title: "ViperCore POS · Restaurant & Retail POS for India",
  description:
    "ViperCore is a premium offline-first POS system with dedicated Restaurant and Retail editions. GST compliant, thermal printer ready, lifetime access for ₹29,999.",
  keywords: [
    "POS system India",
    "point of sale India",
    "restaurant POS",
    "retail POS",
    "GST compliant POS",
    "offline POS",
    "thermal printer POS",
  ],
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/ViperCoreLOGO.png",
    shortcut: "/ViperCoreLOGO.png",
    apple: "/ViperCoreLOGO.png",
  },
  openGraph: {
    title: "ViperCore POS · Restaurant & Retail POS for India",
    description:
      "Offline-first. GST ready. Two editions: Restaurant and Retail. One-time purchase. ₹29,999.",
    type: "website",
    locale: "en_IN",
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
      lang="en"
      dir="ltr"
      className={clsx(display.variable, body.variable, mono.variable)}
    >
      <body className="font-body">{children}</body>
    </html>
  );
}
