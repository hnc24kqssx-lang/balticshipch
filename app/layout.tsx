import type { Metadata, Viewport } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import { CookieConsentDynamic } from "@/components/layout/CookieConsentDynamic";
import { LocaleProvider } from "@/components/providers/LocaleProvider";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin", "latin-ext"],
  variable: "--font-outfit",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Baltic Ship Chandler — zaopatrzenie statków i obsługa portowa | Szczecin · Bałtyk",
    template: "%s | Baltic Ship Chandler",
  },
  description:
    "Zaopatrzenie statków, bonded stores i obsługa portowa dla armatorów i załóg. Szczecin i porty Bałtyku. Kontakt B2B 24/7.",
  keywords: [
    "ship chandler",
    "zaopatrzenie statku",
    "Szczecin",
    "Bałtyk",
    "bonded stores",
    "port agency",
    "B2B",
  ],
  authors: [{ name: "Baltic Ship Chandler" }],
  openGraph: {
    type: "website",
    locale: "pl_PL",
    title: "Baltic Ship Chandler — zaopatrzenie statków i obsługa portowa",
    description:
      "Profesjonalne zaopatrzenie statków, szybki kontakt i realizacja 24/7. Szczecin · Bałtyk.",
    siteName: "Baltic Ship Chandler",
  },
  twitter: {
    card: "summary_large_image",
    title: "Baltic Ship Chandler — ship supply & port services",
    description: "B2B ship chandling across the Baltic. 24/7 operations desk.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#030712",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className={`${plusJakarta.variable} ${outfit.variable}`}>
      <body>
        <LocaleProvider>
          {children}
          <CookieConsentDynamic />
        </LocaleProvider>
      </body>
    </html>
  );
}
