import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

/**
 * Kanoniczny origin produkcji (bez końcowego `/`).
 * W dev domyślnie localhost — na Vercel ustaw `NEXT_PUBLIC_SITE_URL`.
 */
export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "") ||
    "http://localhost:3000";
  return raw.replace(/\/$/, "");
}

export function absoluteUrl(path: string): string {
  const base = getSiteUrl();
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Metadane Open Graph / Twitter współdzielone przez layout i podstrony. */
export const defaultOgLocale = "en_US";
export const alternateOgLocales = ["pl_PL"] as const;

export function buildRootMetadata(): Metadata {
  const siteUrl = getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default:
        "Baltic Ship Chandler — ship supply & port services | Szczecin · Baltic",
      template: "%s | Baltic Ship Chandler",
    },
    description:
      "Professional ship chandling, bonded stores and port agency for shipowners and crews. Szczecin and Baltic ports. B2B contact 24/7.",
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.legalName, url: siteUrl }],
    creator: siteConfig.legalName,
    publisher: siteConfig.legalName,
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    keywords: [
      "ship chandler",
      "ship supply",
      "bonded stores",
      "port agency",
      "Szczecin",
      "Baltic Sea",
      "vessel provisioning",
      "B2B",
      "zaopatrzenie statku",
      "Bałtyk",
    ],
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      locale: defaultOgLocale,
      alternateLocale: [...alternateOgLocales],
      url: siteUrl,
      siteName: siteConfig.name,
      title: "Baltic Ship Chandler — ship supply & port services",
      description:
        "Professional ship chandling and port support for international shipowners. Szczecin · Baltic · 24/7.",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — ${siteConfig.tagline.en}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Baltic Ship Chandler — ship supply & port services",
      description:
        "B2B ship chandling across the Baltic. 24/7 operations desk.",
      images: ["/twitter-image"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: buildVerification(),
  };
}

function buildVerification(): Metadata["verification"] {
  const google = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
  const bing = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim();
  const yandex = process.env.NEXT_PUBLIC_YANDEX_VERIFICATION?.trim();
  if (!google && !bing && !yandex) return undefined;
  return {
    ...(google ? { google } : {}),
    ...(yandex ? { yandex } : {}),
    ...(bing ? { other: { "msvalidate.01": bing } } : {}),
  };
}
