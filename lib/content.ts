import type { Locale } from "./types";
import { siteConfig } from "./site";

export const preloadImageUrls = [
  "/company-photos/hero-maritime-1.jpg",
  "/company-photos/hero-maritime-2.jpg",
  "/company-photos/offer-maritime.jpg",
  "/company-photos/logo.png",
  "/company-photos/flota.png",
  "/company-photos/portswinoujscie.jpg",
  "/company-photos/portzdj.png",
  "/company-photos/portzdj2.png",
  "/company-photos/hero-maritime-3.jpg",
  "/company-photos/hero-maritime-4.jpg",
  "/company-photos/marek.png",
  "/company-photos/tatiana.png",
  "/company-photos/zaswiadczenie1.png",
  "/company-photos/zaswiadczenie2.png",
  "/company-photos/zaswiadczenie3.png",
] as const;

export type NavItem = { href: string; label: Record<Locale, string> };

export const navItems: NavItem[] = [
  { href: "#about", label: { pl: "O firmie", en: "About" } },
  { href: "#services", label: { pl: "Oferta", en: "Services" } },
  { href: "#ports", label: { pl: "Obszar", en: "Coverage" } },
  { href: "#testimonials", label: { pl: "Opinie", en: "Testimonials" } },
  { href: "#certificates", label: { pl: "Certyfikaty", en: "Certificates" } },
  { href: "#contact", label: { pl: "Kontakt", en: "Contact" } },
];

/** Kotwice do sekcji strony głównej — prefiks `/#`, żeby działały z podstron (np. polityka prywatności). */
export function homeSectionHref(hash: string) {
  return hash.startsWith("#") ? `/${hash}` : hash;
}

export function getHeroCopy(locale: Locale) {
  const c = {
    pl: {
      badge: "Ship chandling · Port agency · Bałtyk",
      title: "Zaopatrzenie statków bez przestojów w porcie",
      subtitle:
        "Dostawy provisions, bonded stores i części zamienne — Szczecin i porty Bałtyku. Jeden kontakt, potwierdzony ETA i realizacja 24/7.",
      ctaPrimary: "Skontaktuj się",
      ctaSecondary: "Zobacz ofertę",
    },
    en: {
      badge: "Ship chandling · Port agency · Baltic",
      title: "Ship supply that keeps your port call on schedule",
      subtitle:
        "Provisions, bonded stores, and spares — Szczecin and Baltic ports. One point of contact, confirmed ETA, 24/7 execution.",
      ctaPrimary: "Contact us",
      ctaSecondary: "View services",
    },
  } as const;
  return c[locale];
}

export function getAboutCopy(locale: Locale) {
  const c = {
    pl: {
      title: "Partner B2B dla armatorów i załóg",
      lead:
        "Łączymy logistykę magazynową z operacyjną dostępnością w porcie — od zamówienia po dowóz na pokład.",
      bullets: [
        {
          title: "Szybka reakcja",
          text: "Potwierdzamy dostępność i okno dostawy — mniej ryzyka opóźnień.",
        },
        {
          title: "Niezawodność",
          text: "Sprawdzeni dostawcy i kontrola jakości kluczowych pozycji.",
        },
        {
          title: "Dostępność 24/7",
          text: "Dyżur operacyjny i komunikacja zgodnie z harmonogramem statku.",
        },
        {
          title: "Doświadczenie",
          text: "Obsługa jednostek handlowych i specjalistycznych w regionie Bałtyku.",
        },
      ],
    },
    en: {
      title: "A B2B partner for owners and crews",
      lead:
        "We connect warehouse logistics with on-the-ground port availability — from order to delivery on board.",
      bullets: [
        {
          title: "Fast response",
          text: "We confirm availability and delivery windows — less delay risk.",
        },
        {
          title: "Reliability",
          text: "Trusted suppliers and quality checks on critical items.",
        },
        {
          title: "24/7 availability",
          text: "Operations desk aligned with your vessel’s schedule.",
        },
        {
          title: "Experience",
          text: "Commercial and specialist vessels across the Baltic region.",
        },
      ],
    },
  } as const;
  return c[locale];
}

export type ServiceItem = {
  title: Record<Locale, string>;
  desc: Record<Locale, string>;
  icon: "ship" | "box" | "anchor" | "clock" | "shield" | "radio";
};

