import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import yrdLogo from "@/assets/yrd-logo.webp.asset.json";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SiteShell } from "@/components/site-shell";
import { SITE_NAV_LEAN, SITE_URL } from "@/lib/site-nav";

const BASE = SITE_URL;
const PAGE_URL = `${BASE}/about`;

/* Hero + editorial imagery pulled from yr-d.com media library */
const IMG = {
  hero: "https://yr-d.com/wp-content/uploads/2025/03/1-Air-Liquide-01.webp",
  aboutOne: "https://yr-d.com/wp-content/uploads/2022/12/about-us-1-6-1.avif",
  mission: "https://yr-d.com/wp-content/uploads/2022/12/About-Us-2-5-1.avif",
  vision: "https://yr-d.com/wp-content/uploads/2022/12/About-Us-3-3-1.avif",
  values: "https://yr-d.com/wp-content/uploads/2022/12/About-Us-4-3-1.avif",
  studio1: "https://yr-d.com/wp-content/uploads/2025/03/1-ANASIA.avif",
  studio2: "https://yr-d.com/wp-content/uploads/2025/03/4-ELSWEDY.avif",
  studio3: "https://yr-d.com/wp-content/uploads/2025/03/6-HOMZMART.avif",
  studio4: "https://yr-d.com/wp-content/uploads/2025/03/8-LAZURDE-MADINTY.avif",
  studio5: "https://yr-d.com/wp-content/uploads/2025/03/7-LG.avif",
  whyAreas: "https://yr-d.com/wp-content/uploads/2022/12/11-3.avif",
  whyCreative: "https://yr-d.com/wp-content/uploads/2022/12/2-6-1.avif",
  whyCost: "https://yr-d.com/wp-content/uploads/2022/12/3-4-1.avif",
  whyTime: "https://yr-d.com/wp-content/uploads/2022/12/4-5-1.avif",
};

const SUCCESS_FACTORS = [
  {
    t: "Best use of areas",
    d: "Whatever the gap between your requirements and the project's space, we meet the brief through our activity-design approach — defining the perfect footprint for each activity, avoiding wasted space, and making the most of every square metre.",
    img: "https://yr-d.com/wp-content/uploads/2022/12/11-3.avif",
  },
  {
    t: "Creative solutions",
    d: "When client requirements conflict with the available space, we think outside the box. Linking the company's identity and trademark to the interior design is one of the ways we add creativity — turning constraints into distinctive brand-driven spaces.",
    img: "https://yr-d.com/wp-content/uploads/2022/12/2-6-1.avif",
  },
  {
    t: "Cost-effective designs",
    d: "A distinct, functional design on a limited budget is what separates a talented designer from a professional one. We discuss the budget upfront, watch every deviation, and use high-quality materials and clever ideas to hit beauty and function within the defined frame.",
    img: "https://yr-d.com/wp-content/uploads/2022/12/3-4-1.avif",
  },
  {
    t: "Limited time frame",
    d: "We believe time is money. Before commencement we plan every phase — design, implementation, furniture supply — mapping parallel and sequential works to define the critical path, then track progress step by step to guarantee on-time hand-over.",
    img: "https://yr-d.com/wp-content/uploads/2022/12/4-5-1.avif",
  },
];

const CLIENT_LOGOS = [
  "https://yr-d.com/wp-content/uploads/2022/12/1-1-1.avif",
  "https://yr-d.com/wp-content/uploads/2022/12/2-1-1.avif",
  "https://yr-d.com/wp-content/uploads/2022/12/3-1-1.avif",
  "https://yr-d.com/wp-content/uploads/2022/12/4-1-1.avif",
  "https://yr-d.com/wp-content/uploads/2022/12/5-1-1.avif",
  "https://yr-d.com/wp-content/uploads/2022/12/6-1-1.avif",
  "https://yr-d.com/wp-content/uploads/2022/12/7-1-1.avif",
  "https://yr-d.com/wp-content/uploads/2022/12/8-1-1.avif",
  "https://yr-d.com/wp-content/uploads/2022/12/9-1-1.avif",
  "https://yr-d.com/wp-content/uploads/2022/12/VIA_-1.avif",
  "https://yr-d.com/wp-content/uploads/2022/12/10-1-1.avif",
  "https://yr-d.com/wp-content/uploads/2022/12/11-1-1.avif",
  "https://yr-d.com/wp-content/uploads/2022/12/12-1-1.avif",
];

