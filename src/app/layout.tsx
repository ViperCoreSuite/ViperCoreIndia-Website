import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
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
      <body>{children}</body>
    </html>
  );
}