export const services: ServiceItem[] = [
  {
    icon: "ship",
    title: {
      pl: "Zaopatrzenie statku",
      en: "Ship supply",
    },
    desc: {
      pl: "Żywność, chemia, artykuły codzienne — zgodnie z listą i wymaganiami ISM.",
      en: "Provisions, stores, daily consumables — aligned with your list and ISM requirements.",
    },
  },
  {
    icon: "box",
    title: { pl: "Magazyn bonded", en: "Bonded stores" },
    desc: {
      pl: "Tytoń, alkohol, duty-free — zgodnie z przepisami i procedurami portowymi.",
      en: "Tobacco, alcohol, duty-free — compliant with port and customs procedures.",
    },
  },
  {
    icon: "anchor",
    title: { pl: "Obsługa portowa", en: "Port agency" },
    desc: {
      pl: "Koordynacja wejścia, dokumentacja i komunikacja z portem i przepustkami.",
      en: "Inward coordination, documentation, and liaison with port and passes.",
    },
  },
  {
    icon: "radio",
    title: { pl: "Części i serwis", en: "Spares & support" },
    desc: {
      pl: "Źródłowanie części, kurierskie i doręczenia na pokład pod presją czasu.",
      en: "Sourcing, courier, and on-board delivery under tight ETAs.",
    },
  },
  {
    icon: "clock",
    title: { pl: "SLA czasowe", en: "Time-critical SLA" },
    desc: {
      pl: "Priorytetyzujemy dostawy pod harmonogram bunkrowania i operacji.",
      en: "We prioritize deliveries around bunkering and cargo operations.",
    },
  },
  {
    icon: "shield",
    title: { pl: "Zgodność i bezpieczeństwo", en: "Compliance & safety" },
    desc: {
      pl: "Procedury bezpieczeństwa, MSDS tam gdzie potrzebne, audytowalny łańcuch.",
      en: "Safety procedures, MSDS where required, auditable chain of supply.",
    },
  },
];

export function getPortsCopy(locale: Locale) {
  const c = {
    pl: {
      title: "Obszar operacyjny",
      subtitle: "Stała obecność w Szczecinie i elastyczne zasięgi na Bałtyku.",
      hubs: [
        { name: "Szczecin", detail: "Baza operacyjna i główny punkt kontaktu" },
        { name: "Świnoujście", detail: "Dostawy i koordynacja z agentami" },
        { name: "Porty Bałtyku", detail: "Projekty pod uzgodnionym SLA" },
      ],
      ctaStrip: {
        title: "Dostawa w uzgodnionym oknie — bez niespodzianek na nabrzeżu",
        paragraphs: [
          "Koordynujemy cały łańcuch: od potwierdzenia dostępności towaru po dowóz na pokład w konkretnym oknie operacyjnym. Łączymy się z agentem portowym, ochroną i logistyką nabrzeża, żeby załoga i armator mieli jeden, jasny punkt kontaktu i potwierdzony ETA.",
          "Dzięki temu ograniczacie ryzyko przestoju statku i kosztów ubocznych — dostajecie przewidywalny harmonogram i szybką reakcję, gdy w porcie coś się zmieni. Porozmawiajmy o Waszym rejsie: ustalimy termin dostawy pod Wasz SLA i budżet.",
        ],
        button: "Ustal termin dostawy",
      },
    },
    en: {
      title: "Operational coverage",
      subtitle: "Szczecin as home base with flexible reach across the Baltic.",
      hubs: [
        { name: "Szczecin", detail: "Operations base and primary contact" },
        { name: "Świnoujście", detail: "Deliveries and agent coordination" },
        { name: "Baltic ports", detail: "Projects under agreed SLA" },
      ],
      ctaStrip: {
        title: "Delivery in your agreed window — no quayside surprises",
        paragraphs: [
          "We coordinate the full chain: from stock confirmation to gangway delivery inside your operational window. We align with port agents, security, and quay logistics so owners and crew have one clear point of contact and a confirmed ETA.",
          "That reduces idle time and secondary costs — you get a predictable schedule and fast reaction when the port picture shifts. Tell us about your next call: we’ll align the delivery window with your SLA and budget.",
        ],
        button: "Book a delivery window",
      },
    },
  } as const;
  return c[locale];
}

export type Testimonial = {
  quote: Record<Locale, string>;
  author: Record<Locale, string>;
  role: Record<Locale, string>;
};

