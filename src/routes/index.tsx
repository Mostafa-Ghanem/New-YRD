import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { submitLead } from "@/lib/lead";
import rayaAsset from "@/assets/raya.png.asset.json";
import lazurdeBrandAsset from "@/assets/lazurde.png.asset.json";
import lgAsset from "@/assets/lg.png.asset.json";
import airliquideImg from "@/assets/airliquide.webp.asset.json";
import anasiaImg from "@/assets/anasia.avif.asset.json";
import homzmartImg from "@/assets/homzmart.avif.asset.json";
import lgStoresImg from "@/assets/lg-stores.avif.asset.json";
import lazurdeImg from "@/assets/lazurde.avif.asset.json";
import privateMadinatyImg from "@/assets/private-madinaty.webp.asset.json";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileMenu } from "@/components/mobile-menu";
import { StickyMobileCTA } from "@/components/sticky-mobile-cta";
import { SITE_NAV_FULL, SITE_URL } from "@/lib/site-nav";

const HOME_LCP_IMG = airliquideImg.url;
const HOME_URL = `${SITE_URL}/`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "YRD — Turnkey Interior Design & Fit-Out, Cairo since 1996" },
      {
        name: "description",
        content:
          "Corporate, commercial and residential interiors — designed, built and delivered by one accountable team. 120,000+ m² across 15+ countries.",
      },
      { property: "og:title", content: "YRD — Turnkey Interior Design & Fit-Out" },
      {
        property: "og:description",
        content:
          "One team, one contract: interior design, MEP, fit-out and joinery — delivered on programme, from Cairo.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: HOME_URL },
      { property: "og:image", content: HOME_LCP_IMG },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "YRD — Turnkey Interior Design & Fit-Out" },
      { name: "twitter:image", content: HOME_LCP_IMG },
    ],
    links: [
      { rel: "canonical", href: HOME_URL },
      // Preload the LCP hero image so it starts downloading before the JS bundle parses.
      // `fetchpriority="high"` also matches the same attribute on the <img> tag below,
      // keeping the browser's priority hint consistent.
      {
        rel: "preload",
        as: "image",
        href: HOME_LCP_IMG,
        fetchpriority: "high",
      },
    ],
  }),
  component: Index,
});

/* ─────────────────────────  DATA  ───────────────────────── */

const PROJECTS = [
  {
    code: "Y-023",
    name: "Airliquide HQ",
    year: "2023",
    area: "1,350 m²",
    location: "Sodic Town · New Cairo",
    sector: "Corporate",
    result: "Delivered on programme · client since",
    img: "https://soft-build-whisper.lovable.app/__l5e/assets-v1/25fd5815-e7c1-4261-8e5f-786d74d393a1/airliquide.webp",
    col: 0,
  },
  {
    code: "Y-023b",
    name: "Digital Gov. Building",
    year: "2023",
    area: "3,500 m²",
    location: "Riyadh · KSA",
    sector: "Corporate",
    result: "Concept for Saudi digital gov. authority",
    img: "https://yr-d.com/wp-content/uploads/2024/03/1-tech-building-1.jpg",
    col: 1,
  },
  {
    code: "Y-022",
    name: "Anasia HQ",
    year: "2022",
    area: "1,100 m²",
    location: "Badr City",
    sector: "Corporate",
    result: "3 repeat contracts after handover",
    img: "https://soft-build-whisper.lovable.app/__l5e/assets-v1/449bee8a-f1bd-4114-9554-e46419bb74dd/anasia.avif",
    col: 2,
  },
  {
    code: "Y-019b",
    name: "Masria Office",
    year: "2019",
    area: "1,100 m²",
    location: "New Cairo",
    sector: "Corporate",
    result: "Turnkey office for Masria for Cards",
    img: "https://yr-d.com/wp-content/uploads/2025/03/3-MDP.avif",
    col: 0,
  },
  {
    code: "Y-021b",
    name: "El Helow HQ",
    year: "2021",
    area: "1,000 m²",
    location: "New Cairo",
    sector: "Corporate",
    result: "HQ delivered for El Helow Group",
    img: "https://yr-d.com/wp-content/uploads/2025/03/2-ELHELOW-OFFICE.avif",
    col: 1,
  },
  {
    code: "Y-022b",
    name: "El Sewedy Office",
    year: "2022",
    area: "1,600 m²",
    location: "6 October",
    sector: "Corporate",
    result: "Single-source responsibility across trades",
    img: "https://yr-d.com/wp-content/uploads/2025/03/4-ELSWEDY.avif",
    col: 2,
  },
  {
    code: "Y-022c",
    name: "CCC Office",
    year: "2022",
    area: "90 m²",
    location: "New Cairo",
    sector: "Corporate",
    result: "Compact office, fast turnaround",
    img: "https://yr-d.com/wp-content/uploads/2025/03/5-CCC.avif",
    col: 0,
  },
  {
    code: "Y-021",
    name: "Homzmart HQ",
    year: "2021",
    area: "1,650 m²",
    location: "Maadi Ring Road",
    sector: "Corporate",
    result: "Full fit-out in 22 weeks",
    img: "https://soft-build-whisper.lovable.app/__l5e/assets-v1/186e0e97-cd2d-4e8f-8d57-62e905fd5177/homzmart.avif",
    col: 1,
  },
  {
    code: "Y-017",
    name: "LG Stores",
    year: "2016–17",
    area: "Multiple",
    location: "Egypt · branches",
    sector: "Commercial",
    result: "Brand rollout across multiple stores",
    img: "https://soft-build-whisper.lovable.app/__l5e/assets-v1/7eff6c85-43a8-40e7-917f-6c71315216e0/lg-stores.avif",
    col: 2,
  },
  {
    code: "Y-022d",
    name: "L'azurde Stores",
    year: "2022",
    area: "70 m²",
    location: "New Cairo",
    sector: "Commercial",
    result: "Store opened on schedule for launch",
    img: "https://soft-build-whisper.lovable.app/__l5e/assets-v1/a5f67e42-4860-40cc-8926-de03ebaacde9/lazurde.avif",
    col: 0,
  },
  {
    code: "Y-021c",
    name: "Miss L Stores",
    year: "2021",
    area: "75 m²",
    location: "90 Mall · New Cairo",
    sector: "Commercial",
    result: "Boutique retail fit-out for Oro Egypt",
    img: "https://yr-d.com/wp-content/uploads/2025/03/9-MISS-L.avif",
    col: 1,
  },
  {
    code: "Y-025",
    name: "Private Home",
    year: "2025",
    area: "750 m²",
    location: "Madinaty · New Cairo",
    sector: "Residential",
    result: "Full turnkey residence delivered",
    img: "https://soft-build-whisper.lovable.app/__l5e/assets-v1/f1804b27-d84a-49b9-892e-d8a9536dc8f2/private-madinaty.webp",
    col: 2,
  },
  {
    code: "Y-023r",
    name: "Private Home · Lake West",
    year: "2023",
    area: "270 m²",
    location: "Zayed City",
    sector: "Residential",
    result: "Under construction",
    img: "https://yr-d.com/wp-content/uploads/2025/03/13-lakewest-.avif",
    col: 0,
  },
  {
    code: "Y-023j",
    name: "Private Home · Joulz",
    year: "2023",
    area: "370 m²",
    location: "6 October",
    sector: "Residential",
    result: "Under construction",
    img: "https://yr-d.com/wp-content/uploads/2025/03/14-joulz.avif",
    col: 1,
  },
  {
    code: "Y-024",
    name: "Apartment · El Maadi",
    year: "2024",
    area: "300 m²",
    location: "El Maadi · Cairo",
    sector: "Residential",
    result: "Under construction",
    img: "https://yr-d.com/wp-content/uploads/2025/03/15-ELMAADI.avif",
    col: 2,
  },
];

