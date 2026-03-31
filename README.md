# Baltic Ship Chandler — landing page

Nowoczesny landing page B2B (Next.js + Tailwind CSS) pod Vercel: zaopatrzenie statków, obsługa portowa, lead generation.

## Uruchomienie

```bash
npm install
npm run dev
```

Otwórz [http://localhost:3000](http://localhost:3000).

### Dostęp z telefonu / innego PC w sieci (IP zamiast localhost)

Next.js 15 w dev może zwracać **400/403** na pliki `/_next/static/...` (chunki JS/CSS), jeśli strona jest otwarta pod adresem IP (np. `http://192.168.0.157:3000`), a host nie jest na liście dozwolonych — wtedy **nie ładują się style i skrypty** (ChunkLoadError w konsoli).

1. Uruchom serwer nasłuchujący na wszystkich interfejsach: `npm run dev:lan`.
2. W [next.config.ts](next.config.ts) dopisz swój adres IP w `allowedDevOrigins` albo ustaw w `.env.local` zmienną `NEXT_DEV_ALLOWED_ORIGINS` (np. `192.168.0.157`) — patrz [.env.example](.env.example).
3. W razie dziwnych błędów usuń cache: usuń folder `.next` i uruchom `npm run dev` ponownie.

Ustaw `NEXT_PUBLIC_SITE_URL` (np. w Vercel) — używane do Open Graph, `sitemap.xml`, `robots.txt`, JSON-LD i kanonicznych URL.

## Favicon

Ikona w [`app/icon.svg`](app/icon.svg) — uproszczona kotwica na podstawie [Lucide Anchor](https://lucide.dev/icons/anchor) (licencja MIT).

## SEO (wdrożone w kodzie)

- [`lib/seo.ts`](lib/seo.ts) — `metadataBase`, tytuł, opis, Open Graph (`en_US` + `pl_PL` jako `alternateLocale`), Twitter Card, `robots` + `googleBot`, kanoniczny `/`, opcjonalna weryfikacja przez zmienne środowiskowe.
- [`app/robots.ts`](app/robots.ts), [`app/sitemap.ts`](app/sitemap.ts), [`app/manifest.ts`](app/manifest.ts) — `robots.txt`, `sitemap.xml`, PWA manifest.
- [`app/opengraph-image.tsx`](app/opengraph-image.tsx), [`app/twitter-image.tsx`](app/twitter-image.tsx) — generowany obraz OG/Twitter (1200×630).
- [`components/seo/OrganizationJsonLd.tsx`](components/seo/OrganizationJsonLd.tsx) — JSON-LD `Organization` + `WebSite` (Schema.org).

### Co zrobić po Twojej stronie (kroki)

1. **Zmienna środowiskowa na produkcji**  
   W panelu hostingu (np. Vercel → Project → Settings → Environment Variables) ustaw **`NEXT_PUBLIC_SITE_URL`** na **kanoniczny** adres strony, z `https://`, bez końcowego `/` (np. `https://www.balticsc.com`).  
   Po zmianie wykonaj **redeploy**. Bez tego mapa witryny, `robots.txt` i JSON-LD mogą wskazywać na localhost lub adres tymczasowy.

2. **Google Search Console**  
   - Wejdź na [Google Search Console](https://search.google.com/search-console), dodaj usługę (domena lub prefiks URL).  
   - Metoda **HTML tag**: skopiuj wartość `content` z meta `google-site-verification` i wklej do **`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`** w Vercel, redeploy.  
   - W GSC: **Sitemaps** → dodaj `https://twoja-domena.pl/sitemap.xml`.  
   - Opcjonalnie: **URL inspection** dla strony głównej i polityki prywatności.

3. **Bing Webmaster Tools** (opcjonalnie, zalecane)  
   - [Bing Webmaster](https://www.bing.com/webmasters) → import z GSC lub ręczna weryfikacja.  
   - Dla meta `msvalidate.01` ustaw **`NEXT_PUBLIC_BING_SITE_VERIFICATION`**, redeploy.

4. **Testy techniczne**  
   - [Rich Results Test](https://search.google.com/test/rich-results) — wklej URL strony głównej (JSON-LD).  
   - Udostępnianie w social: [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/), [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) — sprawdź obraz i tytuł OG.  
   - Lokalnie: `npm run build && npm run start`, potem otwórz `view-source:` lub DevTools → Elements i zweryfikuj `<meta property="og:*">`, `<link rel="canonical">`, skrypt JSON-LD.

5. **Spójność danych**  
   W [`lib/site.ts`](lib/site.ts) utrzymuj aktualne **telefon, e-maile, logo** — są używane w JSON-LD i treściach.

6. **HTTPS i nagłówki**  
   Na Vercel HTTPS jest domyślny. Plik [`public/_headers`](public/_headers) jest pod Netlify; na Vercel rozważ odpowiedniki w `next.config` (`headers`) jeśli potrzebujesz tych samych polityk.

## Checklist: wydajność + dostępność

### Performance (Core Web Vitals)

- [ ] Obrazy są serwowane przez `next/image` (AVIF/WebP).
- [ ] Hero ma `priority`; pozostałe — lazy loading domyślnie.
- [ ] Loading screen preloaduje listę z `lib/content.ts` (`preloadImageUrls`) — utrzymuj ją zsynchronizowaną z użyciem na stronie.
- [ ] Na Vercel włącz kompresję i CDN (domyślnie).

### Accessibility

- [ ] Kontrast tekstu na szkle/gradientach — sprawdź w Lighthouse / axe.
- [ ] Nawigacja klawiaturą: focus ring (`focus-visible`), karuzela opinii (strzałki + wskaźniki).
- [ ] `aria-label` / `aria-pressed` / landmarki (`main`, `header`, `footer`).
- [ ] Skip link „Przejdź do treści” na stronie głównej.

## Struktura

- `app/` — layout, strona główna, `robots.ts`, `sitemap.ts`, `manifest.ts`, obrazy OG.
- `components/` — nawigacja, sekcje, UI, `components/seo/` (JSON-LD).
- `lib/` — copy PL/EN, `site.ts`, `seo.ts`, util.

## Licencja

Własność Baltic Ship Chandler (dostosuj według potrzeb).
