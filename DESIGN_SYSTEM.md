# YRD — Swiss Editorial Architecture Design System

> **100% Comprehensive Design System Specification**  
> **Brand & Architecture Style:** Swiss Editorial / International Typographic Style  
> **Core Principle:** Sharp structure, strict grid alignment, stark contrast, zero rounded corners (`0px`), and a single crimson accent color.

---

## 1. Architectural Philosophy & Principles

### 1.1 Design Philosophy
The YRD Design System is built upon the **International Typographic Style (Swiss Style)** adapted for modern high-end architectural web experiences. It prioritizes clarity, structural hierarchy, mathematical grid rhythm, and precise typography over decorative ornament.

### 1.2 Core Rules (Non-Negotiables)
1. **Zero Border Radius (`radius: 0px`)**: Every card, button, container, input, modal, and badge features strictly right-angled (`0px`) corners to reflect architectural precision.
2. **Single Accent Rule**: The palette employs strictly **one primary accent color** (`#c1272d` Crimson Red). Never introduce a secondary or third accent color.
3. **Hairline Precision**: Dividers and structural borders use crisp 1px solid lines (`--hairline: #111111`) to define layout regions like architectural blueprints.
4. **Editorial Typography**: Headings use **Archivo** for heavy structural weight and display impact; body text uses **Inter** for neutral, pristine readability.

---

## 2. Color Palette & Design Tokens

### 2.1 Brand & Surface Tokens

| Token Name | CSS Variable | Hex / Value | Usage & Description |
| :--- | :--- | :--- | :--- |
| **Paper** | `--paper` | `#ffffff` | Primary background, content cards, clean canvas |
| **Frame** | `--frame` | `#ededee` | Outer layout backdrop, structural frame, subtle container tint |
| **Ink** | `--ink` | `#111111` | Primary text, heavy headings, main 1px borders, primary buttons |
| **Ink Soft** | `--ink-soft` | `#555555` | Secondary copy, subheadings, muted descriptions |
| **Meta** | `--meta` | `#8a8a8a` | Metadata labels, project dates, serial numbers, captions |
| **Red Accent** | `--red` | `#c1272d` | Active nav indicators, primary CTA highlights, selection fill |
| **Red Menu** | `--red-menu` | `#cd4a45` | Mobile overlay menu accent & state highlights |
| **Hairline** | `--hairline` | `#111111` | Architectural 1px grid divider lines |

### 2.2 Shadcn Semantic Mapping

```css
:root {
  --radius: 0px;

  /* YRD Brand Tokens */
  --paper: #ffffff;
  --frame: #ededee;
  --ink: #111111;
  --ink-soft: #555555;
  --meta: #8a8a8a;
  --red: #c1272d;
  --red-menu: #cd4a45;
  --hairline: #111111;

  /* Mapped UI Tokens */
  --background: var(--paper);
  --foreground: var(--ink);
  --card: var(--paper);
  --card-foreground: var(--ink);
  --popover: var(--paper);
  --popover-foreground: var(--ink);
  --primary: var(--ink);
  --primary-foreground: var(--paper);
  --secondary: var(--frame);
  --secondary-foreground: var(--ink);
  --muted: var(--frame);
  --muted-foreground: var(--ink-soft);
  --accent: var(--red);
  --accent-foreground: var(--paper);
  --destructive: var(--red);
  --destructive-foreground: var(--paper);
  --border: var(--ink);
  --input: var(--ink);
  --ring: var(--ink);
}
```

---

## 3. Typography System

### 3.1 Font Families
- **Display Font (`--font-display`):** `Archivo`, `ui-sans-serif`, `system-ui`, `sans-serif`
- **Body Font (`--font-body`):** `Inter`, `ui-sans-serif`, `system-ui`, `sans-serif`

### 3.2 Typographic Hierarchy & Scale