const VALUES = [
  {
    t: "Customer stratification",
    d: "Every design and delivery decision starts with the client's functional and aesthetic brief.",
  },
  {
    t: "Talented staff",
    d: "Our people are the studio — architects and engineers with three decades of accumulated craft.",
  },
  {
    t: "Ambition",
    d: "We challenge the ordinary on every project and raise the bar for what a fit-out can be.",
  },
  {
    t: "Passion",
    d: "We love what we build — and that shows in the small details visible at handover.",
  },
  {
    t: "Understanding",
    d: "We listen first. We learn the business, the culture, the way people work, then we draw.",
  },
  {
    t: "Professionalism",
    d: "Clear contracts. Committed programmes. One accountable team from design to keys.",
  },
  {
    t: "Teamworking",
    d: "One integrated team across design, construction and supply — no coordination gap.",
  },
  {
    t: "Continuous development",
    d: "We invest in knowledge, tools and supplier relationships to stay ahead every year.",
  },
];

const STATS = [
  { n: 1996, l: "Founded in Cairo", suffix: "" },
  { n: 30, l: "Years of experience", suffix: "+" },
  { n: 60, l: "Repeat clients", suffix: "+" },
  { n: 15, l: "Countries delivered", suffix: "+" },
];

const TEAM = [
  {
    role: "Design leadership",
    desc: "Architects and interior designers leading concept, spatial studies and material specification.",
  },
  {
    role: "Project management",
    desc: "Project managers and site engineers accountable for programme, procurement and quality.",
  },
  {
    role: "MEP engineering",
    desc: "In-house electrical, HVAC, plumbing and fire-fighting design — no consultant/contractor gap.",
  },
  {
    role: "Furniture & supply",
    desc: "Bespoke joinery, imported and locally sourced furniture, curtains, accessories and art.",
  },
];

const MILESTONES = [
  {
    y: "1996",
    t: "Founded in Cairo as an interior design studio focused on corporate offices.",
    img: IMG.aboutOne,
  },
  {
    y: "2005–2015",
    t: "Expansion into retail and commercial — brand roll-outs for international names across Egypt.",
    img: IMG.studio5,
  },
  {
    y: "2016–2020",
    t: "Shift to a turnkey model: design, construction and furniture supply under one contract.",
    img: IMG.studio4,
  },
  {
    y: "2021–2024",
    t: "Flagship HQ projects (Airliquide, Anasia, El Sewedy, Homzmart) and international expansion.",
    img: IMG.hero,
  },
  {
    y: "Today",
    t: "60+ repeat clients and projects delivered in 15+ countries across Europe, the Gulf and Africa.",
    img: IMG.studio3,
  },
];

const DIFFERENTIATORS = [
  {
    t: "Single-source responsibility",
    d: "One contract, one team, from concept to keys — no coordination gap between consultant and contractor.",
  },
  {
    t: "Delivered on programme",
    d: "Since 1996 we've refined planning and site management. Flagship projects handed over ahead of schedule.",
  },
  {
    t: "Curated supplier network",
    d: "Long-standing relationships with the best suppliers and trades — consistent quality, on-time supply.",
  },
  {
    t: "International footprint",
    d: "15+ countries delivered, with local site management and close oversight from the senior team in Cairo.",
  },
  {
    t: "Budget transparency",
    d: "Open-book procurement and detailed BOQs — you see every line item before you sign.",
  },
  {
    t: "In-house MEP",
    d: "Electrical, HVAC and plumbing engineered under the same roof as the design — coordination is built in.",
  },
];

