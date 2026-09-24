# YRD: Editorial Architecture Design System

> **Brand:** YR-D (YRD), interior design & build, Cairo since 1996. Tagline: *we think corporate*.
> **Style reference:** a calm, editorial architecture portfolio: white page on a light grey frame, large
> sentence-case titles, photography at full width, small uppercase meta labels, one red accent.
> **Applies to:** the website (`New-YRD`) and the interior landing page (`yrd-interior-landing`).

---

## 1. Principles

1. **Photography first.** Images carry the page. Big, uncropped by UI chrome, no overlays except where text must sit on an image.
2. **Sentence-case titles.** Headings are bold, tight and written in sentence case ("Interiors delivered on time.", "Tesla House"). Never uppercase a heading.
3. **Uppercase only for meta.** Eyebrows, labels, project codes, stats captions and button text are small, uppercase and widely tracked.
4. **Soft hairlines.** Dividers are 1px light grey (`--hairline: #d9d9d9`). Black 1px borders are reserved for buttons and focused form fields.
5. **One accent.** Crimson red `#c1272d` is the only accent (from the YRD logo). The softer `#cd4a45` is used only for large red surfaces (mobile menu, final CTA band) with ink text.
6. **Zero radius.** Every card, button, input, image and badge is square (`0px`).
7. **No decoration.** No soft shadows, blur/glass effects, gradients, pastel badges or secondary accent colours.

---

## 2. Tokens

| Token | Variable | Value | Use |
| :--- | :--- | :--- | :--- |
| Paper | `--paper` | `#ffffff` | Page and card background |
| Frame | `--frame` | `#ededee` | Outer backdrop around the page, image placeholders, subtle fills |
| Ink | `--ink` | `#111111` | Text, primary buttons, dark sections |
| Ink soft | `--ink-soft` | `#555555` | Body copy, descriptions |
| Meta | `--meta` | `#8a8a8a` | Labels, dates, captions, project codes |
| Hairline | `--hairline` | `#d9d9d9` | 1px dividers and card borders |
| Red | `--red` | `#c1272d` | Active nav, hover, key numbers, selection |
| Red menu | `--red-menu` | `#cd4a45` | Large red surfaces with ink text; red text on dark backgrounds |

Shadcn mapping: `--border` = `--hairline`, `--input` / `--ring` / `--primary` = `--ink`, `--accent` = `--red`.

Logo: `public/images/yrd-logo.webp` (grey mark + "YRD" + red "we think corporate"). Do not recolour it and
do not repeat "we think corporate" as text next to it.

---

## 3. Typography

| Role | Font | Style |
| :--- | :--- | :--- |
| Display / headings | Archivo, 600–800 | Sentence case, `leading-[0.95–1.05]`, `tracking-[-0.03em]` |
| Body | Inter, 400–500 | 15–16px, `leading-[1.6]`, colour `--ink-soft` |
| Meta / labels / buttons | Inter, 600 | 10–12px, uppercase, `tracking-[0.14em]`, colour `--meta` (labels) or `--ink` |
| Big numbers | Archivo, 700 | e.g. "60k+" stats; red only for one highlighted figure |

Hero title scale: `text-[40px] sm:text-[56px] md:text-[64px] lg:text-[88px]`, max ~14ch.

---

## 4. Layout

- **Frame:** `bg-frame` canvas with a centred `bg-paper` page (`max-w-[1360px]`), padding `p-2 sm:p-4 md:p-8 lg:p-10`.
- **Gutters:** `px-5 sm:px-8 lg:px-20`.
- **Grid:** 12 columns on desktop; titles left (7–8 cols), supporting copy + CTA right (4–5 cols).
- **Project grid:** 3 staggered columns (puzzle), each card = image + row with code (`Y-023`), area (`1,350 m²`) and location.
- **Project detail:** meta label → big title left, pull-quote right → full-bleed image.

---

## 5. Components

| Component | Classes |
| :--- | :--- |
| Primary button | `bg-ink text-paper hover:bg-red px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.14em]` |
| Secondary button | `border border-ink text-ink hover:bg-frame px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.14em]` |
| Input | `bg-transparent border-0 border-b border-ink focus:border-red py-3 text-[15px]` |
| Card | `bg-paper border border-hairline` (or no border, image + caption only) |
| Divider | `border-t border-hairline` |
| Meta label | `text-[11px] uppercase tracking-[0.14em] text-meta` |
| Active nav | `text-ink` + 2px red underline |
| Mobile menu | Full-screen `bg-red-menu`, large sentence-case links in ink with arrows (↗ → ↘), thin ink dividers |

---

## 6. Conversion (CRO) rules

- **Above the fold** must show: what YRD does (headline), for whom (sub-copy), a primary CTA
  ("Get a free quote") and WhatsApp as the secondary CTA, plus one line of risk reversal
  ("Scoped proposal in 2 working days · No obligation"). The hero image should begin above the fold.
- No fake scarcity or dated claims ("2 slots left", "Q2 2026"). Numbers must agree everywhere:
  **since 1996 = 30 years**, 60+ repeat clients, 120k m², 15+ countries.
- Forms: phone/WhatsApp is required, email second. All forms post to Google Sheets through
  `src/lib/lead.ts` (site) or `SHEETS_ENDPOINT` (landing). See `integrations/google-sheets/README.md`.
- Sticky mobile bar: primary quote CTA + WhatsApp.

---

## 7. Motion

- `marquee` for client logos (pauses on hover, disabled with `prefers-reduced-motion`).
- `heroSlide` for a subtle entrance only. Never rotate or swap words in headlines.
- Image hover: at most `scale-[1.02–1.05]`, 500ms+.

## 8. Assets

All images live in `public/images` (site) or `assets/` (landing). Never hot-link the Lovable CDN or the
old WordPress uploads. Run `node scripts/localize-images.mjs` (or the *Localize images* GitHub Action)
after adding remote URLs.