| Style Level | Class / Utility | Font Family | Size / Leading | Weight / Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Title** | `text-5xl md:text-7xl font-display` | Archivo | `4.5rem / 1.0` | Heavy (`font-bold`), Uppercase | Main Landing & Section Headers |
| **Section H1** | `text-3xl md:text-4xl font-display` | Archivo | `2.25rem / 1.1` | Bold (`font-semibold`), Uppercase | Page titles, Featured projects |
| **Subsection H2**| `text-xl md:text-2xl font-display` | Archivo | `1.5rem / 1.2` | Medium (`font-medium`), Uppercase | Card headers, Spec categories |
| **Body Large** | `text-lg font-body` | Inter | `1.125rem / 1.6` | Regular (`font-normal`) | Lead intro paragraphs |
| **Body Base** | `text-base font-body` | Inter | `1.0rem / 1.5` | Regular (`font-normal`) | Main article body, descriptions |
| **Caption / Meta**| `text-xs md:text-sm font-body` | Inter | `0.875rem / 1.4` | Monospace/Tracking (`tracking-widest`), Uppercase | Metadata, dates, project stats |

---

## 4. Spacing, Layout & Grid System

### 4.1 Border Radius Token Table (Strictly 0px)
```css
--radius-sm: 0px;
--radius-md: 0px;
--radius-lg: 0px;
--radius-xl: 0px;
--radius-2xl: 0px;
--radius-3xl: 0px;
--radius-4xl: 0px;
```

### 4.2 Layout Grid & Framing
- **Outer Page Canvas:** Framed with `--frame` (`#ededee`) background.
- **Main Container:** Centered page body with solid `#111111` 1px border lines surrounding content modules.
- **Editorial Columns:** 12-column grid system for desktop layout, collapsing cleanly into single-column architectural stack on mobile.

---

## 5. UI Components & Patterns

### 5.1 Navigation Header (`SiteHeader`)
- **Structure:** Sticky top bar with 1px bottom border (`border-b border-ink`).
- **Brand Mark:** "YRD" bold display logo.
- **Navigation Links:** Horizontal list with red underline indicator (`bg-red`) for active route.
- **CTA Action:** Sharp rectangular button with invert hover effect (Black fill $\rightarrow$ Red hover fill).

### 5.2 Navigation Footer (`SiteFooter` & `CompactFooter`)
- **Rich Footer (4-Column):**
  - Col 1: Studio Identity & Tagline ("We think corporate / residential / commercial...")
  - Col 2: Navigation Links
  - Col 3: Practice Locations & Contact Info (Email, Phone, WhatsApp)
  - Col 4: Legal & Copyright
- **Compact Footer:** Single-line minimalist footer for dedicated utility pages (`/about`, `/contact`, `/estimate`).

### 5.3 Mobile Navigation (`MobileMenu` & `StickyMobileCTA`)
- **Mobile Menu:** Fullscreen architectural curtain menu with bold uppercase navigation links and red accent highlighting.
- **Sticky Mobile CTA:** Bottom fixed bar with quick contact and quote estimation triggers.

### 5.4 Project Cards & Image Galleries
- **Grid Layout:** High-resolution architectural photography paired with mono-spaced meta labels.
- **Hover State:** Subtle opacity transition + metadata highlight. Zero rounded corners on image frames.

---

## 6. Motion & Animations

### 6.1 Keyframes

#### Marquee Ticker (`@keyframes marquee`)
Continuous horizontal sliding ticker for client rosters, press mentions, and architectural awards.
```css
@keyframes marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
```

#### Hero Entrance (`@keyframes heroSlide`)
Editorial subtle lift and fade animation upon initial page load.
```css
@keyframes heroSlide {
  from { opacity: 0; transform: translateY(0.3em); }
  to { opacity: 1; transform: translateY(0); }
}
```

### 6.2 Text Selection Highlight
```css
::selection {
  background: var(--red); /* #c1272d */
  color: var(--paper);    /* #ffffff */
}
```

---

## 7. Code Implementation Guidelines

### 7.1 Class Naming & Utility Best Practices
- Always use utility classes mapped to CSS custom properties:
  - Font Display: `font-display`
  - Font Body: `font-body`
  - Structural Borders: `border border-ink` or `border-b border-ink`
  - Backgrounds: `bg-paper` or `bg-frame`
  - Accent Color: `text-red` or `bg-red`

---

*YRD Swiss Editorial Architecture — Official Design System Document*