/* ─── HOOKS ─── */
function useReveal<T extends HTMLElement>(threshold = 0.15) {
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
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, seen };
}

function useCountUp(target: number, active: boolean, duration = 1600) {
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

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About YRD — Interior Design & Build Studio in Cairo Since 1996" },
      {
        name: "description",
        content:
          "YRD is a Cairo-based interior design, fit-out and furniture supply studio founded in 1996. Our mission, vision, values, team and achievements across 15+ countries.",
      },
      { property: "og:title", content: "About YRD — Cairo Interior Studio Since 1996" },
      {
        property: "og:description",
        content:
          "Design, build and furnish under one contract since 1996 — 60+ repeat clients, 15+ countries, one accountable team from concept to keys.",
      },
      { property: "og:image", content: IMG.aboutOne },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "About YRD" },
      { name: "twitter:image", content: IMG.aboutOne },
    ],
    links: [
      { rel: "canonical", href: PAGE_URL },
      // Preload the LCP hero image so it starts fetching alongside the HTML.
      { rel: "preload", as: "image", href: IMG.hero, fetchpriority: "high" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "YRD — Yasser Ragab Design",
          url: PAGE_URL,
          logo: `${BASE}${yrdLogo.url}`,
          foundingDate: "1996",
          foundingLocation: { "@type": "Place", name: "Cairo, Egypt" },
          description:
            "YRD is a Cairo-based interior design & build studio operating since 1996, delivering turnkey corporate, commercial and residential interiors.",
          areaServed: ["Egypt", "MENA", "Europe", "Africa"],
          sameAs: ["https://yr-d.com"],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: BASE },
            { "@type": "ListItem", position: 2, name: "About", item: PAGE_URL },
          ],
        }),
      },
    ],
  }),
  component: About,
});

/* ─── COMPONENTS ─── */

/* Header + Footer now come from shared components. */

