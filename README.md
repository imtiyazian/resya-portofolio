# Resya Zahrani Yulian — Personal Portfolio

A bespoke, English-language portfolio for a finance, accounting, and auditing professional. Built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and Lucide Icons.

## Run locally

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validate and deploy

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

Deploy as a standard Next.js application on Vercel or a Node.js host. Set `NEXT_PUBLIC_SITE_URL` to the actual public origin, for example your chosen HTTPS domain, **before building**. `.env.example` documents this variable. Canonical URLs, sitemap entries, and absolute social preview URLs derive from it. Vercel's `VERCEL_PROJECT_PRODUCTION_URL` is used as a fallback when available. No fictional production domain has been configured.

The homepage is prerendered. Fonts are self-hosted through `next/font`, the supplied portrait is an optimized local WebP served through `next/image`, and motion respects reduced-motion preferences. The portfolio remains readable when JavaScript is unavailable.

## Editing content

| File | Purpose |
| --- | --- |
| `src/content/portfolio.ts` | Reviewed public professional information and optional assets |
| `src/content/drafts.ts` | Server-only, unpublished working notes and unconfirmed responsibilities |
| `src/components/sections/` | Independently maintainable page sections |
| `src/app/globals.css` | Visual tokens, responsive layouts, light/dark themes, print styling |
| `public/images/portrait-placeholder.svg` | Original, explicitly labelled portrait placeholder |
| `public/images/resya-portrait.webp` | Optimized, cropped copy of the supplied graduation portrait |

### Replace the portrait

The current portrait uses `GAMBAR/PROFILE.jpeg`, cropped to frame the face and upper body, and optimized as `public/images/resya-portrait.webp`. The original photograph is preserved. Natural photo colors are retained in both themes.

To replace it, place an approved WebP, AVIF, or JPEG portrait in `public/images/`, ideally at least 720 × 860 pixels, and update `portrait` in `portfolio.ts`:

```ts
portrait: {
  src: "/images/resya-portrait.webp",
  alt: "Graduation portrait of Resya Zahrani Yulian",
},
```

The placeholder label automatically disappears. Images are cropped with `object-fit: cover`; adjust `.portrait-image` object positioning if needed. Use local assets unless a remote image host is explicitly configured in `next.config.ts`.

### Enable the CV and email

Place the approved PDF at `public/resya-zahrani-yulian-cv.pdf`. Set:

```ts
cv: {
  href: "/resya-zahrani-yulian-cv.pdf",
  filename: "Resya-Zahrani-Yulian-CV.pdf",
},
```

The Download CV button renders only when this configuration is present. Verify that the configured file actually exists. Add the approved address to `email` to enable the email link. Both are currently `null`, so neither creates an empty or misleading public link.

### Company and university logos

The supplied university, Natural Farm, and KAP logos from `GAMBAR/` are used in the education and professional experience cards. Optimized WebP copies live in `public/images/logos/`; the original files are preserved. Their paths are configured in `portfolio.ts`. White logo backgrounds preserve legibility in both themes.

### Organizational experience

The `organizations` array in `portfolio.ts` contains the three supplied roles and periods, displayed in a dedicated Organizations section and navigation item. The entries retain the organizations' official names and their association with Universitas Budi Luhur.

### Review workflow

1. Keep proposed employment details and competencies in `drafts.ts`.
2. Confirm the information with the portfolio owner.
3. Move only the approved entries into `portfolio.ts`.
4. Run validation and rebuild.

`drafts.ts` is protected with `server-only` and is not imported by public components. Its working notes are not sent to the browser. Do not add a public draft API or serialize the drafts into page props.

The Natural Farm employment period is **May 2025 — November 2026**, as confirmed by the owner. Both job entries have empty public responsibility arrays. Confirmed responsibilities can be added later without changing the component. `additionalCompetencies` supports reviewed software and technical skill groups; empty groups are not displayed.

## Verified publication

The publication's title, subtitle, both authors, online publication date, volume, issue, pages, DOI, and official landing page have been cross-checked against:

- [Official journal landing page](https://scientivapress.org/index.php/jumia/article/view/3819)
- [Crossref publisher-deposited metadata](https://api.crossref.org/works/10.55606/jumia.v3i2.3819)

**Original title:** Pengaruh Keputusan Pendanaan, Profitabilitas, Solvabilitas dan Ukuran Perusahaan terhadap Nilai Perusahaan: (Studi Empiris pada Perusahaan Manufaktur Sektor Industri yang Terdaftar di Bursa Efek Indonesia periode 2019-2023)

**Authors:** Resya Zahrani Yulian; Desy Anggraeni.  
**Online publication date:** March 15, 2025.  
**Journal:** Jurnal Mutiara Ilmu Akuntansi, 3(2), 109–131. The issue is labelled April 2025; this is distinct from the online publication date.  
**DOI:** `10.55606/jumia.v3i2.3819`.

The public card uses an English research topic and a clearly labelled English translation of the full title. The original title is retained in the centralized data. The Read Publication link points to the active official journal site because the DOI resolver was still redirecting to the former, non-resolving publisher domain when checked.

## Information still to confirm or provide

- The actual responsibilities for both roles. Suggested duties remain unpublished.
- Approved CV and optional professional email address.
- Any accounting software, Excel proficiency, technical competencies, or certifications to add.
- Education dates, GPA, or academic awards only if the owner wants to provide and publish them. None have been invented.

LinkedIn restricts automated profile access; employment and education details therefore follow the supplied brief. No achievements, performance metrics, clients, phone numbers, personal addresses, or additional qualifications have been inferred.

## Accessibility and behavior

- Sticky section navigation with active indicators, skip link, semantic headings, and keyboard focus states.
- Mobile navigation supports Escape, focus containment, and background scroll locking.
- Native, keyboard-operable disclosure controls for career and research details.
- Persistent light/dark selection with a light default.
- Subtle reveal animations and a reduced-motion fallback.
- Responsive layouts, optimized professional portrait with a placeholder fallback, and print styles.
- Metadata, generated Open Graph/Twitter images, favicon, Person structured data, robots, and domain-aware sitemap.
- Automatic browser-current copyright year, including after a static build crosses into a new year.
