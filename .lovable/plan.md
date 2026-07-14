## Goal

The Header, Footer, NAV array, and MobileMenu are copy-pasted across 7 route files — around ~600 lines of duplication. Extract them into reusable components without changing the current visual behaviour of any page.

## What's duplicated today

| Piece | Files affected |
| --- | --- |
| `NAV` array (Corporate → Contact) | 7 route files |
| `Header` (2 variants: with/without mobile menu) | 7 files |
| `Footer` (2 variants: rich 4-column / compact one-liner) | 7 files |
| `MobileMenu` | 4 files (index, corporate, commercial, residential) |
| `StickyMobileCTA` | 4 files |
| Studio contact strings (email, phone, WhatsApp URL) | 5 files |

## New shared modules

```text
src/
  lib/
    site-nav.ts            ← NAV array + CONTACTS constants
  components/
    site-header.tsx        ← <SiteHeader/> with variant props
    site-footer.tsx        ← <SiteFooter/> (rich) + <CompactFooter/>
    mobile-menu.tsx        ← <MobileMenu/>
    sticky-mobile-cta.tsx  ← <StickyMobileCTA/>
```

## Component API

**`<SiteHeader />`**
- `activeLabel?: string` — highlights matching NAV item (red underline).
- `tagline?: string` — the small "we think corporate/residential/…" line.
- `cta?: { label: string; href: string; external?: boolean }` — right-side button (Estimate / WhatsApp / Contact).
- `onMenuOpen?: () => void` — when provided, renders hamburger and enables scrolled shadow.
- `scrolled?: boolean` — parent-owned scroll state for the border-color transition.

**`<SiteFooter />`** (rich)
- `tagline?: string` — the "We think X" text in the bottom row.

**`<CompactFooter />`** — no props; used by `/estimate`, `/about`, `/contact`.

**`<MobileMenu />`**
- `open`, `onClose`, `activeLabel?`.

## Rules that keep behaviour identical

1. No visual class changes — copy the current markup byte-for-byte into the component, then parameterise only the pieces that already differ.
2. Keep the two header variants intact: routes that currently have no mobile menu (`/about`, `/contact`, `/estimate`, `/services`) simply don't pass `onMenuOpen`.
3. Keep the two footer variants intact — do NOT collapse the compact/rich footers into one component with a mode prop.
4. Each route keeps its own scroll listener where it already exists; only the JSX moves.

## Files to change

| File | Change |
| --- | --- |
| `src/lib/site-nav.ts` (new) | Export `SITE_NAV`, `CONTACTS`. |
| `src/components/site-header.tsx` (new) | Header component with props above. |
| `src/components/site-footer.tsx` (new) | `SiteFooter` + `CompactFooter`. |
| `src/components/mobile-menu.tsx` (new) | Extracted MobileMenu. |
| `src/components/sticky-mobile-cta.tsx` (new) | Extracted sticky CTA. |
| `src/routes/index.tsx` | Delete inline Header/Footer/MobileMenu/StickyMobileCTA/NAV; import shared ones. |
| `src/routes/corporate.index.tsx` | Same. |
| `src/routes/commercial.index.tsx` | Same. |
| `src/routes/residential.index.tsx` | Same. |
| `src/routes/about.tsx` | Import `<SiteHeader/>`, `<CompactFooter/>`. |
| `src/routes/contact.tsx` | Same (Header uses WhatsApp CTA). |
| `src/routes/estimate.tsx` | Same. |
| `src/routes/services.tsx` | Same. |

## Explicitly NOT in scope

- `ProjectDetail` (already isolated in `src/components/project-detail.tsx`).
- Per-page hero sections, project grids, and copy blocks — those are page-specific and should stay in their route file.
- Any styling, colour, or layout change.

## Verification

- `bunx tsgo --noEmit` must pass.
- `bun run build` must succeed with the same asset count and no new bundle warnings.
- Visually verify `/`, `/about`, `/contact`, `/estimate`, `/corporate`, `/commercial`, `/residential` render an identical header and footer to the current preview.
