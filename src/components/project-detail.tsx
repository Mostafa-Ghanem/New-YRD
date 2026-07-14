import { Link } from "@tanstack/react-router";
import { useState } from "react";
import yrdLogo from "@/assets/yrd-logo.webp.asset.json";
import { toSlug } from "@/lib/project-slug";

export type Project = {
  code: string;
  name: string;
  year: string;
  client: string;
  area: string;
  location: string;
  status: string;
  description: string;
  images: string[];
};

type Category = "corporate" | "commercial" | "residential";

const CATEGORY_LABEL: Record<Category, string> = {
  corporate: "Corporate",
  commercial: "Commercial",
  residential: "Residential",
};

export function ProjectDetail({
  project,
  category,
  allProjects,
}: {
  project: Project;
  category: Category;
  allProjects: Project[];
}) {
  const [active, setActive] = useState(0);
  const related = allProjects.filter((p) => p.name !== project.name).slice(0, 3);
  const catLabel = CATEGORY_LABEL[category];

  return (
    <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      {/* Header */}
      <header className="sticky top-0 z-40 flex h-[72px] items-center justify-between border-b border-[var(--hairline)] bg-[var(--paper)]/95 px-5 backdrop-blur sm:px-8 md:h-[80px] md:px-10 lg:h-[88px] lg:px-20">
        <Link to="/" className="flex items-center gap-3" aria-label="YRD home">
          <img src={yrdLogo.url} alt="YRD" className="h-9 w-auto md:h-10 lg:h-11" />
        </Link>
        <nav className="hidden items-center gap-5 md:flex lg:gap-10" aria-label="Primary">
          <Link to="/corporate" className="font-body text-[13px] font-medium text-[var(--ink)] lg:text-[14px] hover:text-[var(--ink-soft)]">Corporate</Link>
          <Link to="/commercial" className="font-body text-[13px] font-medium text-[var(--ink)] lg:text-[14px] hover:text-[var(--ink-soft)]">Commercial</Link>
          <Link to="/residential" className="font-body text-[13px] font-medium text-[var(--ink)] lg:text-[14px] hover:text-[var(--ink-soft)]">Residential</Link>
          <a href="/#contact" className="font-body text-[13px] font-medium text-[var(--ink)] lg:text-[14px] hover:text-[var(--ink-soft)]">Contact</a>
        </nav>
        <a
          href="/#contact"
          className="hidden md:inline-flex group relative items-center gap-2 overflow-hidden whitespace-nowrap bg-[var(--ink)] px-4 py-3 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--red)] lg:px-6"
        >
          <span className="hidden lg:inline">Get a quote in 2 days</span>
          <span className="lg:hidden">Quote in 2 days</span>
          <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
        </a>
      </header>

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="px-5 pt-6 font-body text-[12px] tracking-[0.02em] text-[var(--meta)] sm:px-8 lg:px-20"
      >
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link to="/" className="hover:text-[var(--ink)]">Home</Link></li>
          <li aria-hidden>/</li>
          <li>
            {category === "corporate" ? (
              <Link to="/corporate" className="hover:text-[var(--ink)]">{catLabel}</Link>
            ) : category === "commercial" ? (
              <Link to="/commercial" className="hover:text-[var(--ink)]">{catLabel}</Link>
            ) : (
              <Link to="/residential" className="hover:text-[var(--ink)]">{catLabel}</Link>
            )}
          </li>
          <li aria-hidden>/</li>
          <li className="text-[var(--ink)]">{project.name}</li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="px-5 pt-10 pb-10 sm:px-8 sm:pt-16 lg:px-20 lg:pt-20">
        <p className="mb-6 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">
          <span className="text-[var(--red)]">◆</span>
          <span className="ml-3">{catLabel} · Case study · {project.code}</span>
        </p>
        <h1 className="font-display text-[40px] font-bold leading-[1.02] tracking-[-0.02em] text-[var(--ink)] sm:text-[56px] lg:text-[80px]">
          {project.name}
        </h1>
        <p className="mt-6 max-w-[68ch] font-body text-[16px] leading-[1.6] text-[var(--ink-soft)] lg:text-[18px]">
          {project.description.split(".")[0]}.
        </p>
      </section>

      {/* Main image + gallery */}
      <section className="px-5 pb-10 sm:px-8 lg:px-20">
        <div className="relative aspect-[16/9] overflow-hidden bg-[var(--frame)]">
          <img
            key={project.images[active]}
            src={project.images[active]}
            alt={`${project.name} — interior view ${active + 1}`}
            className="block size-full object-cover animate-in fade-in duration-500"
          />
          <div className="pointer-events-none absolute left-4 top-4 bg-[var(--ink)] px-2 py-1 font-body text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
            {String(active + 1).padStart(2, "0")} / {String(project.images.length).padStart(2, "0")}
          </div>
        </div>
        {project.images.length > 1 && (
          <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-8">
            {project.images.map((src, i) => (
              <button
                key={src + i}
                onClick={() => setActive(i)}
                aria-label={`View image ${i + 1}`}
                className={`relative aspect-square overflow-hidden border transition-colors ${
                  i === active ? "border-[var(--red)]" : "border-[var(--hairline)] hover:border-[var(--ink)]"
                }`}
              >
                <img src={src} alt="" loading="lazy" className="block size-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Facts + full description */}
      <section className="border-t border-[var(--hairline)] px-5 py-16 sm:px-8 sm:py-20 lg:px-20 lg:py-24">
        <div className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] gap-x-2 gap-y-10 sm:gap-8">
          <div className="col-span-12 lg:col-span-4">
            <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">
              <span className="text-[var(--red)]">◆</span>
              <span className="ml-3">Project facts</span>
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-y-6 border-t border-[var(--hairline)] pt-6 font-body text-[13px]">
              <div>
                <dt className="uppercase tracking-[0.14em] text-[var(--meta)]">Client</dt>
                <dd className="mt-2 text-[var(--ink)]">{project.client}</dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.14em] text-[var(--meta)]">Year</dt>
                <dd className="mt-2 text-[var(--ink)]">{project.year}</dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.14em] text-[var(--meta)]">Area</dt>
                <dd className="mt-2 text-[var(--ink)]">{project.area}</dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.14em] text-[var(--meta)]">Location</dt>
                <dd className="mt-2 text-[var(--ink)]">{project.location}</dd>
              </div>
              <div className="col-span-2">
                <dt className="uppercase tracking-[0.14em] text-[var(--meta)]">Status</dt>
                <dd className="mt-2 text-[var(--ink)]">{project.status}</dd>
              </div>
              <div className="col-span-2">
                <dt className="uppercase tracking-[0.14em] text-[var(--meta)]">Discipline</dt>
                <dd className="mt-2 text-[var(--ink)]">Interior design &amp; construction</dd>
              </div>
            </dl>
          </div>
          <div className="col-span-12 lg:col-span-8 lg:pl-8">
            <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">
              <span className="text-[var(--red)]">◆</span>
              <span className="ml-3">The brief</span>
            </p>
            <p className="mt-6 font-body text-[17px] leading-[1.65] text-[var(--ink)] lg:text-[19px]">
              {project.description}
            </p>
            <p className="mt-8 font-body text-[15px] leading-[1.7] text-[var(--ink-soft)]">
              Delivered by YRD as a turnkey {catLabel.toLowerCase()} interior project — from concept
              design through construction, finishes and furniture supply. YRD has been designing and
              building interiors from Cairo since 1996, with 120,000+ m² delivered across 15+
              countries.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="/#contact"
                className="inline-flex items-center gap-2 bg-[var(--ink)] px-5 py-3 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--red)]"
              >
                Start a similar project →
              </a>
              {category === "corporate" && (
                <Link to="/corporate" className="inline-flex items-center gap-2 border border-[var(--ink)] px-5 py-3 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white">
                  Back to Corporate ↩
                </Link>
              )}
              {category === "commercial" && (
                <Link to="/commercial" className="inline-flex items-center gap-2 border border-[var(--ink)] px-5 py-3 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white">
                  Back to Commercial ↩
                </Link>
              )}
              {category === "residential" && (
                <Link to="/residential" className="inline-flex items-center gap-2 border border-[var(--ink)] px-5 py-3 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white">
                  Back to Residential ↩
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related projects */}
      {related.length > 0 && (
        <section className="border-t border-[var(--hairline)] px-5 py-16 sm:px-8 sm:py-20 lg:px-20 lg:py-24">
          <p className="mb-8 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">
            <span className="text-[var(--red)]">◆</span>
            <span className="ml-3">More {catLabel.toLowerCase()} case studies</span>
          </p>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => {
              const to =
                category === "corporate"
                  ? "/corporate/$slug"
                  : category === "commercial"
                  ? "/commercial/$slug"
                  : "/residential/$slug";
              return (
                <Link
                  key={p.code}
                  to={to}
                  params={{ slug: toSlug(p.name) }}
                  className="group block"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[var(--frame)]">
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      loading="lazy"
                      className="block size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-[18px] font-semibold tracking-[-0.01em] text-[var(--ink)] group-hover:text-[var(--red)]">
                      {p.name}
                    </h3>
                    <span className="font-body text-[11px] uppercase tracking-[0.14em] text-[var(--meta)]">
                      {p.year}
                    </span>
                  </div>
                  <p className="mt-1 font-body text-[12px] text-[var(--meta)]">{p.location}</p>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-[var(--hairline)] bg-[var(--ink)] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-20">
        <div className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] gap-x-2 gap-y-8 sm:gap-8">
          <div className="col-span-12 lg:col-span-7">
            <h2 className="font-display text-[32px] font-bold leading-[1.05] tracking-[-0.02em] sm:text-[44px] lg:text-[56px]">
              Bring us your programme.<br />
              We&rsquo;ll send back a scoped proposal in 2 days.
            </h2>
          </div>
          <div className="col-span-12 flex flex-col justify-end gap-3 lg:col-span-5">
            <a href="/#contact" className="inline-flex items-center justify-between gap-4 bg-white px-6 py-5 font-body text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] transition-colors hover:bg-[var(--red)] hover:text-white">
              Start a project <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
