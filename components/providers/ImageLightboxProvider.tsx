"use client";

import Image from "next/image";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useLocale } from "@/components/providers/LocaleProvider";

type LightboxPayload = { src: string; alt: string };

type ImageLightboxContextValue = {
  open: (src: string, alt: string) => void;
  close: () => void;
};

const ImageLightboxContext = createContext<ImageLightboxContextValue | null>(null);

export function ImageLightboxProvider({ children }: { children: React.ReactNode }) {
  const { locale } = useLocale();
  const [payload, setPayload] = useState<LightboxPayload | null>(null);
  const [visible, setVisible] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    setVisible(false);
    window.setTimeout(() => setPayload(null), 280);
  }, []);

  const open = useCallback((src: string, alt: string) => {
    setPayload({ src, alt });
    requestAnimationFrame(() => setVisible(true));
  }, []);

  useEffect(() => {
    if (!payload) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [payload, close]);

  useEffect(() => {
    if (payload) {
      document.body.style.overflow = "hidden";
      queueMicrotask(() => closeBtnRef.current?.focus());
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [payload]);

  return (
    <ImageLightboxContext.Provider value={{ open, close }}>
      {children}
      {payload && (
        <div
          className={`fixed inset-0 z-[200] flex items-center justify-center bg-black/88 p-3 transition-opacity duration-300 ease-out md:p-6 ${
            visible ? "opacity-100" : "opacity-0"
          }`}
          role="dialog"
          aria-modal="true"
          aria-label={
            payload.alt ||
            (locale === "pl" ? "Powiększone zdjęcie" : "Enlarged image")
          }
          onClick={close}
        >
          <button
            ref={closeBtnRef}
            type="button"
            className="group absolute right-3 top-3 z-[210] flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/[0.08] text-white shadow-[0_4px_24px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-[transform,background-color,border-color,box-shadow] duration-200 hover:border-cyan-400/55 hover:bg-cyan-500/15 hover:shadow-[0_0_24px_rgba(34,211,238,0.28)] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black/90 md:right-5 md:top-5"
            onClick={(e) => {
              e.stopPropagation();
              close();
            }}
            aria-label={locale === "pl" ? "Zamknij podgląd" : "Close preview"}
          >
            <svg
              className="h-5 w-5 shrink-0 text-white transition-colors group-hover:text-cyan-50"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.25"
              strokeLinecap="round"
              aria-hidden
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
          <div
            className={`relative h-[min(88vh,900px)] w-full max-w-6xl transition-transform duration-300 ease-out ${
              visible ? "scale-100" : "scale-95"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={payload.src}
              alt={payload.alt}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>
        </div>
      )}
    </ImageLightboxContext.Provider>
  );
}

export function useImageLightbox(): ImageLightboxContextValue {
  const ctx = useContext(ImageLightboxContext);
  if (!ctx) {
    throw new Error("useImageLightbox must be used within ImageLightboxProvider");
  }
  return ctx;
}
