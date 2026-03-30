"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/components/providers/LocaleProvider";
import { COOKIES_POLICY_HREF, PRIVACY_POLICY_PATH } from "@/lib/cookies";
import { getFooterCopy, siteConfig } from "@/lib/content";

export function Footer() {
  const { locale } = useLocale();
  const copy = getFooterCopy(locale);

  return (
    <footer className="border-t border-white/10 bg-marine-950/80 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-3">
          <span className="relative h-9 w-9 overflow-hidden rounded-lg border border-white/10">
            <Image src="/company-photos/logo.png" alt="" fill sizes="36px" className="object-contain p-1" />
          </span>
          <div>
            <p className="font-display text-sm font-semibold text-white">{siteConfig.name}</p>
            <p className="text-xs text-slate-500">{siteConfig.address[locale]}</p>
          </div>
        </div>
        <div className="flex max-w-md flex-col gap-3 text-xs text-slate-500 sm:items-end sm:text-right">
          <nav
            className="flex flex-wrap items-center gap-x-2 gap-y-1 sm:justify-end"
            aria-label={locale === "pl" ? "Dokumenty prawne" : "Legal"}
          >
            <Link
              href={PRIVACY_POLICY_PATH}
              className="text-cyan-400/90 underline decoration-cyan-500/40 underline-offset-2 transition hover:text-cyan-300 hover:decoration-cyan-400/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {copy.privacy}
            </Link>
            <span className="text-slate-600" aria-hidden>
              ·
            </span>
            <Link
              href={COOKIES_POLICY_HREF}
              className="text-cyan-400/90 underline decoration-cyan-500/40 underline-offset-2 transition hover:text-cyan-300 hover:decoration-cyan-400/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {copy.cookies}
            </Link>
          </nav>
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. {copy.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
