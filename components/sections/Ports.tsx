"use client";

import Image from "next/image";
import { useImageLightbox } from "@/components/providers/ImageLightboxProvider";
import { useLocale } from "@/components/providers/LocaleProvider";
import { getPortsCopy } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

const gallery = [
  { src: "/company-photos/portswinoujscie.jpg", altPl: "Port Świnoujście", altEn: "Port of Świnoujście" },
  { src: "/company-photos/portzdj.png", altPl: "Infrastruktura portowa", altEn: "Port infrastructure" },
  { src: "/company-photos/portzdj2.png", altPl: "Operacje nabrzeżowe", altEn: "Quay operations" },
] as const;

export function Ports() {
  const { locale } = useLocale();
  const { open } = useImageLightbox();
  const copy = getPortsCopy(locale);

  return (
    <section id="ports" className="border-b border-white/10 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300/80">
            {locale === "pl" ? "Zasięg" : "Coverage"}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-4 text-lg text-slate-300">{copy.subtitle}</p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {copy.hubs.map((hub, i) => (
            <Reveal key={hub.name} delayMs={i * 50}>
              <div className="glass-card h-full rounded-2xl p-6">
                <p className="font-display text-xl font-semibold text-white">{hub.name}</p>
                <p className="mt-2 text-sm text-slate-400">{hub.detail}</p>
                <div className="mt-6 h-px w-full bg-gradient-to-r from-cyan-400/40 via-white/10 to-transparent" />
                <p className="mt-4 text-xs uppercase tracking-widest text-slate-500">
                  {locale === "pl" ? "SLA pod projekt" : "Project-based SLA"}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {gallery.map((g, i) => {
            const alt = locale === "pl" ? g.altPl : g.altEn;
            return (
              <Reveal key={g.src} delayMs={i * 60}>
                <button
                  type="button"
                  onClick={() => open(g.src, alt)}
                  className="group relative block w-full overflow-hidden rounded-2xl border border-white/10 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <span className="sr-only">
                    {locale === "pl" ? "Powiększ zdjęcie" : "Enlarge photo"}
                  </span>
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={g.src}
                      alt={alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-marine-950/80 to-transparent" />
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10">
          <div className="glass-panel flex flex-col items-start gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() =>
                open(
                  "/company-photos/flota.png",
                  locale === "pl" ? "Flota obsługiwanych jednostek" : "Fleet coverage",
                )
              }
              aria-label={
                locale === "pl"
                  ? "Powiększ grafikę floty"
                  : "Enlarge fleet illustration"
              }
              className="relative h-16 w-28 shrink-0 cursor-zoom-in overflow-hidden rounded-xl border border-white/10 bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Image
                src="/company-photos/flota.png"
                alt=""
                fill
                sizes="112px"
                className="object-contain p-1"
              />
            </button>
            <p className="text-sm text-slate-300 sm:max-w-xl">
              {locale === "pl"
                ? "Koordynujemy dostawy pod konkretne okno operacyjne — komunikacja z agentem, ochroną i logistyką nabrzeża."
                : "We align deliveries to your operational window — coordinated with agents, security, and quay logistics."}
            </p>
            <a
              href="#contact"
              className="inline-flex rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {locale === "pl" ? "Ustal termin dostawy" : "Book a delivery window"}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