const CLIENTS: { name: string; logo: string }[] = [
  { name: "Raya", logo: rayaAsset.url },
  { name: "L'azurde", logo: lazurdeBrandAsset.url },
  { name: "LG", logo: lgAsset.url },
  { name: "Airliquide", logo: "https://yr-d.com/wp-content/uploads/2022/12/1-1-1.avif" },
  { name: "Anasia", logo: "https://yr-d.com/wp-content/uploads/2022/12/2-1-1.avif" },
  { name: "Elsewedy", logo: "https://yr-d.com/wp-content/uploads/2022/12/3-1-1.avif" },
  { name: "Homzmart", logo: "https://yr-d.com/wp-content/uploads/2022/12/4-1-1.avif" },
  { name: "CCC", logo: "https://yr-d.com/wp-content/uploads/2022/12/5-1-1.avif" },
  { name: "Masria", logo: "https://yr-d.com/wp-content/uploads/2022/12/6-1-1.avif" },
  { name: "El Helow", logo: "https://yr-d.com/wp-content/uploads/2022/12/7-1-1.avif" },
  { name: "Oro Egypt", logo: "https://yr-d.com/wp-content/uploads/2022/12/8-1-1.avif" },
  { name: "Miss L", logo: "https://yr-d.com/wp-content/uploads/2022/12/9-1-1.avif" },
  { name: "Via", logo: "https://yr-d.com/wp-content/uploads/2022/12/VIA_-1.avif" },
  { name: "Client 11", logo: "https://yr-d.com/wp-content/uploads/2022/12/10-1-1.avif" },
  { name: "Client 12", logo: "https://yr-d.com/wp-content/uploads/2022/12/11-1-1.avif" },
  { name: "Client 13", logo: "https://yr-d.com/wp-content/uploads/2022/12/12-1-1.avif" },
];

const SERVICES = [
  {
    title: "Interior design",
    outcome: "A signed concept your board can defend.",
    body: "Concept, space planning, material specification, lighting and drawings — reviewed to the level a facilities director can audit.",
    deliverables: ["Concept design", "Space planning", "Material boards", "Working drawings"],
  },
  {
    title: "Interior construction",
    outcome: "One accountable team from tender to handover.",
    body: "Programme, procurement, joinery, MEP coordination and on-site delivery. No coordination gap between the designer and the contractor.",
    deliverables: [
      "Fit-out & finishing",
      "MEP coordination",
      "Joinery & millwork",
      "Site management",
    ],
  },
  {
    title: "Furniture supplying",
    outcome: "Ready-to-use interiors on the day of handover.",
    body: "Sourcing and manufacturing of loose and fixed furniture — bespoke joinery, specified international brands, curtains, accessories.",
    deliverables: [
      "Bespoke joinery",
      "FF&E specification",
      "Imported brands",
      "Accessories & styling",
    ],
  },
];

const PROCESS = [
  {
    step: "01",
    title: "Design",
    body: "Brief, spatial studies, material direction. Signed concept before a single wall is drawn.",
    span: "2–6 weeks",
  },
  {
    step: "02",
    title: "Build",
    body: "Programme, procurement, site delivery. One accountable team from tender to snag-list.",
    span: "8–24 weeks",
  },
  {
    step: "03",
    title: "Furnish",
    body: "Loose furniture, joinery, art and accessories — installed, styled, handed over ready to use.",
    span: "2–4 weeks",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "YRD delivered our headquarters three weeks ahead of programme. One accountable team from concept to keys — we didn't chase a single trade ourselves.",
    author: "Head of Facilities",
    org: "Airliquide Egypt",
    metric: "1,350 m² · 3 weeks early",
  },
  {
    quote:
      "One signature covering designer and contractor is why we kept them on for three consecutive projects. Zero coordination overhead on our side.",
    author: "Chief Operating Officer",
    org: "Anasia",
    metric: "3 consecutive contracts",
  },
  {
    quote:
      "Retail rollouts across branches without a compromise in finish quality. Exactly what a brand rollout is supposed to feel like.",
    author: "Retail Director",
    org: "LG Egypt",
    metric: "6 stores · one programme",
  },
];

