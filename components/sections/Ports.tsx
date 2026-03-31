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

        <Reveal className="mt-12">
          <div className="glass-panel overflow-hidden rounded-3xl border border-white/10 p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-stretch lg:gap-10">
              <button
                type="button"
                onClick={() =>
                  open(
                    "/company-photos/flota.png",
                    locale === "pl" ? "Flota i logistyka portowa" : "Fleet and port logistics",
                  )
                }
                aria-label={
                  locale === "pl"
                    ? "Powiększ zdjęcie floty i logistyki"
                    : "Enlarge fleet and logistics image"
                }
                className="group relative mx-auto w-full max-w-xl shrink-0 cursor-zoom-in overflow-hidden rounded-2xl border border-white/15 bg-marine-900/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 lg:mx-0 lg:max-w-none lg:w-[min(100%,440px)]"
              >
                <div className="relative aspect-[16/10] w-full min-h-[200px] sm:min-h-[240px] lg:aspect-[5/3] lg:min-h-[300px]">
                  <Image
                    src="/company-photos/flota.png"
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-contain object-center p-4 transition duration-300 group-hover:scale-[1.02]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-marine-950/50 via-transparent to-transparent"
                    aria-hidden
                  />
                </div>
              </button>

              <div className="flex min-w-0 flex-1 flex-col justify-center gap-5">
                <h3 className="font-display text-xl font-semibold leading-snug text-white sm:text-2xl">
                  {copy.ctaStrip.title}
                </h3>
                <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {copy.ctaStrip.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <div className="pt-1">
                  <a
                    href="#contact"
                    className="shiny-cta shiny-cta-primary inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 sm:text-base"
                  >
                    <span>{copy.ctaStrip.button}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
