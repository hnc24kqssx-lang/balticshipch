"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { homeSectionHref, navItems, siteConfig } from "@/lib/content";
import { cn } from "@/lib/cn";
import { LanguageToggle } from "./LanguageToggle";

export function Navbar() {
  const { locale } = useLocale();

  /**
   * isOpen    — czy ikona hamburgera jest w stanie "otwarte" (X)
   * mounted   — czy panel istnieje w DOM
   * closing   — czy trwa animacja zamykania (menu-slide-up)
   *
   * Używamy @keyframes zamiast CSS transition, bo transition nie startuje
   * wiarygodnie na elemencie który właśnie się zamontował (browser może
   * skompresować mount + class-change w jeden paint, pomijając interpolację).
   */
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [closing, setClosing] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const phoneHref = siteConfig.phoneHref;

  const openMenu = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setClosing(false);
    setMounted(true);
    setIsOpen(true);
  }, []);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
    setClosing(true);
    // odmontuj po zakończeniu animacji slide-up (240ms + margines)
    closeTimer.current = setTimeout(() => {
      setMounted(false);
      setClosing(false);
    }, 260);
  }, []);

  const toggle = useCallback(() => {
    if (isOpen) closeMenu();
    else openMenu();
  }, [isOpen, openMenu, closeMenu]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-marine-950/90 supports-[backdrop-filter]:bg-marine-950/75 supports-[backdrop-filter]:backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-6xl flex-nowrap items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
          <Link
            href={homeSectionHref("#hero")}
            className="flex min-w-0 flex-1 items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:gap-3"
            aria-label={siteConfig.name}
          >
            <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-white/5 sm:h-10 sm:w-10">
              <Image
                src="/company-photos/logo.png"
                alt=""
                fill
                sizes="40px"
                className="object-contain p-1"
                priority
              />
            </span>
            <span className="truncate font-display text-sm font-semibold tracking-tight text-white sm:text-base">
              {siteConfig.name}
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Główna nawigacja">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={homeSectionHref(item.href)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {item.label[locale]}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <LanguageToggle className="shrink-0" />
            <a
              href={phoneHref}
              className="hidden rounded-full border border-cyan-400/40 bg-gradient-to-r from-cyan-500/20 to-teal-500/10 px-4 py-2 text-sm font-semibold text-cyan-100 shadow-[0_0_24px_rgba(34,211,238,0.15)] transition hover:border-cyan-300/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 md:inline-flex"
            >
              {locale === "pl" ? "Zadzwoń" : "Call"}
            </a>
            <button
              type="button"
              onClick={toggle}
              className="inline-flex shrink-0 items-center justify-center rounded-lg border border-white/15 p-2 text-slate-200 transition-colors hover:bg-white/5 lg:hidden"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? "Zamknij menu" : "Otwórz menu"}
            >
              <span className="sr-only">Menu</span>
              {isOpen ? (
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M6 6l12 12M18 6L6 18" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              ) : (
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M4 7h16M4 12h16M4 17h16" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Backdrop + panel montowane warunkowo — nie istnieją w DOM gdy zamknięte.
          Animacje CSS (@keyframes) gwarantują płynny slide niezależnie od
          cyklu renderowania Reacta. Brak backdrop-blur na panelu — zapobiega
          stacking-context bug na iOS/Chrome mobile. */}
      {mounted && (
        <>
          <div
            className={cn(
              "fixed inset-0 z-[43] bg-black/55 transition-opacity duration-300 lg:hidden",
              closing ? "opacity-0 pointer-events-none" : "opacity-100",
            )}
            onClick={closeMenu}
            aria-hidden
          />

          <nav
            id="mobile-menu"
            className={cn(
              "fixed left-0 right-0 top-14 z-[44] max-h-[min(85vh,calc(100dvh-3.5rem))] overflow-y-auto border-b border-white/10 bg-[#040e1e] shadow-[0_16px_40px_rgba(0,0,0,0.55)] lg:hidden",
              closing ? "animate-menu-slide-up" : "animate-menu-slide-down",
            )}
            aria-label="Menu mobilne"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={homeSectionHref(item.href)}
                  className="rounded-xl px-3 py-3 text-base font-medium text-slate-200 hover:bg-white/5"
                  onClick={closeMenu}
                >
                  {item.label[locale]}
                </a>
              ))}
            </div>
          </nav>
        </>
      )}
    </>
  );
}