const FAQ = [
  {
    q: "How much does a typical project cost?",
    a: "Design fees are quoted on fixed scope after a briefing meeting — no hourly surprises. Construction runs on measured BOQ with open-book procurement, so you see every line item. A 1,000 m² corporate headquarters typically ranges $180–350k USD for fit-out, excluding FF&E.",
  },
  {
    q: "What happens if the project runs late?",
    a: "The programme is agreed in the contract with a defined snag period. We are on the hook for delays caused by our team — this is why single-source responsibility matters. Ask us for references on past delivery dates.",
  },
  {
    q: "Can I see comparable projects before signing?",
    a: "Yes. We arrange a walk-through of a delivered site of similar scale on request — usually within one week. It is the fastest way to judge finish quality and site behaviour before you commit.",
  },
  {
    q: "What is the smallest project you take?",
    a: "We regularly deliver 70–100 m² retail and boutique work (L'azurde, Miss L). Below 60 m² we usually decline unless it is part of a larger rollout.",
  },
  {
    q: "Do you work outside Egypt?",
    a: "Yes. We have delivered interiors in 15+ countries across Europe, the Gulf, and Africa. Site management is coordinated locally in-country with our senior team on regular site visits.",
  },
  {
    q: "How do I get a proposal?",
    a: "Send the brief through the form below. You'll get a scoped proposal and a programme within 2 working days — no obligation, no template.",
  },
];

const STAGGER = ["translate-y-0", "lg:translate-y-[110px]", "lg:translate-y-[40px]"];

/* ─────────────────────────  HOOKS  ───────────────────────── */

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, seen };
}

function useCountUp(target: number, active: boolean, duration = 1400) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, active, duration]);
  return value;
}

/* ─────────────────────────  COMPONENTS  ───────────────────────── */

function AnnouncementBar() {
  return (
    <div className="hidden items-center justify-between border-b border-[var(--hairline)] px-5 py-3 font-body text-[11px] uppercase tracking-[0.14em] text-[var(--meta)] sm:px-8 md:flex lg:px-20">
      <span>Free project review · Scoped proposal in 2 working days</span>
      <div className="flex gap-8">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[var(--ink)]"
        >
          WhatsApp +20 109 993 3371
        </a>
        <a href="mailto:quote@yr-d.com" className="hover:text-[var(--ink)]">
          quote@yr-d.com
        </a>
      </div>
    </div>
  );
}

const WHATSAPP_URL =
  "https://api.whatsapp.com/send?phone=201099933371&text=" +
  encodeURIComponent("Hello YRD, I'd like a quote for an interior project.");

function Hero() {
  return (
    <section className="px-5 pt-8 sm:px-8 sm:pt-12 lg:px-20 lg:pt-14" aria-labelledby="hero-title">
      <div className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] gap-x-2 gap-y-6 pb-8 sm:gap-8 lg:pb-10">
        <div className="col-span-12 md:col-span-7 lg:col-span-8">
          <p className="mb-5 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)] sm:mb-6">
            <span className="text-[var(--red)]">Design</span> / Build / Furnish · Cairo since 1996
          </p>

          <h1
            id="hero-title"
            className="max-w-[14ch] font-display text-[40px] font-bold leading-[0.98] tracking-[-0.035em] text-[var(--ink)] sm:text-[56px] md:text-[64px] lg:text-[88px]"
          >
            Interiors delivered on time, by one team.
          </h1>
        </div>

        <div className="col-span-12 flex flex-col justify-end gap-5 md:col-span-5 lg:col-span-4">
          <p className="max-w-[40ch] font-body text-[15px] leading-[1.6] text-[var(--ink-soft)] lg:text-[16px]">
            Corporate, retail and residential interiors — designed, built and furnished under one
            contract. No gap between the drawing and the site.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 bg-[var(--ink)] px-7 py-4 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--red)]"
            >
              <span>Get a free quote</span>
              <span aria-hidden className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-[var(--ink)] px-7 py-4 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] transition-colors hover:bg-[var(--frame)]"
            >
              WhatsApp us
            </a>
          </div>
          <p className="font-body text-[11px] uppercase tracking-[0.14em] text-[var(--meta)]">
            Scoped proposal in 2 working days · No obligation
          </p>
        </div>
      </div>

      <div className="aspect-[4/3] overflow-hidden bg-[var(--frame)] sm:aspect-[16/9] lg:aspect-[21/9]">
        <img
          src={HOME_LCP_IMG}
          alt="Airliquide HQ interior by YRD — New Cairo"
          width={1920}
          height={1080}
          className="block size-full object-cover"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="mt-4 flex flex-col justify-between gap-1 font-body text-[11px] uppercase tracking-[0.14em] text-[var(--meta)] md:flex-row">
        <span>
          Y-023 <span className="text-[var(--ink)]">Airliquide HQ</span> · Delivered 3 weeks early
        </span>
        <span>New Cairo · 1,350 m² · 2023</span>
      </div>

      <div className="mt-8 sm:mt-10">
        <ProofStrip />
      </div>
    </section>
  );
}

