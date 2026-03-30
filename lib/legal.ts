import type { Locale } from "./types";

export type PrivacySection = { title: string; paragraphs: string[] };

export function getCookieConsentCopy(locale: Locale) {
  const c = {
    pl: {
      title: "Zgoda na pliki cookies",
      description:
        "Niniejsza strona wykorzystuje pliki cookies w zakresie niezbędnym do prawidłowego działania serwisu oraz — po Twojej zgodzie — do zapamiętywania ustawień języka. Pełne informacje o przetwarzaniu danych znajdziesz w ",
      privacyLink: "Polityce prywatności",
      descriptionSuffix:
        ". Korzystanie ze strony internetowej jest możliwe dopiero po wyrażeniu zgody na stosowanie plików cookies w opisanym zakresie.",
      accept: "Akceptuję i przechodzę dalej",
    },
    en: {
      title: "Cookie consent",
      description:
        "This site uses cookies that are strictly necessary for the service to function and — with your consent — to remember language preferences. Full details on data processing are available in our ",
      privacyLink: "Privacy Policy",
      descriptionSuffix:
        " You can continue using the site only after you accept the use of cookies as described above.",
      accept: "Accept and continue",
    },
  } as const;
  return c[locale];
}

export function getPrivacyPolicyPage(locale: Locale) {
  const c = {
    pl: {
      pageTitle: "Polityka prywatności",
      backToHome: "Strona główna",
      lastUpdatedLabel: "Ostatnia aktualizacja:",
      lastUpdated: "31 marca 2026",
      intro:
        "Niniejszy dokument określa zasady przetwarzania danych osobowych oraz stosowania plików cookies w związku z korzystaniem ze strony internetowej Baltic Ship Chandler.",
      sections: [
        {
          title: "Administrator danych",
          paragraphs: [
            "Administratorem danych osobowych jest podmiot wskazany na stronie jako Baltic Ship Chandler, kontakt ogólny: adres e-mail info@balticsc.com oraz numery telefonów podane w sekcji kontaktowej.",
            "W sprawach związanych z ochroną danych możesz skontaktować się z Administratorem mailowo na adres info@balticsc.com.",
          ],
        },
        {
          title: "Zakres i cele przetwarzania",
          paragraphs: [
            "Dane przekazane przez formularz kontaktowy lub w korespondencji (np. imię i nazwisko, firma, adres e-mail, numer telefonu, treść zapytania) przetwarzamy w celu udzielenia odpowiedzi i obsługi zapytania B2B — podstawą prawną jest art. 6 ust. 1 lit. b RODO (podjęcie działań na żądanie osoby, której dane dotyczą) oraz — w zakresie komunikacji — art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes administratora polegający na prowadzeniu korespondencji z kontrahentami i klientami).",
            "Dane kontaktowe mogą być przechowywane w skrzynce pocztowej lub systemie CRM wyłącznie przez okres niezbędny do realizacji celu lub przez czas wymagany przepisami prawa.",
          ],
        },
        {
          title: "Pliki cookies",
          paragraphs: [
            "Strona może wykorzystywać pliki cookies niezbędne do działania (np. zapamiętanie wyboru języka w przeglądarce) oraz — jeśli zostaną wdrożone — cookies analityczne w celu poprawy działania serwisu. Szczegółowy opis kategorii cookies może być rozszerzany wraz z rozwojem serwisu.",
            "Przeglądarka internetowa zazwyczaj domyślnie dopuszcza zapisywanie plików cookies. Możesz zmienić ustawienia cookies w swojej przeglądarce; ograniczenie cookies niezbędnych może utrudnić korzystanie ze strony.",
          ],
        },
        {
          title: "Okres przechowywania",
          paragraphs: [
            "Dane z formularza i korespondencji przechowujemy przez czas potrzebny do obsługi sprawy, a następnie przez okres wymagany do dochowania terminów przedawnienia roszczeń lub przepisów podatkowych i rachunkowych, jeśli ma to zastosowanie.",
          ],
        },
        {
          title: "Prawa osób, których dane dotyczą",
          paragraphs: [
            "Przysługuje Ci m.in. prawo dostępu do danych, sprostowania, usunięcia lub ograniczenia przetwarzania, wniesienia sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie (w określonych przypadkach), przenoszenia danych (w zakresie przewidzianym prawem) oraz wniesienia skargi do organu nadzorczego (Prezes Urzędu Ochrony Danych Osobowych).",
          ],
        },
        {
          title: "Zmiany dokumentu",
          paragraphs: [
            "Administrator może aktualizować niniejszą politykę. Aktualna wersja będzie publikowana na tej podstronie wraz z datą ostatniej zmiany.",
          ],
        },
      ] satisfies PrivacySection[],
    },
    en: {
      pageTitle: "Privacy policy",
      backToHome: "Homepage",
      lastUpdatedLabel: "Last updated:",
      lastUpdated: "March 31, 2026",
      intro:
        "This document describes how Baltic Ship Chandler processes personal data and uses cookies when you use our website.",
      sections: [
        {
          title: "Data controller",
          paragraphs: [
            "The controller of your personal data is the entity referred to on this website as Baltic Ship Chandler. General contact: info@balticsc.com and the phone numbers listed in the contact section.",
            "For privacy-related requests, please email info@balticsc.com.",
          ],
        },
        {
          title: "Scope and purposes",
          paragraphs: [
            "Data you submit via the contact form or in correspondence (e.g. name, company, email, phone, message content) is processed to respond to your B2B inquiry — legal basis: Art. 6(1)(b) GDPR (steps at the data subject’s request) and, for communication, Art. 6(1)(f) GDPR (legitimate interests in corresponding with clients and partners).",
            "Contact data may be retained in mailboxes or a CRM only as long as necessary for the purpose or as required by law.",
          ],
        },
        {
          title: "Cookies",
          paragraphs: [
            "The site may use strictly necessary cookies (e.g. language preference) and — if implemented — analytics cookies to improve the service. A detailed list may be extended as the site evolves.",
            "You can change cookie settings in your browser; blocking strictly necessary cookies may affect site functionality.",
          ],
        },
        {
          title: "Retention",
          paragraphs: [
            "We keep form and correspondence data for as long as needed to handle the matter and thereafter for limitation periods or statutory retention where applicable.",
          ],
        },
        {
          title: "Your rights",
          paragraphs: [
            "You have the right to access, rectify, erase or restrict processing, object to processing based on legitimate interests (where applicable), data portability (where provided by law), and to lodge a complaint with a supervisory authority.",
          ],
        },
        {
          title: "Changes",
          paragraphs: [
            "We may update this policy. The current version will be published on this page with the last updated date.",
          ],
        },
      ] satisfies PrivacySection[],
    },
  } as const;
  return c[locale];
}
