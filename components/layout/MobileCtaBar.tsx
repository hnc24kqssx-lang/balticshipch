"use client";

import { useLocale } from "@/components/providers/LocaleProvider";
import { siteConfig } from "@/lib/content";

export function MobileCtaBar() {
  const { locale } = useLocale();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-marine-950/90 p-3 backdrop-blur-xl md:hidden">
      <div className="mx-auto flex max-w-6xl gap-2">
        <a
          href={siteConfig.phoneHref}
          className="flex-1 rounded-full border border-white/15 bg-white/5 py-3 text-center text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          {locale === "pl" ? "Zadzwoń" : "Call"}
        </a>
        <a
          href="#contact"
          className="flex-1 rounded-full bg-gradient-to-r from-cyan-500 to-teal-500 py-3 text-center text-sm font-semibold text-marine-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
        >
          {locale === "pl" ? "Formularz" : "Contact"}
        </a>
        <a
          href={siteConfig.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 rounded-full border border-emerald-400/30 bg-emerald-500/10 py-3 text-center text-sm font-semibold text-emerald-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}
