import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { clsx } from "clsx";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://viper-core.com"
  ),
  title: "ViperCore POS — Restaurant & Retail POS for UAE",
  description:
    "ViperCore is a premium offline-first POS system with dedicated Restaurant and Retail editions. VAT compliant, thermal printer ready, lifetime access for AED 1,500.",
  keywords: [
    "POS system UAE",
    "point of sale Dubai",
    "restaurant POS",
    "retail POS",
    "VAT compliant POS",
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
    title: "ViperCore POS — Restaurant & Retail POS for UAE",
    description:
      "Offline-first. VAT ready. Two editions — Restaurant & Retail. One-time purchase. AED 1,500.",
    type: "website",
    locale: "en_AE",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr">
      <body className={clsx(inter.variable, "font-sans")}>{children}</body>
    </html>
  );
}
