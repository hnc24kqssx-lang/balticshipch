/** Dane kontaktowe — zgodne z Baltic Ship Chandler (balticsc.com). */

export const siteConfig = {
  name: "Baltic Ship Chandler",
  legalName: "Baltic Ship Chandler",
  tagline: {
    pl: "Zaopatrzenie statków i obsługa portowa",
    en: "Ship supply & port services",
  },
  /** Domyślny adres do formularza mailto */
  email: "info@balticsc.com",
  emails: {
    info: "info@balticsc.com",
    tech: "tech@balticsc.com",
    accounting: "accounting@balticsc.com",
  },
  /** Pierwszy numer — kompatybilność wsteczna (navbar, CTA) */
  phone: "+48 512 420 460",
  phoneHref: "tel:+48512420460",
  whatsapp: "+48512420460",
  whatsappHref: "https://wa.me/48512420460",
  address: {
    pl: "Szczecin · obsługa portów Bałtyku",
    en: "Szczecin · Baltic ports coverage",
  },
  hours: {
    pl: "Dyżur operacyjny 24/7",
    en: "Operations desk 24/7",
  },
  team: [
    {
      firstName: { pl: "Tatiana", en: "Tatiana" },
      lastName: "Chizhova",
      phone: "+48 512 420 460",
      phoneHref: "tel:+48512420460",
      whatsappHref: "https://wa.me/48512420460",
      photoSrc: "/company-photos/tatiana.png",
    },
    {
      firstName: { pl: "Marek", en: "Marek" },
      lastName: "Drozdowski",
      phone: "+48 512 420 480",
      phoneHref: "tel:+48512420480",
      whatsappHref: "https://wa.me/48512420480",
      photoSrc: "/company-photos/marek.png",
    },
  ],
} as const;