/** Cytaty skopiowane ze strony referencyjnej balticsch.vercel.app (komponent Start — tablice feedbacksPl / feedbacksEn). */
export const testimonials: Testimonial[] = [
  {
    quote: {
      pl: "Cieszymy sie, ze mamy w Szczecinie dostawce taka jak Wasza firma, z ktora wiele rzeczy da sie zalatwic szybko.",
      en: "We are happy to have here in Szczecin a supplier like your Company. Where we can do many things in a short way.",
    },
    author: { pl: "Klient B2B", en: "B2B client" },
    role: { pl: "Referencja 1/10", en: "Reference 1/10" },
  },
  {
    quote: {
      pl: "Jeszcze raz dziekujemy za znakomita dostawe. To bylo naprawde swietne; nasz inspektor techniczny i zaloga statku byli bardzo zadowoleni.",
      en: "Thank you once again for the outstanding supply. This was really great, also our technical inspector and the vessel were really happy about it.",
    },
    author: { pl: "Klient B2B", en: "B2B client" },
    role: { pl: "Referencja 2/10", en: "Reference 2/10" },
  },
  {
    quote: {
      pl: "Jestesmy bardzo zadowoleni, ze Panstwa firma realizuje dla nas wszystkie zamowienia niezawodnie i w krotkim czasie. Dziekujemy za wspolprace i liczymy na dalsza dobra relacje.",
      en: "We are very pleased that your company handles all orders for us reliably and in a short time. Thank you very much for your cooperation and look forward to a continued good working relationship.",
    },
    author: { pl: "Klient B2B", en: "B2B client" },
    role: { pl: "Referencja 3/10", en: "Reference 3/10" },
  },
  {
    quote: {
      pl: "Dziekujemy za terminowa, szybka i profesjonalna obsluge dostaw. Nastepnym razem skorzystamy wylacznie z Panstwa firmy.",
      en: "Thanks a lot for your duly, prompt and proper supply service. Next time I'll refer for your company only.",
    },
    author: { pl: "Klient B2B", en: "B2B client" },
    role: { pl: "Referencja 4/10", en: "Reference 4/10" },
  },
  {
    quote: {
      pl: "Wszystko dotarlo w dobrym stanie! Wielkie dzieki i wszystkiego dobrego!",
      en: "All received in good order! Many thanks and all the best!",
    },
    author: { pl: "Klient B2B", en: "B2B client" },
    role: { pl: "Referencja 5/10", en: "Reference 5/10" },
  },
  {
    quote: {
      pl: "Zaopatrzenie zostalo dzis odebrane w dobrym stanie. Dziekujemy za wysilek i zyczliwa wspolprace.",
      en: "Provision has been received today in good order. Many thanks for your efforts and kind cooperation.",
    },
    author: { pl: "Klient B2B", en: "B2B client" },
    role: { pl: "Referencja 6/10", en: "Reference 6/10" },
  },
  {
    quote: {
      pl: "Zaopatrzenie odebrane wczoraj, wszystko w porzadku i jestesmy zadowoleni! Przy nastepnej wizycie w Szczecinie skontaktujemy sie ponownie.",
      en: "Provision well received yesterday, everything good and we are satisfied! Next time when visiting Szczecin we contact again.",
    },
    author: { pl: "Klient B2B", en: "B2B client" },
    role: { pl: "Referencja 7/10", en: "Reference 7/10" },
  },
  {
    quote: {
      pl: "Dziekujemy za duza pomoc w terminowym przygotowaniu dokumentow dot. dostepu do portu oraz pomoc kierowcow podczas dostawy.",
      en: "Thank you again for great assistance in providing all the documents on time regarding the port access, and assistance from your drivers during the delivery.",
    },
    author: { pl: "Klient B2B", en: "B2B client" },
    role: { pl: "Referencja 8/10", en: "Reference 8/10" },
  },
  {
    quote: {
      pl: "Szczegolnie dziekuje za jakosc otrzymanych produktow i organizacje dostawy. Wspolpraca z Panstwa firma to przyjemnosc.",
      en: "I would especially like to thank you for the quality of the products received and the organization of the delivery. It is a pleasure to work with your company.",
    },
    author: { pl: "Klient B2B", en: "B2B client" },
    role: { pl: "Referencja 9/10", en: "Reference 9/10" },
  },
  {
    quote: {
      pl: "Jeszcze raz wielkie dzieki za swietny serwis! Do nastepnego razu!",
      en: "Many thanks again for the great service! Until next time!",
    },
    author: { pl: "Klient B2B", en: "B2B client" },
    role: { pl: "Referencja 10/10", en: "Reference 10/10" },
  },
];

