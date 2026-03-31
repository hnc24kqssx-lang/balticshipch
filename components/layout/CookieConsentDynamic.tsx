"use client";

import { CookieConsentModal } from "./CookieConsentModal";

/**
 * Modal cookies — import statyczny (bez `next/dynamic`), żeby uniknąć dodatkowego chunka,
 * który przy uszkodzonym `.next` potrafi dawać błędy typu „is not a function” w dev.
 */
export function CookieConsentDynamic() {
  return <CookieConsentModal />;
}