function Hero() {
  const { ref, seen } = useReveal<HTMLDivElement>();
  return (
    <section
      ref={ref}
      className="relative overflow-hidden px-5 pt-10 pb-16 sm:px-8 lg:px-20 lg:pt-16 lg:pb-24"
      aria-labelledby="about-h1"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(var(--ink) 1px, transparent 1px), linear-gradient(90deg, var(--ink) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <div className="relative grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div
          className={`lg:col-span-7 transition-all duration-1000 ${seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
        >
          <p className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">
            <span className="inline-block h-[1px] w-8 bg-[var(--red)]" aria-hidden />
            About YRD · Cairo studio · Est. 1996
          </p>
          <h1
            id="about-h1"
            className="font-display font-bold leading-[0.92] tracking-[-0.035em] text-[44px] sm:text-[64px] lg:text-[104px]"
          >
            A design &amp; build
            <br />
            interior studio
            <br />
            <span className="text-[var(--red)]">since 1996.</span>
          </h1>
          <p className="mt-8 max-w-[58ch] text-[16px] leading-[1.75] text-[var(--ink-soft)] lg:text-[18px]">
            <strong className="text-[var(--ink)]">YRD</strong> designs, builds and furnishes
            corporate, commercial and residential interiors — in Cairo, and in fifteen more
            countries. Thirty years of practice, one accountable team, and a single obsession:
            meeting our clients' functional requirements in a beautiful and simple manner.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="/#contact"
              className="group inline-flex items-center gap-2 bg-[var(--ink)] px-6 py-4 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--red)]"
            >
              Start a project
              <span aria-hidden className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 border border-[var(--ink)] px-6 py-4 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-white"
            >
              Services →
            </Link>
          </div>
        </div>
        <div
          className={`lg:col-span-5 transition-all duration-1000 delay-200 ${seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
        >
          <figure className="relative aspect-[4/5] overflow-hidden bg-[var(--ink)]/5">
            <img
              src={IMG.hero}
              alt="YRD delivered interior — Airliquide HQ, New Cairo"
              width={1600}
              height={2000}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-[1200ms] hover:scale-[1.04]"
            />
            <figcaption className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-5 font-body text-[11px] uppercase tracking-[0.14em] text-white">
              <span>Y-023 · Airliquide HQ</span>
              <span>New Cairo · 1,350 m²</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function StatItem({
  n,
  l,
  suffix,
  active,
}: {
  n: number;
  l: string;
  suffix: string;
  active: boolean;
}) {
  const v = useCountUp(n, active);
  return (
    <div className="border-l border-[var(--hairline)] pl-5 first:border-l-0 first:pl-0 sm:pl-6">
      <dt className="font-display text-[40px] font-bold leading-none tracking-tight text-[var(--ink)] lg:text-[64px]">
        {v}
        <span className="text-[var(--red)]">{suffix}</span>
      </dt>
      <dd className="mt-3 font-body text-[11px] uppercase tracking-[0.14em] text-[var(--meta)]">
        {l}
      </dd>
    </div>
  );
}

function StatsBand() {
  const { ref, seen } = useReveal<HTMLDivElement>();
  return (
    <section
      ref={ref}
      className="border-y border-[var(--hairline)] bg-[var(--frame)] px-5 py-12 sm:px-8 lg:px-20 lg:py-14"
    >
      <dl className="grid grid-cols-2 gap-y-8 sm:grid-cols-4">
        {STATS.map((s) => (
          <StatItem key={s.l} n={s.n} l={s.l} suffix={s.suffix} active={seen} />
        ))}
      </dl>
    </section>
  );
}

function StorySection() {
  const { ref, seen } = useReveal<HTMLDivElement>();
  return (
    <section
      ref={ref}
      className="border-b border-[var(--hairline)] px-5 py-16 sm:px-8 lg:px-20 lg:py-24"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">
            01 · The studio
          </p>
          <h2 className="mt-3 font-display text-[34px] font-bold leading-[1.05] tracking-tight lg:text-[52px]">
            Interiors that meet the brief — and outlast it.
          </h2>
        </div>
        <div className="lg:col-span-8">
          <div
            className={`grid gap-6 sm:grid-cols-2 transition-all duration-1000 ${seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
          >
            <figure className="overflow-hidden aspect-[4/5]">
              <img
                src={IMG.aboutOne}
                alt="YRD studio work — designed interior"
                className="h-full w-full object-cover transition-transform duration-[1200ms] hover:scale-[1.05]"
                loading="lazy"
              />
            </figure>
            <div className="flex flex-col justify-end gap-6">
              <figure className="overflow-hidden aspect-[4/5]">
                <img
                  src={IMG.studio1}
                  alt="YRD delivered interior — Anasia HQ"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] hover:scale-[1.05]"
                  loading="lazy"
                />
              </figure>
            </div>
          </div>
          <p className="mt-10 max-w-[60ch] text-[16px] leading-[1.85] text-[var(--ink-soft)] lg:text-[17px]">
            YRD was established in Cairo in 1996 by a group of Egyptian architects and designers
            with a clear vision: to deliver an integrated interior service that closes the
            traditional gap between consultant and contractor. We started with corporate offices for
            local companies, then expanded through the following decades into retail, hospitality
            and premium residential.
          </p>
          <p className="mt-4 max-w-[60ch] text-[16px] leading-[1.85] text-[var(--ink-soft)] lg:text-[17px]">
            Today the studio operates as one integrated team — designers, engineers, project
            managers, joiners and suppliers — under a single contract from first sketch to signed
            handover.
          </p>
        </div>
      </div>
    </section>
  );
}

function MissionVision() {
  return (
    <section className="grid border-b border-[var(--hairline)] lg:grid-cols-2">
      <div className="relative flex flex-col justify-between overflow-hidden bg-[var(--ink)] px-5 py-14 text-white sm:px-8 lg:min-h-[560px] lg:px-16 lg:py-20">
        <img
          src={IMG.mission}
          alt=""
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity"
        />
        <div className="relative">
          <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
            02 · Mission
          </p>
          <h2 className="mt-3 font-display text-[36px] font-bold leading-tight lg:text-[52px]">
            Mission
          </h2>
        </div>
        <p className="relative mt-8 max-w-[52ch] text-[16px] leading-[1.85] text-white/85 lg:text-[18px]">
          Delivering office spaces with high quality in terms of design and implementation — within
          an ideal budget and in a limited time — through advanced designs, careful planning, a wide
          network of suppliers, and a good choice of subcontractors, all managed by a professional
          team of engineers.
        </p>
      </div>
      <div className="relative flex flex-col justify-between overflow-hidden bg-[var(--red)] px-5 py-14 text-white sm:px-8 lg:min-h-[560px] lg:px-16 lg:py-20">
        <img
          src={IMG.vision}
          alt=""
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-luminosity"
        />
        <div className="relative">
          <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70">
            03 · Vision
          </p>
          <h2 className="mt-3 font-display text-[36px] font-bold leading-tight lg:text-[52px]">
            Vision
          </h2>
        </div>
        <p className="relative mt-8 max-w-[52ch] text-[16px] leading-[1.85] text-white/90 lg:text-[18px]">
          To be the best office-space service provider for design and implementation in the local
          market — and to extend that same standard to regional and international markets.
        </p>
      </div>
    </section>
  );
}

function ValuesGrid() {
  const [active, setActive] = useState(0);
  const { ref, seen } = useReveal<HTMLDivElement>();
  return (
    <section
      ref={ref}
      className="border-b border-[var(--hairline)] px-5 py-16 sm:px-8 lg:px-20 lg:py-24"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">
            04 · Values
          </p>
          <h2 className="mt-3 font-display text-[34px] font-bold leading-[1.05] tracking-tight lg:text-[52px]">
            What we believe in.
          </h2>
          <p className="mt-6 max-w-[42ch] text-[15px] leading-[1.8] text-[var(--ink-soft)]">
            Eight principles that guide every daily decision — from the first client meeting to the
            last touch before handover.
          </p>
          <figure className="mt-8 hidden aspect-[4/5] overflow-hidden lg:block">
            <img
              src={IMG.values}
              alt="YRD studio — culture and craft"
              className="h-full w-full object-cover transition-transform duration-[1200ms] hover:scale-[1.05]"
              loading="lazy"
            />
          </figure>
        </div>
        <ol
          className={`lg:col-span-8 transition-all duration-1000 ${seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
        >
          {VALUES.map((v, i) => (
            <li
              key={v.t}
              onMouseEnter={() => setActive(i)}
              className={`group grid cursor-default grid-cols-[auto_1fr_auto] items-start gap-6 border-t border-[var(--hairline)] py-6 transition-colors last:border-b lg:grid-cols-[64px_1fr_1fr] lg:gap-10 ${
                active === i ? "bg-[var(--frame)]" : ""
              }`}
            >
              <span className="font-body text-[11px] font-semibold text-[var(--red)]">
                0{i + 1}
              </span>
              <h3 className="font-display text-[22px] font-semibold leading-tight text-[var(--ink)] lg:text-[26px]">
                {v.t}
              </h3>
              <p className="text-[14px] leading-[1.75] text-[var(--ink-soft)] lg:text-[15px]">
                {v.d}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Timeline() {
  return (
    <section className="border-b border-[var(--hairline)] bg-[var(--frame)] px-5 py-16 sm:px-8 lg:px-20 lg:py-24">
      <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">
            05 · Timeline
          </p>
          <h2 className="mt-3 font-display text-[34px] font-bold leading-[1.05] tracking-tight lg:text-[52px]">
            Three decades, one direction.
          </h2>
        </div>
        <p className="max-w-[42ch] text-[15px] leading-[1.8] text-[var(--ink-soft)]">
          From a small Cairo studio to a turnkey interior partner delivering on three continents.
        </p>
      </div>
      <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
        {MILESTONES.map((m, i) => (
          <MilestoneCard key={m.y} y={m.y} t={m.t} img={m.img} index={i} />
        ))}
      </ol>
    </section>
  );
}

function SuccessFactors() {
  const { ref, seen } = useReveal<HTMLDivElement>();
  return (
    <section
      ref={ref}
      className="border-b border-[var(--hairline)] px-5 py-16 sm:px-8 lg:px-20 lg:py-24"
      aria-labelledby="success-factors-h2"
    >
      <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-14">
        <div className="lg:col-span-7">
          <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">
            <span
              className="mr-3 inline-block h-[1px] w-8 translate-y-[-4px] bg-[var(--red)] align-middle"
              aria-hidden
            />
            Why clients choose YRD
          </p>
          <h2
            id="success-factors-h2"
            className="mt-3 font-display text-[34px] font-bold leading-[1.05] tracking-tight lg:text-[56px]"
          >
            Four factors that decide
            <br />
            whether an interior project
            <br />
            <span className="text-[var(--red)]">actually succeeds.</span>
          </h2>
        </div>
        <p className="max-w-[48ch] text-[15px] leading-[1.85] text-[var(--ink-soft)] lg:col-span-5 lg:text-[16px]">
          For 30 years we've studied every project we deliver to isolate the factors that have the
          greatest impact on success. These four are the ones we engineer into the brief from day
          one.
        </p>
      </div>

      <ol className="grid gap-8 lg:gap-10">
        {SUCCESS_FACTORS.map((f, i) => (
          <li
            key={f.t}
            className={`group grid items-center gap-6 border-t border-[var(--hairline)] pt-8 transition-all duration-700 lg:grid-cols-12 lg:gap-10 lg:pt-12 ${
              seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
            style={{ transitionDelay: `${i * 120}ms` }}
          >
            <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
              <figure className="relative aspect-[4/3] overflow-hidden bg-[var(--ink)]/5">
                <img
                  src={f.img}
                  alt={f.t}
                  className="h-full w-full object-cover grayscale transition-all duration-[1200ms] group-hover:grayscale-0 group-hover:scale-[1.04]"
                  loading="lazy"
                />
                <span className="absolute left-0 top-0 bg-[var(--ink)] px-3 py-2 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                  Factor 0{i + 1}
                </span>
              </figure>
            </div>
            <div className="lg:col-span-6">
              <span className="font-display text-[64px] font-bold leading-none text-[var(--red)]/15 lg:text-[96px]">
                0{i + 1}
              </span>
              <h3 className="mt-4 font-display text-[26px] font-semibold leading-tight text-[var(--ink)] lg:text-[36px]">
                {f.t}
              </h3>
              <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.85] text-[var(--ink-soft)] lg:text-[16px]">
                {f.d}
              </p>
              <span className="mt-6 block h-[2px] w-10 bg-[var(--red)] transition-all duration-500 group-hover:w-24" />
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-14 max-w-[62ch] border-l-2 border-[var(--red)] pl-5 font-display text-[18px] italic leading-[1.55] text-[var(--ink)] lg:text-[22px]">
        Through our previous projects, clients have consistently confirmed the positive impact of
        these four factors on the outcome — visible in every hand-over.
      </p>
    </section>
  );
}

function MilestoneCard({ y, t, img, index }: { y: string; t: string; img: string; index: number }) {
  const { ref, seen } = useReveal<HTMLLIElement>(0.2);
  return (
    <li
      ref={ref}
      className={`group flex flex-col bg-[var(--paper)] transition-all duration-700 ${
        seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <figure className="relative aspect-[4/3] overflow-hidden">
        <img
          src={img}
          alt=""
          aria-hidden
          className="h-full w-full object-cover grayscale transition-all duration-[900ms] group-hover:grayscale-0 group-hover:scale-[1.06]"
          loading="lazy"
        />
        <span className="absolute left-0 top-0 bg-[var(--ink)] px-3 py-2 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
          {y}
        </span>
      </figure>
      <p className="p-5 text-[14px] leading-[1.7] text-[var(--ink)]">{t}</p>
    </li>
  );
}

function TeamSection() {
  const { ref, seen } = useReveal<HTMLDivElement>();
  return (
    <section
      ref={ref}
      className="border-b border-[var(--hairline)] px-5 py-16 sm:px-8 lg:px-20 lg:py-24"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">
            06 · Team
          </p>
          <h2 className="mt-3 font-display text-[34px] font-bold leading-[1.05] tracking-tight lg:text-[52px]">
            One team, under one roof.
          </h2>
          <p className="mt-6 max-w-[46ch] text-[15px] leading-[1.85] text-[var(--ink-soft)] lg:text-[16px]">
            Design, engineering, project management and supply — every discipline the project needs,
            in the same studio. That's how information flows without loss, and how the coordination
            burden stays with us instead of on the client.
          </p>
          <div
            className={`mt-8 grid grid-cols-2 gap-3 transition-all duration-1000 ${seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
          >
            <figure className="aspect-square overflow-hidden">
              <img
                src={IMG.studio2}
                alt="Team delivery — El Sewedy office"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </figure>
            <figure className="aspect-square overflow-hidden">
              <img
                src={IMG.studio3}
                alt="Team delivery — Homzmart HQ"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </figure>
          </div>
        </div>
        <ul className="grid gap-4 lg:col-span-7 sm:grid-cols-2">
          {TEAM.map((t, i) => (
            <li
              key={t.role}
              className={`group border border-[var(--hairline)] bg-[var(--paper)] p-6 transition-all duration-700 hover:border-[var(--ink)] ${
                seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <span className="font-body text-[11px] font-semibold text-[var(--red)]">
                0{i + 1}
              </span>
              <h3 className="mt-2 font-display text-[20px] font-semibold text-[var(--ink)]">
                {t.role}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.75] text-[var(--ink-soft)]">{t.desc}</p>
              <span className="mt-6 block h-[2px] w-8 bg-[var(--red)] transition-all duration-500 group-hover:w-16" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ClientsMarquee() {
  return (
    <section className="border-b border-[var(--hairline)] overflow-hidden px-0 py-14 sm:py-16">
      <div className="mb-10 px-5 sm:px-8 lg:px-20">
        <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">
          Trusted by
        </p>
        <h2 className="mt-3 font-display text-[28px] font-bold leading-tight lg:text-[40px]">
          Sixty repeat clients across three continents.
        </h2>
      </div>
      <div className="relative">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[var(--paper)] to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[var(--paper)] to-transparent"
        />
        <div className="flex gap-14 [animation:marquee_38s_linear_infinite] whitespace-nowrap">
          {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, i) => (
            <img
              key={i}
              src={logo}
              alt=""
              className="h-10 w-auto shrink-0 opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0 lg:h-14"
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section className="border-b border-[var(--hairline)] px-5 py-16 sm:px-8 lg:px-20 lg:py-24">
      <div className="mb-12 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">
            07 · Achievements
          </p>
          <h2 className="mt-3 font-display text-[34px] font-bold leading-[1.05] tracking-tight lg:text-[52px]">
            Flagship projects &amp; long partnerships.
          </h2>
        </div>
        <ul className="space-y-4 lg:col-span-6">
          {[
            "60+ corporate, commercial and residential projects delivered — many for returning clients.",
            "Flagship HQs for Airliquide, Anasia, El Sewedy and Homzmart, several ahead of programme.",
            "Retail roll-outs for international brands including LG and L'azurde across multiple branches.",
            "Delivered in 15+ countries across Europe, the Gulf and Africa with local site management.",
            "Long-standing partnerships with leading suppliers of furniture, materials and MEP systems.",
          ].map((line, i) => (
            <li key={i} className="flex gap-4 text-[15px] leading-[1.8] text-[var(--ink)]">
              <span
                className="mt-2 block h-[6px] w-[6px] flex-shrink-0 rounded-none bg-[var(--red)]"
                aria-hidden
              />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {[
          IMG.hero,
          IMG.studio1,
          IMG.studio2,
          IMG.studio3,
          IMG.studio4,
          IMG.studio5,
          IMG.aboutOne,
          IMG.values,
        ].map((src, i) => (
          <figure
            key={i}
            className={`group relative overflow-hidden ${
              i === 0
                ? "col-span-2 row-span-2 aspect-square lg:col-span-2 lg:row-span-2"
                : "aspect-square"
            }`}
          >
            <img
              src={src}
              alt=""
              aria-hidden
              className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.06]"
              loading="lazy"
            />
            <span className="pointer-events-none absolute inset-0 bg-[var(--ink)]/0 transition-colors duration-500 group-hover:bg-[var(--ink)]/10" />
          </figure>
        ))}
      </div>
    </section>
  );
}

function WhyYRD() {
  const { ref, seen } = useReveal<HTMLDivElement>();
  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-b border-[var(--hairline)] bg-[var(--ink)] px-5 py-16 text-white sm:px-8 lg:px-20 lg:py-24"
    >
      <img
        src={IMG.hero}
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.08]"
      />
      <div className="relative">
        <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
          08 · Why YRD
        </p>
        <h2 className="mt-3 max-w-[20ch] font-display text-[34px] font-bold leading-[1.05] tracking-tight lg:text-[56px]">
          What sets us apart from the rest of the market.
        </h2>
        <ul
          className={`mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 transition-all duration-1000 ${seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
        >
          {DIFFERENTIATORS.map((d, i) => (
            <li key={d.t} className="group">
              <span className="block font-display text-[36px] font-bold leading-none text-[var(--red)]">
                0{i + 1}
              </span>
              <h3 className="mt-4 font-display text-[20px] font-semibold text-white lg:text-[22px]">
                {d.t}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.75] text-white/70 lg:text-[15px]">{d.d}</p>
              <span className="mt-6 block h-[1px] w-8 bg-white/30 transition-all duration-500 group-hover:w-20 group-hover:bg-[var(--red)]" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="px-5 py-16 sm:px-8 lg:px-20 lg:py-24">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">
            Ready when you are
          </p>
          <h2 className="mt-3 font-display text-[36px] font-bold leading-[1.05] tracking-tight lg:text-[64px]">
            Have a project? Start with a<br />
            <span className="text-[var(--red)]">20-minute conversation.</span>
          </h2>
          <p className="mt-6 max-w-[54ch] text-[16px] leading-[1.75] text-[var(--ink-soft)] lg:text-[18px]">
            Send us your brief — we'll come back with a scoped proposal and a programme within two
            working days. No obligation, no template. One contract, one team, concept to keys.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 lg:col-span-4 lg:justify-end">
          <a
            href="/estimate"
            className="group inline-flex items-center gap-2 bg-[var(--ink)] px-6 py-4 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--red)]"
          >
            Get a quote in 2 days
            <span aria-hidden className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 border border-[var(--ink)] px-6 py-4 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-white"
          >
            Explore services →
          </Link>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <SiteShell>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
      <SiteHeader activeLabel="About" />
      <Hero />
      <StatsBand />
      <StorySection />
      <MissionVision />
      <ValuesGrid />
      <SuccessFactors />
      <Timeline />
      <TeamSection />
      <ClientsMarquee />
      <Achievements />
      <WhyYRD />
      <CTA />
      <SiteFooter tagline="corporate" />
    </SiteShell>
  );
}
