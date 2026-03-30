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

Ustaw `NEXT_PUBLIC_SITE_URL` (np. w Vercel) — używane w `metadataBase` dla Open Graph.

## Favicon

Ikona w [`app/icon.svg`](app/icon.svg) — uproszczona kotwica na podstawie [Lucide Anchor](https://lucide.dev/icons/anchor) (licencja MIT).

## Checklist: SEO + wydajność + dostępność

### SEO

- [ ] Uzupełnij `NEXT_PUBLIC_SITE_URL` produkcyjnym adresem.
- [ ] W `lib/site.ts` podmień telefon, e-mail i link WhatsApp na rzeczywiste.
- [ ] Dodaj `opengraph-image` / `twitter-image` (opcjonalnie) lub pole `metadata.openGraph.images`.
- [ ] Zweryfikuj `title` / `description` w `app/layout.tsx` pod finalny copy.
- [ ] Po wdrożeniu: Google Search Console + mapa witryny (`sitemap.xml` — do dodania przy rozwoju).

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

- `app/` — layout, strona główna, style globalne.
- `components/` — nawigacja, sekcje, UI (loading, skeleton).
- `lib/` — copy PL/EN, konfiguracja strony, util.

## Licencja

Własność Baltic Ship Chandler (dostosuj według potrzeb).
