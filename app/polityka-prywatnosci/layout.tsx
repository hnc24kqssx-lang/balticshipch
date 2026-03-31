import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

const path = "/polityka-prywatnosci";

export const metadata: Metadata = {
  title: "Polityka prywatności",
  description:
    "Zasady przetwarzania danych osobowych i plików cookies (RODO/GDPR) — Baltic Ship Chandler.",
  alternates: {
    canonical: path,
  },
  openGraph: {
    title: "Polityka prywatności — Baltic Ship Chandler",
    description:
      "Zasady przetwarzania danych osobowych i plików cookies — Baltic Ship Chandler.",
    url: path,
    type: "website",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary",
    title: "Polityka prywatności — Baltic Ship Chandler",
    description:
      "Zasady przetwarzania danych osobowych i plików cookies — Baltic Ship Chandler.",
  },
  robots: { index: true, follow: true },
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
