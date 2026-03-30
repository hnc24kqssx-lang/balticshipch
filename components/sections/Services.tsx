"use client";

import Image from "next/image";
import { useState } from "react";
import { useImageLightbox } from "@/components/providers/ImageLightboxProvider";
import { useLocale } from "@/components/providers/LocaleProvider";
import { services } from "@/lib/content";
import { serviceIconMap } from "@/components/icons/ServiceIcons";
import { Reveal } from "@/components/ui/Reveal";
import { SkeletonCard } from "@/components/ui/SkeletonCard";
import { cn } from "@/lib/cn";

export function Services() {
  const { locale } = useLocale();
  const { open } = useImageLightbox();
  const [mediaReady, setMediaReady] = useState(false);
  const offerAlt =
    locale === "pl" ? "Zaopatrzenie morskie" : "Maritime supply";

  return (
    <section id="services" className="border-b border-white/10 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300/80">
              {locale === "pl" ? "Oferta" : "Services"}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
              {locale === "pl"
                ? "Kompletne wsparcie zaopatrzeniowe"
                : "End-to-end supply support"}
            </h2>
            <p className="mt-4 max-w-2xl text-slate-300">
              {locale === "pl"
                ? "Skupiamy się na terminowości i przewidywalności — mniej ryzyka dla harmonogramu statku."
                : "We focus on timing and predictability — less risk to your vessel schedule."}
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex w-fit items-center justify-center rounded-full border border-cyan-400/30 bg-white/5 px-6 py-2.5 text-sm font-semibold text-cyan-50 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            {locale === "pl" ? "Poproś o ofertę" : "Request a quote"}
          </a>
        </Reveal>

        <div className="relative mt-14 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="relative min-h-[280px] overflow-hidden rounded-3xl border border-white/10">
            {!mediaReady && (
              <div className="absolute inset-0 z-10 p-6">
                <SkeletonCard className="h-full border-0 bg-transparent" lines={4} />
              </div>
            )}
            <Image
              src="/company-photos/offer-maritime.jpg"
              alt={offerAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className={cn("object-cover transition-opacity duration-500", mediaReady ? "opacity-100" : "opacity-0")}
              onLoadingComplete={() => setMediaReady(true)}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-marine-950 via-marine-950/40 to-transparent" />
            <button
              type="button"
              onClick={() => open("/company-photos/offer-maritime.jpg", offerAlt)}
              className="absolute inset-0 z-20 cursor-zoom-in rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              aria-label={
                locale === "pl" ? "Powiększ zdjęcie oferty" : "Enlarge offer image"
              }
            />
            <p className="pointer-events-none absolute bottom-6 left-6 right-6 z-30 text-left text-sm text-slate-200">
              {locale === "pl"
                ? "Łączymy magazyn, transport i koordynację w porcie — jeden SLA, jedna odpowiedzialność."
                : "Warehouse, transport, and port coordination — one SLA, one accountable team."}
            </p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {services.map((s, i) => {
              const Icon = serviceIconMap[s.icon];
              return (
                <Reveal key={s.title.pl} delayMs={i * 40}>
                  <article className="glass-card group flex h-full flex-col rounded-2xl p-5 transition-all duration-300 ease-out will-change-transform hover:-translate-y-1.5 hover:scale-[1.02] hover:border-cyan-400/35 hover:shadow-[0_16px_48px_rgba(34,211,238,0.18)]">
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/15 to-teal-500/5 text-cyan-200 shadow-inner transition duration-300 group-hover:scale-110 group-hover:border-cyan-400/50 group-hover:shadow-[0_0_24px_rgba(34,211,238,0.25)]">
                      <Icon className="h-6 w-6 transition-transform duration-300 group-hover:rotate-3" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {s.title[locale]}
                    </h3>
                    <p className="mt-2 text-sm text-slate-400">{s.desc[locale]}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
