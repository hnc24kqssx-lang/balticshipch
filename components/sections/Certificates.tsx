"use client";

import Image from "next/image";
import { useState } from "react";
import { useImageLightbox } from "@/components/providers/ImageLightboxProvider";
import { useLocale } from "@/components/providers/LocaleProvider";
import { certificateImages, getCertificatesCopy } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

export function Certificates() {
  const { locale } = useLocale();
  const { open } = useImageLightbox();
  const copy = getCertificatesCopy(locale);
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});

  return (
    <section id="certificates" className="border-b border-white/10 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300/80">
            {locale === "pl" ? "Wiarygodność" : "Trust"}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-4 max-w-2xl text-slate-300">{copy.subtitle}</p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {certificateImages.map((item, i) => (
            <Reveal key={item.src} delayMs={i * 50}>
              <figure className="glass-card overflow-hidden rounded-2xl">
                <button
                  type="button"
                  onClick={() => open(item.src, item.alt[locale])}
                  className="group relative block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-marine-950"
                >
                  <span className="sr-only">
                    {locale === "pl" ? "Powiększ dokument" : "Enlarge document"}
                  </span>
                  <div className="relative aspect-[4/3] bg-white/5">
                    {!loaded[item.src] && (
                      <div
                        className="absolute inset-0 animate-pulse bg-gradient-to-br from-white/10 to-white/5"
                        aria-hidden
                      />
                    )}
                    <Image
                      src={item.src}
                      alt={item.alt[locale]}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className={cn(
                        "object-contain p-3 transition-opacity duration-500 group-hover:opacity-95",
                        loaded[item.src] ? "opacity-100" : "opacity-0",
                      )}
                      onLoadingComplete={() =>
                        setLoaded((s) => ({ ...s, [item.src]: true }))
                      }
                    />
                    <div className="pointer-events-none absolute bottom-2 right-2 rounded-full border border-white/20 bg-marine-950/70 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-cyan-200/90 opacity-0 transition group-hover:opacity-100">
                      {locale === "pl" ? "Kliknij" : "View"}
                    </div>
                  </div>
                </button>
                <figcaption className="border-t border-white/10 px-4 py-3 text-xs text-slate-400">
                  {locale === "pl" ? "Dokument referencyjny B2B" : "B2B reference document"}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