export function getCertificatesCopy(locale: Locale) {
  const c = {
    pl: {
      title: "Certyfikaty i referencje",
      subtitle: "Dokumentacja potwierdzająca wiarygodność i standard współpracy B2B.",
    },
    en: {
      title: "Certificates & credentials",
      subtitle: "Documentation that backs our B2B reliability and cooperation standards.",
    },
  } as const;
  return c[locale];
}

export const certificateImages = [
  {
    src: "/company-photos/zaswiadczenie1.png",
    alt: {
      pl: "Kod NATO podmiotu Gospodarczego — Baltic Ship Chandler",
      en: "NATO Commercial and Government Entity (NCAGE) code — Baltic Ship Chandler",
    },
    caption: {
      pl: "Kod NATO Podmiotu Gospodarczego.",
      en: "NATO Commercial and Government Entity (NCAGE) code",
    },
  },
  {
    src: "/company-photos/zaswiadczenie2.png",
    alt: {
      pl: "Certyfikat ISO 9001:2015 wydany przez PRS — zaopatrzenie statków",
      en: "ISO 9001:2015 certificate issued by PRS — ship supply",
    },
    caption: {
      pl: "Certyfikat ISO 9001:2015 (Polski Rejestr Statków)",
      en: "ISO 9001:2015 certificate (Polish Register of Shipping)",
    },
  },
  {
    src: "/company-photos/zaswiadczenie3.png",
    alt: {
      pl: "Certyfikat członkostwa Krajowej Izby Gospodarki Morskiej",
      en: "National Chamber of Maritime Economy membership certificate",
    },
    caption: {
      pl: "Certyfikat członkostwa Krajowej Izby Gospodarki Morskiej",
      en: "National Chamber of Maritime Economy membership certificate",
    },
  },
] as const;

export function getContactCopy(locale: Locale) {
  const c = {
    pl: {
      title: "Zapytanie ofertowe",
      subtitle: "Zostaw dane — oddzwonimy lub odpowiemy mailowo. Operacje 24/7.",
      formName: "Imię i nazwisko / stanowisko",
      formCompany: "Firma / statek",
      formEmail: "E-mail",
      formPhone: "Telefon",
      formMessage: "Treść zapytania",
      formSubmit: "Wyślij zapytanie",
      formPrivacy: "Wysyłając formularz akceptujesz kontakt zwrotny w celu obsługi zapytania.",
      quickTitle: "Informacje do kontaktu ręcznego",
      quickSubtitle: "Informacje kontaktowe",
      emailGeneral: "E-mail",
      emailTechnical: "Technical",
      emailAccounting: "Accounting",
      phoneWhatsappLabel: "Telefon / WhatsApp",
      teamHeading: "Zespół",
      quickTitleLegacy: "Szybki kontakt",
      success: "Dziękujemy — otwieramy klienta poczty z gotową wiadomością.",
    },
    en: {
      title: "Request a quote",
      subtitle: "Leave your details — we’ll call or email back. Operations 24/7.",
      formName: "Full name / role",
      formCompany: "Company / vessel",
      formEmail: "Email",
      formPhone: "Phone",
      formMessage: "Message",
      formSubmit: "Send request",
      formPrivacy: "By submitting, you agree to be contacted about this inquiry.",
      quickTitle: "Manual contact information",
      quickSubtitle: "Contact details",
      emailGeneral: "Email",
      emailTechnical: "Technical",
      emailAccounting: "Accounting",
      phoneWhatsappLabel: "Phone / WhatsApp",
      teamHeading: "Team",
      quickTitleLegacy: "Quick channels",
      success: "Thank you — your mail client should open with a ready message.",
    },
  } as const;
  return c[locale];
}

export function getFooterCopy(locale: Locale) {
  const c = {
    pl: {
      rights: "Wszelkie prawa zastrzeżone.",
      privacy: "Polityka prywatności",
      cookies: "Pliki cookies",
    },
    en: {
      rights: "All rights reserved.",
      privacy: "Privacy policy",
      cookies: "Cookies",
    },
  } as const;
  return c[locale];
}

export { siteConfig };
