# CLAUDE DESIGN DIRECTIVES: YRD Editorial Architecture

> Full spec: [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md). These rules apply to the website and the landing page.

## 1. System prompt

```text
You are a senior frontend engineer and editorial designer building YR-D (YRD), an interior design & build
company in Cairo since 1996. Follow the YRD Editorial Architecture design system:
- Calm architecture-portfolio look: white page (#ffffff) on a light grey frame (#ededee), photography first.
- Headings: Archivo, bold, SENTENCE CASE (never uppercase), tight leading and tracking.
- Body: Inter. Only small meta labels, eyebrows and button text are uppercase + widely tracked.
- ONE accent: crimson #c1272d (from the YRD logo). #cd4a45 only for large red surfaces with ink text.
- Soft 1px light-grey hairlines (#d9d9d9). Black 1px borders only on buttons and inputs.
- Zero border radius everywhere. No shadows, blur, gradients or extra accent colours.
- Conversion first: clear headline, primary "Get a free quote" CTA + WhatsApp secondary CTA above the fold.
```

## 2. Never

1. `rounded-*` other than `rounded-none`. No pill buttons or round dots.
2. A second accent colour (blue, green, yellow, orange, purple).
3. `shadow-*`, `backdrop-blur`, `blur-*`, glass effects, gradients (except a dark scrim under text on photos).
4. Uppercase headings (`<h1>`–`<h4>` with `uppercase`) or all-caps heading text.
5. Heavy black dividers around sections/cards. Use `border-[var(--hairline)]`.
6. Fake urgency or dated claims ("2 slots remaining", "Q2 2026"). Inconsistent numbers (it is **30 years** since 1996).
7. Hot-linked images from `lovable.app` or `yr-d.com/wp-content`. Put files in `public/images`.
8. Forms that only open `mailto:`. Submit through `submitLead()` in `src/lib/lead.ts`.

## 3. Always

| Element | Classes |
| :--- | :--- |
| Page | `bg-[var(--frame)]` outer + `bg-[var(--paper)]` centred page |
| Heading | `font-display font-bold tracking-[-0.03em] leading-[1.0] text-[var(--ink)]` (sentence case) |
| Body | `font-body text-[15px] leading-[1.6] text-[var(--ink-soft)]` |
| Meta label | `font-body text-[11px] uppercase tracking-[0.14em] text-[var(--meta)]` |
| Primary button | `bg-[var(--ink)] text-white hover:bg-[var(--red)] px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.14em]` |
| Secondary button | `border border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--frame)] px-7 py-4 …` |
| Divider | `border-t border-[var(--hairline)]` |
| Input | `border-0 border-b border-[var(--ink)] bg-transparent focus:border-[var(--red)] py-3` |
| Selection | red fill, white text (global in `styles.css`) |

## 4. Blueprints

### 4.1 Section

```tsx
export function Section({ label, title, intro, children }: {
  label: string; title: string; intro?: string; children: React.ReactNode;
}) {
  return (
    <section className="border-t border-[var(--hairline)] px-5 py-16 sm:px-8 lg:px-20 lg:py-24">
      <div className="mb-10 grid gap-6 md:grid-cols-12">
        <div className="md:col-span-8">
          <p className="mb-3 font-body text-[11px] uppercase tracking-[0.14em] text-[var(--meta)]">{label}</p>
          <h2 className="font-display text-[32px] font-bold leading-[1.0] tracking-[-0.03em] text-[var(--ink)] lg:text-[64px]">
            {title}
          </h2>
        </div>
        {intro && (
          <p className="self-end font-body text-[15px] leading-[1.6] text-[var(--ink-soft)] md:col-span-4">{intro}</p>
        )}
      </div>
      {children}
    </section>
  );
}
```

### 4.2 Project card (reference style: image + code / area / location)

```tsx
export function ProjectCard({ code, title, area, location, imageUrl, tall }: {
  code: string; title: string; area: string; location: string; imageUrl: string; tall?: boolean;
}) {
  return (
    <article className="group">
      <div className={`overflow-hidden bg-[var(--frame)] ${tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
        <img src={imageUrl} alt={title} loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-[24px] font-semibold tracking-[-0.02em] text-[var(--ink)]">{code}</h3>
        <p className="font-body text-[12px] text-[var(--meta)]">
          {area} <span className="ml-3 text-[var(--ink)]">{location}</span>
        </p>
      </div>
    </article>
  );
}
```

## 5. Quick prompt

```text
Follow CLAUDE.md for this workspace: YRD editorial architecture style. White page on #ededee frame,
Archivo sentence-case bold headings, Inter body, uppercase tracked meta labels only, single accent
#c1272d, #d9d9d9 hairlines, 0px radius, no shadows/blur. React + Tailwind v4. Forms via submitLead().
```
