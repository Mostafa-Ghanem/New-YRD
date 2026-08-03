import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import designsInterior from "@/assets/designs-interior.avif.asset.json";
import designsMep from "@/assets/designs-mep.avif.asset.json";
import designsOther from "@/assets/designs-other.avif.asset.json";
import designsHero from "@/assets/designs-hero.avif.asset.json";
import implementation1 from "@/assets/implementation-1.avif.asset.json";
import implementation2 from "@/assets/implementation-2.avif.asset.json";
import furnishing1 from "@/assets/furnishing-1.avif.asset.json";
import furnishing2 from "@/assets/furnishing-2.avif.asset.json";
import howWeWork from "@/assets/how-we-work.avif.asset.json";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SiteShell } from "@/components/site-shell";
import { MobileMenu } from "@/components/mobile-menu";
import { SITE_NAV_LEAN, SITE_URL } from "@/lib/site-nav";

const BASE = SITE_URL;
const URL = `${BASE}/services`;

const TOC = [
  { id: "designs", label: "Designs" },
  { id: "implementation", label: "Implementation" },
  { id: "furnishing", label: "Furnishing" },
  { id: "how-we-work", label: "How We Work" },
];

const PROCESS_STEPS = [
  "Meet the client to capture requirements and project data",
  "Site visit and technical survey",
  "Design quotation and contract",
  "Initial 2D layouts, then developed 2D drawings",
  "Illustrated 3D design, then developed 3D",
  "Final construction drawings, BOQs and specifications",
  "Quote architectural finishes and MEP works",
  "Quote furniture units",
  "Execute finishes and electromechanical works",
  "Initial handover and snag list",
  "Furniture supply and installation",
  "Final touches, cleaning and final handover",
];

