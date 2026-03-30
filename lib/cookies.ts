/** Klucz localStorage — zgoda na pliki cookies (strona marketingowa). */
export const COOKIE_CONSENT_STORAGE_KEY = "bsc_cookie_consent_v1";

export const PRIVACY_POLICY_PATH = "/polityka-prywatnosci" as const;

/** Kotwica do sekcji o plikach cookies w polityce prywatności */
export const COOKIES_SECTION_ID = "pliki-cookies" as const;

export const COOKIES_POLICY_HREF =
  `${PRIVACY_POLICY_PATH}#${COOKIES_SECTION_ID}` as const;
