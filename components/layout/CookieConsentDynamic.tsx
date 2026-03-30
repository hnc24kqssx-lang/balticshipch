"use client";

import dynamic from "next/dynamic";

const CookieConsentModal = dynamic(
  () => import("./CookieConsentModal").then((m) => m.CookieConsentModal),
  { ssr: false },
);

/** Ładuje modal cookies tylko po stronie klienta — stabilniejszy chunk Webpacka w dev. */
export function CookieConsentDynamic() {
  return <CookieConsentModal />;
}
