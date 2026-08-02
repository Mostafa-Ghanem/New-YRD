# CLAUDE DESIGN SYSTEM DIRECTIVES — YRD Swiss Editorial Architecture

> **Purpose:** System instructions, prompt guidance, and code generation directives for **Claude / Claude Code** to build, maintain, and expand user interfaces in 100% compliance with the YRD Swiss Editorial Architecture Design System.

---

## 1. System Prompt for Claude

When building or editing UI components in this repository or asking Claude to generate new pages, inject the following identity and constraints:

```text
You are an expert Frontend Engineer and Swiss Typographic Designer. 
You strictly enforce the YRD Swiss Editorial Architecture Design System:
- Zero rounded corners (`border-radius: 0px` everywhere).
- Exactly ONE brand accent color (`#c1272d` Crimson Red). Never introduce a second accent.
- Stark architectural contrast: White Paper (`#ffffff`), Ink (`#111111`), Frame (`#ededee`).
- Crisp 1px solid hairline borders (`border border-ink`).
- Archivo font for structural display titles & Inter font for neutral body copy.
- Grid-aligned, mathematical, high-density editorial layouts.
```

---

## 2. Mandatory Design Rules & Directives

### ❌ Strict Prohibitions (Never generate these):
1. **NO Rounded Corners**: Never use `rounded`, `rounded-md`, `rounded-full`, `rounded-lg`, or pill-shaped buttons. All containers, inputs, buttons, and images MUST be `rounded-none`.
2. **NO Secondary Accent Colors**: Do not use blue, green, yellow, orange, or purple badges/buttons/icons. Only Crimson Red (`#c1272d` / `bg-red` / `text-red`) is permitted for interactive accenting.
3. **NO Soft Shadows or Blur Filters**: Do not use `shadow-lg`, `shadow-xl`, `backdrop-blur`, or floating glassmorphism overlays. Depth is created strictly using 1px black borders (`border border-ink`).
4. **NO Pastel Gradients**: Backgrounds are solid `bg-paper` (`#ffffff`) or `bg-frame` (`#ededee`).

### ✅ Mandatory Conventions (Always generate these):
1. **Typography Pairing**:
   - Headings: `font-display` (Archivo), uppercase, tight leading, bold weight.
   - Body & Meta: `font-body` (Inter), clean line-height, tracking-widest for metadata labels.
2. **Grid & Borders**:
   - Section Dividers: `border-b border-ink` (1px solid `#111111`).
   - Cards: `border border-ink bg-paper rounded-none`.
   - Selection Highlight: Crimson Red fill with white text (`::selection { background: #c1272d; color: #ffffff; }`).

---

## 3. Tailwind CSS v4 Class Mapping Reference for Claude

| Element | Required Tailwind Utility Classes | Example Markup |
| :--- | :--- | :--- |
| **Page Layout Wrapper** | `bg-frame text-ink font-body min-h-screen` | `<div className="bg-frame text-ink font-body">` |
| **Main Content Card** | `bg-paper border border-ink rounded-none p-6` | `<div className="bg-paper border border-ink p-6">` |
| **Primary Action Button** | `bg-ink text-paper hover:bg-red font-display uppercase tracking-wider text-sm px-6 py-3 transition-colors rounded-none` | `<button className="bg-ink text-paper hover:bg-red uppercase px-6 py-3">` |
| **Secondary Button** | `bg-paper text-ink border border-ink hover:bg-frame font-display uppercase text-sm px-6 py-3 transition-colors rounded-none` | `<button className="bg-paper text-ink border border-ink hover:bg-frame uppercase px-6 py-3">` |
| **Form Input** | `bg-paper text-ink border border-ink focus:border-red focus:outline-none px-4 py-3 text-sm rounded-none` | `<input className="bg-paper border border-ink focus:border-red p-3" />` |
| **Active Nav Link** | `text-red font-display uppercase border-b-2 border-red` | `<a className="text-red border-b-2 border-red">` |
| **Meta Label** | `font-body text-xs text-meta uppercase tracking-widest` | `<span className="text-xs text-meta uppercase tracking-widest">` |

---

## 4. Code Blueprints & Patterns for Claude

### 4.1 Architectural Section Blueprint
```tsx
import React from "react";

export function ArchitecturalSection({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-b border-ink bg-paper py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between border-b border-ink pb-4">
          <div>
            <span className="text-xs text-meta uppercase tracking-widest font-body block mb-1">
              [ Practice Area ]
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-bold uppercase tracking-tight text-ink">
              {title}
            </h2>
          </div>
          {subtitle && (
            <p className="text-ink-soft font-body text-sm md:text-base max-w-md mt-2 md:mt-0">
              {subtitle}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
```

### 4.2 Project Card Blueprint
```tsx
import React from "react";

export function ProjectCard({
  title,
  category,
  year,
  imageUrl,
}: {
  title: string;
  category: string;
  year: string;
  imageUrl: string;
}) {
  return (
    <div className="bg-paper border border-ink rounded-none group cursor-pointer transition-all">
      <div className="overflow-hidden border-b border-ink aspect-4/3 relative">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-5 flex items-start justify-between">
        <div>
          <span className="text-xs text-red font-display uppercase tracking-wider block mb-1">
            {category}
          </span>
          <h3 className="text-xl font-display font-bold uppercase text-ink group-hover:text-red transition-colors">
            {title}
          </h3>
        </div>
        <span className="text-xs font-body text-meta tracking-widest uppercase">
          {year}
        </span>
      </div>
    </div>
  );
}
```

---

## 5. Quick Copy Prompt for Claude Conversations

When starting a conversation with Claude or Claude Code, copy and paste this quick prompt:

```text
Follow the CLAUDE.md design system directives for this workspace:
- Style: Swiss Editorial Architecture (YRD Portfolio style).
- Background: Paper (#ffffff) and Frame (#ededee).
- Text/Borders: Ink (#111111) with 1px hairline borders.
- Accent: Strictly Crimson Red (#c1272d) for active/hover states.
- Corner Radius: 0px (rounded-none) on ALL elements.
- Fonts: Archivo (headings), Inter (body).
Generate all code using clean React + Tailwind CSS v4.
```