function ProofStat({
  target,
  suffix,
  label,
  active,
  accent,
  bordered,
}: {
  target: number;
  suffix: string;
  label: string;
  active: boolean;
  accent: boolean;
  bordered: boolean;
}) {
  const val = useCountUp(target, active);
  return (
    <div className={bordered ? "md:border-l md:border-[var(--hairline)] md:pl-6" : ""}>
      <div className="font-display text-[28px] font-bold leading-none tracking-[-0.03em] text-[var(--ink)] lg:text-[36px]">
        <span className={accent ? "text-[var(--red)]" : ""}>{val}</span>
        <span className="text-[var(--ink)]">{suffix}</span>
      </div>
      <div className="mt-2 font-body text-[11px] uppercase tracking-[0.14em] text-[var(--meta)]">
        {label}
      </div>
    </div>
  );
}

function ProofStrip() {
  const { ref, seen } = useReveal<HTMLDivElement>();
  const stats = [
    { n: 30, suffix: "", label: "Years in practice" },
    { n: 120, suffix: "k m²", label: "Delivered" },
    { n: 15, suffix: "+", label: "Countries" },
    { n: 60, suffix: "+", label: "Repeat clients" },
    { n: 2, suffix: " days", label: "Proposal turnaround" },
  ];
  return (
    <div
      ref={ref}
      className="relative grid grid-cols-2 gap-y-6 border-y border-[var(--hairline)] py-8 md:grid-cols-5 md:gap-x-6"
    >
      {stats.map((s, i) => (
        <ProofStat
          key={s.label}
          target={s.n}
          suffix={s.suffix}
          label={s.label}
          active={seen}
          accent={false}
          bordered={i > 0}
        />
      ))}
    </div>
  );
}