const FAQS = [
  {
    q: "Do you handle design and construction under one contract?",
    a: "Yes — YRD delivers turnkey interiors. One team is accountable from concept and 3D visualisation through MEP execution, finishes, furniture supply and handover. You get a single point of responsibility, one schedule, and one budget baseline.",
  },
  {
    q: "What types of projects do you take on?",
    a: "Corporate offices and headquarters, commercial retail and F&B, and premium residential apartments and villas. We have delivered projects across Egypt and in 15+ countries in Europe, Africa and the Middle East since 1996.",
  },
  {
    q: "How long does a typical project take?",
    a: "A mid-sized office fit-out (400–800 m²) usually takes 8–12 weeks on site after design sign-off. Design phase runs 3–6 weeks depending on scope. Larger corporate HQs and multi-floor jobs are phased and planned around the client's operational calendar.",
  },
  {
    q: "Can you supply the furniture as well?",
    a: "Yes. We import and locally manufacture custom joinery, source ready-made office furniture and seating, and finish spaces with curtains, accessories, artwork and plants — so the client receives a space ready to use.",
  },
];

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Interior Design, Fit-out & Furnishing by YRD, Cairo" },
      {
        name: "description",
        content:
          "Turnkey interior services by YRD — interior & MEP design, architectural fit-out, custom and ready-made furnishing, and a 12-step delivery process. Cairo since 1996.",
      },
      { property: "og:title", content: "Services — YRD, Cairo" },
      {
        property: "og:description",
        content:
          "Design, MEP, fit-out and furnishing under one contract — how YRD delivers turnkey interiors across corporate, commercial and residential projects.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { property: "og:image", content: designsHero.url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Services — YRD, Cairo" },
      { name: "twitter:description", content: "Design, MEP, fit-out and furnishing under one contract." },
      { name: "twitter:image", content: designsHero.url },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: BASE },
                { "@type": "ListItem", position: 2, name: "Services", item: URL },
              ],
            },
            {
              "@type": "Service",
              name: "Interior & MEP Design",
              provider: { "@type": "Organization", name: "YRD", url: BASE },
              areaServed: "Cairo, Egypt and international",
              serviceType: "Interior architecture and MEP design",
              url: `${URL}#designs`,
            },
            {
              "@type": "Service",
              name: "Fit-out & Implementation",
              provider: { "@type": "Organization", name: "YRD", url: BASE },
              serviceType: "Architectural finishes and MEP execution",
              url: `${URL}#implementation`,
            },
            {
              "@type": "Service",
              name: "Furnishing & FF&E",
              provider: { "@type": "Organization", name: "YRD", url: BASE },
              serviceType: "Custom joinery, ready-made furniture and accessories",
              url: `${URL}#furnishing`,
            },
            {
              "@type": "FAQPage",
              mainEntity: FAQS.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }),
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const [active, setActive] = useState("designs");
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const opts: IntersectionObserverInit = { rootMargin: "-45% 0px -50% 0px", threshold: 0 };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id);
      });
    }, opts);
    TOC.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <SiteShell>
      <SiteHeader activeLabel="All Services" />


      {/* Hero */}
      <section className="relative border-b border-[var(--hairline)]">
        <div className="grid gap-0 md:grid-cols-2">
          <div className="flex flex-col justify-center px-6 py-14 sm:px-10 md:px-16 md:py-24 lg:px-24">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">Services</div>
            <h1 className="mt-3 font-display text-[38px] leading-[1.05] tracking-tight text-[var(--ink)] sm:text-[46px] lg:text-[60px]">
              Design. Build. Furnish.<br />
              <span className="text-[var(--red,#c4302b)]">Delivered turnkey.</span>
            </h1>
            <p className="mt-6 max-w-xl font-body text-[16px] leading-[1.7] text-[var(--ink-soft)] lg:text-[17px]">
              Since 1996, YRD has delivered corporate, commercial and residential interiors under one contract —
              from concept design and MEP engineering, through architectural finishes and furniture supply,
              to a fully furnished space ready to use.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/estimate" className="inline-flex items-center gap-2 bg-[var(--ink)] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-[var(--red,#c4302b)]">
                Get a quote in 2 days <span aria-hidden>→</span>
              </a>
              <a href="#designs" className="inline-flex items-center gap-2 border border-[var(--ink)] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white">
                Explore services ↓
              </a>
            </div>
          </div>
          <div className="relative min-h-[280px] md:min-h-[520px]">
            <img
              src={designsHero.url}
              alt="YRD interior design and turnkey fit-out"
              className="absolute inset-0 h-full w-full object-cover"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* Body: sticky TOC + sections */}
      <div className="mx-auto grid max-w-[1360px] gap-10 px-6 py-16 sm:px-10 md:grid-cols-[220px_1fr] md:px-16 md:py-24 lg:gap-16 lg:px-24">
        {/* TOC */}
        <aside className="md:sticky md:top-[100px] md:h-fit">
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">On this page</div>
          <ul className="mt-4 space-y-2 border-l border-[var(--hairline)]">
            {TOC.map((t) => (
              <li key={t.id}>
                <a
                  href={`#${t.id}`}
                  className={`block border-l-2 pl-4 py-2 text-[14px] transition-colors ${
                    active === t.id
                      ? "border-[var(--red,#c4302b)] font-semibold text-[var(--ink)]"
                      : "border-transparent text-[var(--ink-soft)] hover:text-[var(--ink)]"
                  }`}
                >
                  {t.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <main className="min-w-0">
          {/* DESIGNS */}
          <section id="designs" className="scroll-mt-[110px]">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--red,#c4302b)]">01 · Service</div>
            <h2 className="mt-2 font-display text-[32px] leading-tight tracking-tight sm:text-[40px] lg:text-[48px]">Designs</h2>
            <p className="mt-5 max-w-3xl text-[16px] leading-[1.75] text-[var(--ink-soft)]">
              Since establishment, YRD has directed its design work not only to the local market but to clients
              across Europe (Italy, Finland), Asia (India, UAE, KSA, Kuwait) and Africa (Morocco, Algeria, Libya,
              Rwanda, Nigeria, Mozambique, Tanzania, Ethiopia). Our clients trust our creativity, professionalism
              and adherence to international standards — the reason our designs travel.
            </p>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <DesignCard
                image={designsInterior.url}
                title="Interior Designs"
                items={[
                  "Initial architectural & furniture concept",
                  "Mood board and sample board for materials",
                  "Photoreal 3D shots to illustrate look & feel",
                  "False ceilings, flooring and walls designs",
                  "FF&E specifications",
                  "Bill of quantities & material specs",
                ]}
              />
              <DesignCard
                image={designsMep.url}
                title="MEP Designs"
                items={[
                  "Electrical designs — power & light current",
                  "HVAC designs — suitable air conditioning system",
                  "Firefighting system designs",
                  "Plumbing designs",
                  "BOQ & specifications for all MEP works",
                ]}
              />
              <DesignCard
                image={designsOther.url}
                title="Architectural & Landscape"
                items={[
                  "Architectural exterior designs",
                  "Landscape and outdoor area designs",
                ]}
              />
              <div className="flex flex-col justify-between bg-[var(--ink)] p-8 text-white">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">Design phase</div>
                  <h3 className="mt-3 font-display text-[26px] leading-tight">One team, from sketch to signed drawings</h3>
                  <p className="mt-4 text-[15px] leading-[1.7] text-white/80">
                    Interior, MEP, architectural and landscape design under one roof — so the drawings we hand to
                    site are internally consistent and buildable, not four disconnected packages.
                  </p>
                </div>
                <a href="/#contact" className="mt-8 inline-flex items-center gap-2 border border-white px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-white hover:text-[var(--ink)]">
                  Start a design brief →
                </a>
              </div>
            </div>
          </section>

          {/* IMPLEMENTATION */}
          <section id="implementation" className="mt-24 scroll-mt-[110px] border-t border-[var(--hairline)] pt-16">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--red,#c4302b)]">02 · Service</div>
            <h2 className="mt-2 font-display text-[32px] leading-tight tracking-tight sm:text-[40px] lg:text-[48px]">Implementation</h2>
            <p className="mt-5 max-w-3xl text-[16px] leading-[1.75] text-[var(--ink-soft)]">
              We deliver integrated interior finishes for administrative, commercial and residential projects.
              During execution, we work to complete architectural finishing and electromechanical works to the
              highest quality — matching approved designs, BOQs, and international specifications and standards.
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <img src={implementation1.url} alt="Architectural finishes execution" className="aspect-[4/3] w-full object-cover" loading="lazy" />
              <img src={implementation2.url} alt="MEP works installation" className="aspect-[4/3] w-full object-cover" loading="lazy" />
            </div>

            <div className="mt-12 grid gap-10 md:grid-cols-2">
              <div>
                <h3 className="font-display text-[22px] font-semibold">Architectural works</h3>
                <ScopeList
                  groups={[
                    { name: "Ordinary works", items: "Brick walls, plaster, moisture isolation and related site works." },
                    { name: "Flooring", items: "Marble, porcelain & ceramic tiles, wooden flooring, carpet, mosaic tiles, epoxy." },
                    { name: "Walls", items: "Gypsum board partitions & claddings, glass & aluminum partitions, doors, wooden cladding, marble cladding, porcelain & ceramic tiling, paints, wallpapers." },
                    { name: "Ceilings", items: "Gypsum board false ceilings, indirect light coves, wooden ceilings, paints." },
                  ]}
                />
              </div>
              <div>
                <h3 className="font-display text-[22px] font-semibold">MEP works</h3>
                <ScopeList
                  groups={[
                    { name: "Electrical", items: "Power & light-current piping, wiring, distribution panels, devices and lighting fixtures installation." },
                    { name: "HVAC", items: "AC units, piping & fittings, ducting, insulation, air outlets, fans, air curtains." },
                    { name: "Firefighting", items: "Piping & valves, sprinklers and movable extinguishers." },
                    { name: "Plumbing", items: "Cold & hot water piping and valves, drainage piping, finish fixtures installation." },
                  ]}
                />
              </div>
            </div>
          </section>

          {/* FURNISHING */}
          <section id="furnishing" className="mt-24 scroll-mt-[110px] border-t border-[var(--hairline)] pt-16">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--red,#c4302b)]">03 · Service</div>
            <h2 className="mt-2 font-display text-[32px] leading-tight tracking-tight sm:text-[40px] lg:text-[48px]">Furnishing</h2>
            <p className="mt-5 max-w-3xl text-[16px] leading-[1.75] text-[var(--ink-soft)]">
              We supply high-quality imported and locally manufactured furniture for administrative, commercial
              and residential projects. From bespoke joinery down to accessories, curtains and plants — we hand
              over distinct spaces ready for use, saving time, effort and cost.
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <img src={furnishing1.url} alt="Custom joinery and furnished interior" className="aspect-[4/3] w-full object-cover" loading="lazy" />
              <img src={furnishing2.url} alt="Ready-made office furniture" className="aspect-[4/3] w-full object-cover" loading="lazy" />
            </div>

            <ul className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                { title: "Customized units", body: "Bespoke furniture built to interior design drawings, BOQ and specification — for reception desks, boardrooms, retail counters and residential joinery." },
                { title: "Ready-made units", body: "Sourced office desks, task seating, sofas, meeting chairs and modular systems from vetted suppliers." },
                { title: "Accessories & finishes", body: "Curtains, plants, artwork and murals — the last layer that turns a fit-out into a working space." },
              ].map((f) => (
                <li key={f.title} className="border-l-2 border-[var(--red,#c4302b)] pl-5">
                  <div className="font-display text-[18px] font-semibold">{f.title}</div>
                  <p className="mt-2 text-[14px] leading-[1.7] text-[var(--ink-soft)]">{f.body}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* HOW WE WORK */}
          <section id="how-we-work" className="mt-24 scroll-mt-[110px] border-t border-[var(--hairline)] pt-16">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--red,#c4302b)]">04 · Process</div>
            <h2 className="mt-2 font-display text-[32px] leading-tight tracking-tight sm:text-[40px] lg:text-[48px]">How We Work</h2>
            <p className="mt-5 max-w-3xl text-[16px] leading-[1.75] text-[var(--ink-soft)]">
              The 12-step sequence we use to deliver every project — from the first meeting to final handover.
            </p>

            <ol className="mt-10 grid gap-4 md:grid-cols-2">
              {PROCESS_STEPS.map((step, i) => (
                <li key={i} className="flex gap-4 border border-[var(--hairline)] bg-white p-5">
                  <span className="shrink-0 font-display text-[24px] font-bold text-[var(--red,#c4302b)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[15px] leading-[1.6]">{step}</span>
                </li>
              ))}
            </ol>

            <img src={howWeWork.url} alt="Project handover" className="mt-10 aspect-[16/9] w-full object-cover" loading="lazy" />
          </section>

          {/* FAQ */}
          <section id="faq" className="mt-24 scroll-mt-[110px] border-t border-[var(--hairline)] pt-16">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">Frequently asked</div>
            <h2 className="mt-2 font-display text-[28px] leading-tight tracking-tight sm:text-[34px]">
              Questions clients ask before signing
            </h2>
            <dl className="mt-8 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
              {FAQS.map((f) => (
                <div key={f.q} className="py-6">
                  <dt className="font-display text-[18px] font-semibold">{f.q}</dt>
                  <dd className="mt-2 text-[15px] leading-[1.75] text-[var(--ink-soft)]">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* CTA */}
          <section className="mt-16 bg-[var(--ink)] p-10 text-white md:p-14">
            <h2 className="font-display text-[28px] leading-tight sm:text-[34px]">Have a space to design, build or furnish?</h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-[1.7] text-white/80">
              Send us the brief — location, area, target start date. We reply with a quote in two working days.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/estimate" className="inline-flex items-center gap-2 bg-white px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] hover:bg-[var(--red,#c4302b)] hover:text-white">
                Get a quote in 2 days →
              </a>
              <Link to="/corporate" className="inline-flex items-center gap-2 border border-white px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-white hover:text-[var(--ink)]">
                View our projects →
              </Link>
            </div>
          </section>
        </main>
      </div>
      <SiteFooter tagline="services" />
    </SiteShell>
  );
}

function DesignCard({ image, title, items }: { image: string; title: string; items: string[] }) {
  return (
    <article className="border border-[var(--hairline)] bg-white">
      <img src={image} alt={title} className="aspect-[4/3] w-full object-cover" loading="lazy" />
      <div className="p-6">
        <h3 className="font-display text-[22px] font-semibold">{title}</h3>
        <ul className="mt-4 space-y-2">
          {items.map((it) => (
            <li key={it} className="flex gap-2 text-[14px] leading-[1.6] text-[var(--ink-soft)]">
              <span aria-hidden className="mt-[7px] block h-1 w-1 shrink-0 rounded-full bg-[var(--red,#c4302b)]" />
              {it}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function ScopeList({ groups }: { groups: { name: string; items: string }[] }) {
  return (
    <ul className="mt-4 space-y-4">
      {groups.map((g) => (
        <li key={g.name}>
          <div className="text-[13px] font-semibold uppercase tracking-[0.1em] text-[var(--ink)]">{g.name}</div>
          <p className="mt-1 text-[14px] leading-[1.65] text-[var(--ink-soft)]">{g.items}</p>
        </li>
      ))}
    </ul>
  );
}