function ClientsMarquee() {
  const durationSec = Math.max(20, CLIENTS.length * 3.5);
  return (
    <section
      className="border-t border-[var(--hairline)] py-14 lg:py-20"
      aria-labelledby="clients-title"
    >
      <div className="mb-10 flex items-baseline justify-between px-5 sm:px-8 lg:px-20">
        <p
          id="clients-title"
          className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]"
        >
          <span className="text-[var(--red)]">◆</span>
          <span className="ml-3">Trusted by 60+ brands since 1996</span>
        </p>
        <p className="hidden font-body text-[11px] uppercase tracking-[0.14em] text-[var(--meta)] md:block">
          Confiding us
        </p>
      </div>
      <div
        className="group relative overflow-hidden border-y border-[var(--hairline)]"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div
          className="flex w-max group-hover:[animation-play-state:paused] motion-reduce:animate-none"
          style={{ animation: `marquee ${durationSec}s linear infinite` }}
        >
          {[...CLIENTS, ...CLIENTS].map((c, i) => (
            <div
              key={`${c.name}-${i}`}
              className="flex h-[110px] w-[160px] shrink-0 items-center justify-center px-4 sm:h-[130px] sm:w-[200px] sm:px-6 lg:w-[220px] lg:px-8"
            >
              <img
                src={c.logo}
                alt={c.name}
                loading="lazy"
                draggable={false}
                className="block h-auto max-h-[48px] w-auto max-w-full shrink-0 object-contain opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 sm:max-h-[60px]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProblemSolution() {
  return (
    <section className="border-t border-[var(--hairline)] px-5 py-14 sm:px-8 sm:py-20 lg:px-20 lg:py-24">
      <div className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] gap-x-2 gap-y-10 sm:gap-10">
        <p className="col-span-12 mb-4 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)] lg:col-span-3">
          <span className="text-[var(--red)]">◆</span>
          <span className="ml-3">Why us</span>
        </p>
        <div className="col-span-12 lg:col-span-9">
          <h2 className="font-display text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] text-[var(--ink)] sm:text-[32px] lg:text-[52px]">
            Most corporate interiors fail in the gap between the designer and the contractor.
            <span className="text-[var(--meta)]">
              {" "}
              We removed the gap — one signature, one accountable team, from concept to keys.
            </span>
          </h2>

          <div className="mt-16 grid grid-cols-1 gap-0 border-t border-[var(--hairline)] md:grid-cols-2">
            <div className="border-b border-[var(--hairline)] p-6 sm:p-8 md:border-b-0 md:border-r md:p-10">
              <div className="mb-6 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">
                Working with two vendors
              </div>
              <ul className="space-y-4 font-body text-[15px] leading-[1.55] text-[var(--ink-soft)]">
                {[
                  "Designer blames contractor. Contractor blames designer.",
                  "Change-orders on every joinery detail.",
                  "You become the project manager.",
                  "Handover delays average 4–8 weeks.",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <span
                      className="mt-[10px] block h-[1px] w-3 shrink-0 bg-[var(--meta)]"
                      aria-hidden
                    />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-[var(--ink)] p-6 text-white sm:p-8 md:p-10">
              <div className="mb-6 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--red-menu)]">
                Working with YRD
              </div>
              <ul className="space-y-4 font-body text-[15px] leading-[1.55] text-white/85">
                {[
                  "One team from concept sketch to snag-list.",
                  "Fixed-fee design. Open-book BOQ on construction.",
                  "Weekly programme reports — you stay informed, not involved.",
                  "60+ clients came back. Ask for their numbers.",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <span
                      className="mt-[10px] block h-[1px] w-3 shrink-0 bg-[var(--red)]"
                      aria-hidden
                    />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedCase() {
  return (
    <section className="border-t border-[var(--hairline)] px-5 py-14 sm:px-8 sm:py-20 lg:px-20 lg:py-24">
      <div className="mb-14 flex items-baseline justify-between">
        <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">
          <span className="text-[var(--red)]">◆</span>
          <span className="ml-3">Case study · Y-023</span>
        </p>
        <p className="hidden font-body text-[11px] uppercase tracking-[0.14em] text-[var(--red)] md:block">
          Delivered 3 weeks early
        </p>
      </div>

      <div className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] gap-x-2 gap-y-8 sm:gap-8">
        <div className="col-span-12 md:col-span-7">
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src="https://soft-build-whisper.lovable.app/__l5e/assets-v1/25fd5815-e7c1-4261-8e5f-786d74d393a1/airliquide.webp"
              alt="Airliquide HQ interior — full view"
              loading="lazy"
              className="size-full object-cover"
            />
          </div>
        </div>
        <div className="col-span-12 flex flex-col justify-between md:col-span-5 md:pl-8">
          <div>
            <h3 className="font-display text-[28px] font-bold leading-[1.0] tracking-[-0.03em] text-[var(--ink)] sm:text-[36px] lg:text-[56px]">
              Airliquide HQ.
            </h3>
            <p className="mt-6 max-w-[42ch] font-body text-[15px] leading-[1.65] text-[var(--ink-soft)]">
              A 1,350 m² corporate headquarters in Sodic Town, New Cairo. Boardroom, executive
              floor, and open-plan work environment — delivered under a single BOQ.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-[var(--hairline)] pt-8 font-body text-[12px]">
            <div>
              <dt className="uppercase tracking-[0.14em] text-[var(--meta)]">Programme</dt>
              <dd className="mt-2 font-display text-[20px] font-semibold text-[var(--red)] sm:text-[22px]">
                −3 weeks
              </dd>
              <dd className="mt-1 text-[var(--meta)]">vs. contracted date</dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.14em] text-[var(--meta)]">Trades</dt>
              <dd className="mt-2 font-display text-[20px] font-semibold text-[var(--ink)] sm:text-[22px]">
                1 signature
              </dd>
              <dd className="mt-1 text-[var(--meta)]">across 4 disciplines</dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.14em] text-[var(--meta)]">Area</dt>
              <dd className="mt-2 font-display text-[20px] font-semibold text-[var(--ink)] sm:text-[22px]">
                1,350 m²
              </dd>
              <dd className="mt-1 text-[var(--meta)]">turnkey fit-out</dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.14em] text-[var(--meta)]">Repeat</dt>
              <dd className="mt-2 font-display text-[20px] font-semibold text-[var(--ink)] sm:text-[22px]">
                Yes
              </dd>
              <dd className="mt-1 text-[var(--meta)]">phase 2 underway</dd>
            </div>
          </dl>

          <a
            href="#contact"
            className="group mt-10 inline-flex items-center gap-3 self-start bg-[var(--ink)] px-7 py-4 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--red)]"
          >
            <span>Request a similar walk-through</span>
            <span aria-hidden className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

// Curated best-of for the home page. Full archive lives on /corporate, /commercial, /residential.
const HOME_FEATURED_CODES = ["Y-023", "Y-022", "Y-021", "Y-017", "Y-022d", "Y-025"];
const HOME_FEATURED = HOME_FEATURED_CODES.map((code, i) => {
  const p = PROJECTS.find((x) => x.code === code);
  return p ? { ...p, col: (i % 3) as 0 | 1 | 2 } : null;
}).filter((p): p is NonNullable<typeof p> => p !== null);

function Work() {
  const [filter, setFilter] = useState<string>("All");
  const filters = ["All", "Corporate", "Commercial", "Residential"];
  const shown = filter === "All" ? HOME_FEATURED : HOME_FEATURED.filter((p) => p.sector === filter);
  return (
    <section
      id="work"
      className="border-t border-[var(--hairline)] px-5 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-24 lg:px-20 lg:pt-24 lg:pb-32"
    >
      <div className="mb-16 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <div>
          <p className="mb-6 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">
            <span className="text-[var(--red)]">◆</span>
            <span className="ml-3">Selected work · Each with a measurable outcome</span>
          </p>
          <h2 className="font-display text-[32px] font-bold leading-[1.0] tracking-[-0.03em] text-[var(--ink)] sm:text-[40px] lg:text-[72px]">
            Delivered, not rendered.
          </h2>
        </div>
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter projects"
        >
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              role="tab"
              aria-selected={filter === f}
              className={`border px-4 py-2 font-body text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                filter === f
                  ? "border-[var(--ink)] bg-[var(--ink)] text-white"
                  : "border-[var(--hairline)] text-[var(--ink)] hover:border-[var(--red)] hover:text-[var(--red)]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-y-16 md:grid-cols-2 md:gap-x-6 lg:grid-cols-3 lg:gap-x-9">
        {shown.map((p, i) => (
          <figure key={p.code} className={`group ${STAGGER[p.col]} m-0`}>
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src={p.img}
                alt={`${p.code} ${p.name} — ${p.location}`}
                loading={i < 3 ? "eager" : "lazy"}
                fetchPriority={i < 3 ? "high" : "auto"}
                className="block size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              {/* Desktop hover overlay */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden translate-y-full bg-[var(--ink)] p-5 text-white transition-transform duration-500 ease-out group-hover:translate-y-0 md:block">
                <div className="font-body text-[11px] uppercase tracking-[0.14em] text-[var(--red-menu)]">
                  Outcome
                </div>
                <div className="mt-1 font-display text-[14px] leading-[1.3] text-white">
                  {p.result}
                </div>
              </div>
            </div>
            <figcaption className="mt-5 flex items-baseline justify-between gap-4">
              <div>
                <div className="font-display text-[18px] font-semibold text-[var(--ink)] lg:text-[22px]">
                  <span className="text-[var(--meta)]">{p.code}</span> {p.name}
                </div>
                <div className="mt-1 font-body text-[11px] uppercase tracking-[0.14em] text-[var(--meta)]">
                  {p.sector} · {p.year}
                </div>
              </div>
              <div className="text-right font-body text-[11px] lg:text-[12px]">
                <span className="text-[var(--meta)]">{p.area}</span>{" "}
                <span className="font-medium text-[var(--ink)]">{p.location}</span>
              </div>
            </figcaption>
            {/* Mobile: outcome always visible (no hover on touch) */}
            <p className="mt-2 border-l-2 border-[var(--red)] pl-3 font-body text-[12px] leading-[1.45] text-[var(--ink-soft)] md:hidden">
              {p.result}
            </p>
          </figure>
        ))}
      </div>

      <div className="mt-24 flex flex-wrap items-center gap-8">
        <a
          href="/corporate"
          className="font-body text-[13px] font-semibold uppercase tracking-[0.12em] text-[var(--ink)] underline decoration-[var(--ink)] decoration-1 underline-offset-[6px] hover:decoration-[var(--red)]"
        >
          See all {PROJECTS.length}+ projects →
        </a>
        <span className="font-body text-[11px] uppercase tracking-[0.14em] text-[var(--meta)]">
          Corporate · Commercial · Residential
        </span>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section
      id="process"
      className="border-t border-[var(--hairline)] px-5 py-14 sm:px-8 sm:py-20 lg:px-20 lg:py-24"
    >
      <div className="mb-16 grid [grid-template-columns:repeat(12,minmax(0,1fr))] gap-x-2 gap-y-8 sm:gap-8">
        <p className="col-span-12 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)] lg:col-span-3">
          <span className="text-[var(--red)]">◆</span>
          <span className="ml-3">How we work</span>
        </p>
        <h2 className="col-span-12 font-display text-[28px] font-bold leading-[1.0] tracking-[-0.03em] text-[var(--ink)] sm:text-[36px] lg:col-span-9 lg:text-[64px]">
          Three phases,
          <br />
          one signature.
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-0 border-t border-[var(--hairline)] md:grid-cols-3">
        {PROCESS.map((p, i) => (
          <div
            key={p.step}
            className={`group flex flex-col gap-6 border-b border-[var(--hairline)] p-6 sm:p-10 transition-colors hover:bg-[var(--frame)]/40 md:border-b-0 ${
              i > 0 ? "md:border-l md:border-[var(--hairline)]" : ""
            }`}
          >
            <div className="flex items-baseline justify-between">
              <span className="font-display text-[48px] font-bold leading-none tracking-[-0.03em] text-[var(--red)] sm:text-[64px]">
                {p.step}
              </span>
              <span className="font-body text-[11px] uppercase tracking-[0.14em] text-[var(--meta)]">
                {p.span}
              </span>
            </div>
            <div className="font-display text-[26px] font-semibold text-[var(--ink)]">
              {p.title}
            </div>
            <p className="max-w-[36ch] font-body text-[14px] leading-[1.65] text-[var(--ink-soft)]">
              {p.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section
      id="services"
      className="border-t border-[var(--hairline)] px-5 py-14 sm:px-8 sm:py-20 lg:px-20 lg:py-24"
    >
      <p className="mb-10 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">
        <span className="text-[var(--red)]">◆</span>
        <span className="ml-3">Practice</span>
      </p>
      <div className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] gap-x-2 gap-y-10 sm:gap-10">
        <h2 className="col-span-12 font-display text-[32px] font-bold leading-[1.0] tracking-[-0.03em] text-[var(--ink)] sm:text-[40px] md:col-span-5 md:text-[52px] lg:col-span-5 lg:text-[64px]">
          Three disciplines.
          <br />
          One studio.
        </h2>
        <div className="col-span-12 md:col-span-7">
          {SERVICES.map((s, i) => (
            <div
              key={s.title}
              className={`grid grid-cols-12 gap-6 py-10 ${
                i === 0 ? "border-t border-[var(--hairline)]" : ""
              } border-b border-[var(--hairline)]`}
            >
              <div className="col-span-12 md:col-span-4">
                <div className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">
                  0{i + 1}
                </div>
                <div className="mt-2 font-display text-[20px] font-semibold text-[var(--ink)] sm:text-[22px]">
                  {s.title}
                </div>
                <div className="mt-3 font-body text-[13px] leading-[1.5] text-[var(--red)]">
                  {s.outcome}
                </div>
              </div>
              <div className="col-span-12 md:col-span-8">
                <p className="max-w-[60ch] font-body text-[15px] leading-[1.65] text-[var(--ink-soft)] lg:text-[16px]">
                  {s.body}
                </p>
                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-body text-[11px] uppercase tracking-[0.14em] text-[var(--ink)]">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-2">
                      <span className="inline-block h-[6px] w-[6px] bg-[var(--red)]" aria-hidden />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="border-t border-[var(--hairline)] bg-[var(--ink)] px-5 py-14 text-white sm:px-8 sm:py-20 lg:px-20 lg:py-24">
      <div className="mb-14 flex items-baseline justify-between">
        <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--red-menu)]">
          <span className="text-[var(--red)]">◆</span>
          <span className="ml-3">Voices from the site</span>
        </p>
        <p className="hidden font-body text-[11px] uppercase tracking-[0.14em] text-white/60 md:block">
          Measurable outcomes
        </p>
      </div>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <figure key={t.author} className="flex flex-col gap-6 border-t border-white/20 pt-8">
            <div className="font-body text-[11px] uppercase tracking-[0.14em] text-[var(--red-menu)]">
              {t.metric}
            </div>
            <blockquote className="font-display text-[18px] leading-[1.35] tracking-[-0.01em] text-white sm:text-[20px] lg:text-[22px]">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-auto font-body text-[11px] uppercase tracking-[0.14em]">
              <div className="text-white">{t.author}</div>
              <div className="text-white/60">{t.org}</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="border-t border-[var(--hairline)] px-5 py-14 sm:px-8 sm:py-20 lg:px-20 lg:py-24">
      <div className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] gap-x-2 gap-y-10 sm:gap-10">
        <div className="col-span-12 md:col-span-5 lg:col-span-4">
          <p className="mb-8 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">
            <span className="text-[var(--red)]">◆</span>
            <span className="ml-3">Before you commit</span>
          </p>
          <h2 className="font-display text-[28px] font-bold leading-[1.0] tracking-[-0.03em] text-[var(--ink)] sm:text-[36px] lg:text-[56px]">
            The questions clients actually ask.
          </h2>
          <p className="mt-6 max-w-[38ch] font-body text-[14px] leading-[1.6] text-[var(--ink-soft)]">
            Still have doubts? Send the brief — the proposal is scoped, fixed-fee, and yours to keep
            whether you sign or not.
          </p>
        </div>
        <div className="col-span-12 md:col-span-7 lg:col-span-8">
          <div className="border-t border-[var(--hairline)]">
            {FAQ.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} className="border-b border-[var(--hairline)]">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="font-display text-[18px] font-semibold text-[var(--ink)] lg:text-[22px]">
                      {f.q}
                    </span>
                    <span
                      className={`font-body text-[22px] leading-none transition-transform ${
                        isOpen ? "rotate-45 text-[var(--red)]" : "text-[var(--ink)]"
                      }`}
                      aria-hidden
                    >
                      +
                    </span>
                  </button>
                  <div
                    className={`grid overflow-hidden transition-all duration-300 ${
                      isOpen ? "grid-rows-[1fr] pb-8" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="min-h-0">
                      <p className="max-w-[60ch] font-body text-[15px] leading-[1.65] text-[var(--ink-soft)]">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function openLeadEmail(email: string, form: HTMLFormElement) {
  const formValues = new FormData(form);
  const body = [
    `Email: ${email}`,
    `Name: ${String(formValues.get("name") || "—")}`,
    `Phone: ${String(formValues.get("phone") || "—")}`,
    `Company: ${String(formValues.get("company") || "—")}`,
    `Location: ${String(formValues.get("location") || "—")}`,
    `Area: ${String(formValues.get("area") || "—")}`,
    `Project type: ${String(formValues.get("type") || "—")}`,
    "",
    String(formValues.get("brief") || "(no additional notes)"),
  ].join("\n");

  window.location.href = `mailto:quote@yr-d.com?subject=${encodeURIComponent(
    "New project brief — YRD",
  )}&body=${encodeURIComponent(body)}`;
}

function LeadForm() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [email, setEmail] = useState("");
  const [sentViaSheets, setSentViaSheets] = useState(false);

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[var(--hairline)] bg-[var(--ink)] px-5 py-14 text-white sm:px-8 sm:py-20 lg:px-20 lg:py-24"
    >
      {/* huge red word backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-[-40px] select-none font-display text-[110px] font-bold leading-none tracking-[-0.05em] text-white/[0.04] sm:text-[180px] lg:text-[280px]"
      >
        QUOTE.
      </div>

      <div className="relative grid [grid-template-columns:repeat(12,minmax(0,1fr))] gap-x-2 gap-y-10 sm:gap-10">
        <div className="col-span-12 md:col-span-5">
          <p className="mb-8 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--red-menu)]">
            <span className="text-[var(--red)]">◆</span>
            <span className="ml-3">Start a project · No obligation</span>
          </p>
          <h2 className="font-display text-[32px] font-bold leading-[0.95] tracking-[-0.035em] text-white sm:text-[44px] lg:text-[80px]">
            Get a scoped proposal in 2 working days.
          </h2>
          <p className="mt-8 max-w-[40ch] font-body text-[15px] leading-[1.65] text-white/70">
            Send the brief. You'll get a scoped programme, a fixed-fee design quote and reference
            projects. Yours to keep whether you sign or not.
          </p>

          <ul className="mt-10 space-y-3 border-t border-white/20 pt-8 font-body text-[13px] text-white/85">
            {[
              "Reply within 2 working days",
              "Fixed-fee design · Open-book BOQ",
              "Free walk-through of a delivered project",
              "No sales calls · No templates",
            ].map((r) => (
              <li key={r} className="flex items-center gap-3">
                <span className="inline-block h-[6px] w-[6px] bg-[var(--red)]" aria-hidden />
                {r}
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-12 md:col-span-7 md:pl-10 lg:pl-16">
          {step === 3 ? (
            <div className="border border-white/30 bg-white/[0.03] p-6 sm:p-10 lg:p-14">
              <div className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--red-menu)]">
                Received
              </div>
              <div className="mt-4 font-display text-[32px] font-bold leading-[1.05] tracking-[-0.02em] lg:text-[44px]">
                {sentViaSheets ? "Brief received." : "Your email draft is ready."}
              </div>
              <p className="mt-4 max-w-[46ch] font-body text-[14px] leading-[1.6] text-white/70">
                {sentViaSheets
                  ? "Thank you. A YRD project lead will contact you within 2 working days with a scoped proposal."
                  : "Your brief was prepared for quote@yr-d.com. Send the email from your mail app and we'll reply within 2 working days."}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#work"
                  className="border border-white/40 px-6 py-3 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white hover:border-[var(--red)] hover:text-[var(--red-menu)]"
                >
                  Recent work →
                </a>
                <a
                  href="https://drive.google.com/uc?export=download&id=1AVHF1B9R6Ma1wfX9_o8y1E-1mekmdDkv"
                  className="bg-white px-6 py-3 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] hover:bg-[var(--red)] hover:text-white"
                >
                  Download profile PDF ↓
                </a>
              </div>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (step === 1) {
                  // Capture the email now so an abandoned step 2 is still a lead.
                  submitLead("site-home-step1", { email }).catch(() => {});
                  setStep(2);
                  return;
                }
                const form = e.currentTarget;
                const v = new FormData(form);
                const get = (k: string) => String(v.get(k) || "");
                submitLead("site-home", {
                  email,
                  name: get("name"),
                  phone: get("phone"),
                  company: get("company"),
                  location: get("location"),
                  area: get("area"),
                  projectType: get("type"),
                  message: get("brief"),
                })
                  .then((sent) => {
                    if (!sent) openLeadEmail(email, form);
                    setSentViaSheets(sent);
                  })
                  .catch(() => openLeadEmail(email, form));
                setStep(3);
              }}
              className="border border-white/20 bg-white/[0.03] p-6 sm:p-8 lg:p-12"
            >
              <div className="mb-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-body text-[10px] uppercase tracking-[0.12em] text-white/60 sm:gap-4 sm:text-[11px] sm:tracking-[0.14em]">
                <span className={step >= 1 ? "text-[var(--red-menu)]" : ""}>01 · Email</span>
                <span className="hidden h-[1px] w-8 bg-white/30 sm:block" />
                <span className={step >= 2 ? "text-[var(--red-menu)]" : ""}>02 · Brief</span>
                <span className="hidden h-[1px] w-8 bg-white/30 sm:block" />
                <span className={step >= 3 ? "text-[var(--red-menu)]" : ""}>03 · Sent</span>
              </div>

              {step === 1 ? (
                <div className="flex flex-col gap-6">
                  <label htmlFor="lead-email" className="block">
                    <span className="mb-3 block font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
                      Work email
                    </span>
                    <input
                      id="lead-email"
                      name="email"
                      required
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full border-0 border-b border-white bg-transparent py-3 font-body text-[16px] text-white placeholder:text-white/40 focus:border-b-2 focus:border-[var(--red)] focus:outline-none sm:text-[18px] lg:text-[22px]"
                    />
                  </label>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <p className="font-body text-[11px] uppercase tracking-[0.14em] text-white/60">
                      One field. 8 seconds. No sales call.
                    </p>
                    <button
                      type="submit"
                      className="group inline-flex items-center gap-2 bg-[var(--red)] px-6 py-3.5 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-[var(--ink)] sm:px-8 sm:py-4 sm:text-[12px]"
                    >
                      <span>Continue →</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  <input type="hidden" name="email" value={email} />
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {[
                      { label: "Name", type: "text", ph: "Your name", name: "name" },
                      {
                        label: "Phone / WhatsApp",
                        type: "tel",
                        ph: "+20 10 0000 0000",
                        name: "phone",
                      },
                      { label: "Company", type: "text", ph: "Company", name: "company" },
                      { label: "Location", type: "text", ph: "City, country", name: "location" },
                      { label: "Area (m²)", type: "text", ph: "Approx.", name: "area" },
                    ].map((f) => (
                      <label key={f.label} htmlFor={`f-${f.name}`} className="block">
                        <span className="mb-3 block font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
                          {f.label}
                        </span>
                        <input
                          id={`f-${f.name}`}
                          name={f.name}
                          type={f.type}
                          autoComplete={
                            f.name === "name"
                              ? "name"
                              : f.name === "phone"
                                ? "tel"
                                : f.name === "company"
                                  ? "organization"
                                  : "off"
                          }
                          placeholder={f.ph}
                          className="w-full border-0 border-b border-white bg-transparent py-3 font-body text-[15px] text-white placeholder:text-white/40 focus:border-b-2 focus:border-[var(--red)] focus:outline-none"
                        />
                      </label>
                    ))}
                  </div>
                  <div>
                    <span className="mb-3 block font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
                      Project type
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {["Corporate", "Commercial", "Residential", "Not sure"].map((t) => (
                        <label key={t} className="cursor-pointer">
                          <input type="radio" name="type" value={t} className="peer sr-only" />
                          <span className="block border border-white/30 px-4 py-2 font-body text-[11px] uppercase tracking-[0.14em] text-white peer-checked:border-[var(--red)] peer-checked:bg-[var(--red)]">
                            {t}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <label htmlFor="f-brief" className="block">
                    <span className="mb-3 block font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
                      Brief (optional)
                    </span>
                    <textarea
                      id="f-brief"
                      name="brief"
                      rows={3}
                      placeholder="Scope, timing, anything unusual"
                      className="w-full resize-none border-0 border-b border-white bg-transparent py-3 font-body text-[15px] text-white placeholder:text-white/40 focus:border-b-2 focus:border-[var(--red)] focus:outline-none"
                    />
                  </label>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <p className="font-body text-[11px] uppercase tracking-[0.14em] text-white/60">
                      Sending as <span className="text-white">{email || "your email"}</span>
                    </p>
                    <button
                      type="submit"
                      className="group inline-flex items-center gap-2 bg-[var(--red)] px-6 py-3.5 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-[var(--ink)] sm:px-8 sm:py-4 sm:text-[12px]"
                    >
                      <span>Send the brief →</span>
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────  PAGE  ───────────────────────── */

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--frame)] p-2 pb-24 sm:p-4 md:p-8 md:pb-8 lg:p-10">
      <div className="mx-auto max-w-[1360px] overflow-x-clip bg-[var(--paper)]">
        <AnnouncementBar />
        <SiteHeader tagline="Cairo since 1996" />
        <main>
          <Hero />
          <ClientsMarquee />
          <ProblemSolution />
          <FeaturedCase />
          <Work />
          <Process />
          <Services />
          <Testimonials />
          <FaqSection />
          <LeadForm />
        </main>
        <SiteFooter
          id="studio"
          tagline="corporate"
          projectLinks={[
            { label: "Corporate", href: "/corporate" },
            { label: "Commercial", href: "/commercial" },
            { label: "Residential", href: "/residential" },
            { label: "Services", href: "#services" },
            { label: "Contact", href: "#contact" },
          ]}
        />
      </div>
    </div>
  );
}
