import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toSlug } from "@/lib/project-slug";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileMenu } from "@/components/mobile-menu";
import { StickyMobileCTA } from "@/components/sticky-mobile-cta";
import { SITE_NAV_FULL } from "@/lib/site-nav";

export const Route = createFileRoute("/residential/")({
  head: () => ({
    meta: [
      { title: "Residential Interiors — YRD · Villas, homes & apartments" },
      {
        name: "description",
        content:
          "Turnkey residential interior design & fit-out projects by YRD — private villas, homes and apartments across Egypt. Cairo studio, since 1996.",
      },
      { property: "og:title", content: "Residential Interiors — YRD" },
      {
        property: "og:description",
        content:
          "Selected residential interior projects delivered turnkey by YRD — villas and homes in Madinaty, New Cairo, Zayed, 6 October and El Maadi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResidentialPage,
});

/* ─────────────────────────  DATA  ───────────────────────── */

export type Project = {
  code: string;
  name: string;
  year: string;
  client: string;
  area: string;
  location: string;
  status: "Completed" | "Under construction" | "Not started" | "Under completion";
  description: string;
  images: string[];
};

export const PROJECTS: Project[] = [
  {
    code: "01",
    name: "Privet Home — Madinaty",
    year: "2025",
    client: "Private",
    area: "750 m²",
    location: "Madinaty — New Cairo",
    status: "Completed",
    description:
      "Overlooking the golf area in Madinaty, this house was tuned to the family's multiple needs while expressing a modern language of luxury. Marble and wood carry through as the two natural materials; the theme is calm, built on layered shades of beige across paints, marble and wood. Indirect lighting anchors the mood — soft, generous, comfortable — and the furniture is chosen for the ease of the people using it, not just for the room.",
    images: [
      "https://yr-d.com/wp-content/uploads/2024/03/1-madinaty-4055.jpg",
      "https://yr-d.com/wp-content/uploads/2024/03/1-madinaty-4051.jpg",
      "https://yr-d.com/wp-content/uploads/2024/03/1-madinaty-4052.jpg",
      "https://yr-d.com/wp-content/uploads/2024/03/1-madinaty-4053.jpg",
      "https://yr-d.com/wp-content/uploads/2024/03/1-madinaty-4054.jpg",
    ],
  },
  {
    code: "02",
    name: "Private Home — Madinaty",
    year: "2023",
    client: "Private",
    area: "450 m²",
    location: "Madinaty — New Cairo",
    status: "Under construction",
    description:
      "Straight lines, marble and wood on walls and floors bring modernity and quiet luxury to this home. The ground floor is planned as a generous reception with wide openings onto the garden; indirect lighting on ceilings and walls softens the volume. Bedrooms, living rooms and bathrooms carry the same design DNA to preserve one continuous language across the whole house.",
    images: [
      "https://yr-d.com/wp-content/uploads/2024/03/2-joulz-4.jpg",
      "https://yr-d.com/wp-content/uploads/2024/03/2-joulz-5.jpg",
      "https://yr-d.com/wp-content/uploads/2024/03/2-joulz-1.jpg",
      "https://yr-d.com/wp-content/uploads/2024/03/2-joulz-2.jpg",
      "https://yr-d.com/wp-content/uploads/2024/03/2-joulz-3.jpg",
    ],
  },
  {
    code: "03",
    name: "Private Home — Joulz",
    year: "2023",
    client: "Private",
    area: "370 m²",
    location: "Joulz Comp. — 6 October",
    status: "Under construction",
    description:
      "The architecture puts a triple-height patio at the centre of the house — the interior design amplifies that with one continuous design unit across three floors. The ground floor opens fully onto the middle void (glazed from above) with kitchen, living and dining wrapping around it; the main staircase sits opposite. The palette moves through greys from light to dark per the client's taste, held together with straight lines and simple furniture detailing.",
    images: [
      "https://yr-d.com/wp-content/uploads/2024/03/3-lakewest-5.jpg",
      "https://yr-d.com/wp-content/uploads/2024/03/3-lakewest-6.jpg",
      "https://yr-d.com/wp-content/uploads/2024/03/3-lakewest-1.jpg",
      "https://yr-d.com/wp-content/uploads/2024/03/3-lakewest-2.jpg",
      "https://yr-d.com/wp-content/uploads/2024/03/3-lakewest-3.jpg",
      "https://yr-d.com/wp-content/uploads/2024/03/3-lakewest-4.jpg",
    ],
  },
  {
    code: "04",
    name: "Privet — Lake West",
    year: "2023",
    client: "Private",
    area: "270 m²",
    location: "Lake West Comp. — Zayed City",
    status: "Under construction",
    description:
      "A small footprint carrying many elegant details, tuned around the harmony of materials, colours and finishes. Floors run in just two marbles — white and grey — with light golden wood balanced by darker greys. Lighting units in black and gold act as jewellery. Openings are pulled toward the garden so most of the internal spaces enjoy the view, while indirect lighting on ceilings and walls lifts the calm.",
    images: [
      "https://yr-d.com/wp-content/uploads/2025/03/5-tarek-3.webp",
      "https://yr-d.com/wp-content/uploads/2025/03/5-tarek-4.webp",
      "https://yr-d.com/wp-content/uploads/2025/03/5-tarek-5.webp",
      "https://yr-d.com/wp-content/uploads/2025/03/5-tarek-1.webp",
      "https://yr-d.com/wp-content/uploads/2025/03/5-tarek-2-scaled.webp",
    ],
  },
  {
    code: "05",
    name: "Apartment — El Maadi",
    year: "2024",
    client: "Private",
    area: "300 m²",
    location: "El Maadi — Cairo",
    status: "Under construction",
    description:
      "A seamless fusion of contemporary sophistication and timeless classical charm. The reception is anchored by creamy-toned armchairs; marble, wood and velvet with layered lighting deliver warmth and refinement. The living room's chevron-patterned TV wall meets a sleek fireplace and shelves lit to perfection, while the master bedroom is centred on a plush upholstered bed against a curved panel wall with integrated warm lighting — a quiet sanctuary at the end of the plan.",
    images: [
      "https://yr-d.com/wp-content/uploads/2022/12/2-Up-Town-Apartment-6.avif",
      "https://yr-d.com/wp-content/uploads/2022/12/2-Up-Town-Apartment-1.avif",
      "https://yr-d.com/wp-content/uploads/2022/12/2-Up-Town-Apartment-3.avif",
      "https://yr-d.com/wp-content/uploads/2022/12/2-Up-Town-Apartment-4.avif",
      "https://yr-d.com/wp-content/uploads/2022/12/2-Up-Town-Apartment-5.avif",
    ],
  },
  {
    code: "06",
    name: "Private Home — Uptown",
    year: "2022",
    client: "Private",
    area: "360 m²",
    location: "Uptown — Elmoqatm",
    status: "Under construction",
    description:
      "The Uptown house arrived fully finished with furniture already supplied for another home — the design problem was compatibility, not blank-slate creativity. YRD reworked the plan to reconcile the existing shell, the pre-supplied furniture and the client's new needs — opening the kitchen to the reception, redesigning master bedroom, living and bathrooms, and swapping selected finishes to serve the furniture. Wood, marble and grey paints under indirect lighting close the picture with a calm, luxurious atmosphere.",
    images: [
      "https://yr-d.com/wp-content/uploads/2024/03/9-East-town-3-.jpg",
      "https://yr-d.com/wp-content/uploads/2022/12/5-East-town-2.avif",
      "https://yr-d.com/wp-content/uploads/2022/12/5-East-town-1.avif",
    ],
  },
  {
    code: "07",
    name: "Private Home — Zayed Villa",
    year: "2010",
    client: "Private",
    area: "450 m²",
    location: "Zayed City",
    status: "Completed",
    description:
      "The original ground floor wasted a large plate on a single guest salon and dining area, so YRD demolished the internal walls and rebuilt the plan around a reception with three distinct guest salons, an open dining room and a large open kitchen linked to a drinks bar. Modernity and simplicity carry through — grey on walls and floors, walnut veneer accents and the client's signature apple-green. Landscape completes it: a swimming pool with wooden deck, a winter sitting area, a TV pergola and a barbecue corner, with all rooms reoriented to enjoy the view.",
    images: [
      "https://yr-d.com/wp-content/uploads/2022/12/7-Madinaty-Villa-3.avif",
      "https://yr-d.com/wp-content/uploads/2022/12/7-Madinaty-Villa-1.avif",
      "https://yr-d.com/wp-content/uploads/2022/12/7-Madinaty-Villa-2.avif",
    ],
  },
  {
    code: "08",
    name: "Private Home — New Cairo",
    year: "2020",
    client: "Private",
    area: "345 m²",
    location: "New Cairo",
    status: "Not started",
    description:
      "The client asked for a modern, elegant and radically simple home. The kitchen was expanded by absorbing the nanny's room and clipping part of the oversized guest bathroom. The palette is white and grey — in paints, marble floors, walls and selected wood cladding — with gold accents on furnishings, lighting and accessories for a lift toward luxury. A bespoke wood library doubles as a divider between reception and guest toilet, and cashmere tones are dropped into the furnishings as a signature colour for the client.",
    images: [
      "https://yr-d.com/wp-content/uploads/2022/12/6-Zayed-Villa-1.avif",
      "https://yr-d.com/wp-content/uploads/2022/12/6-Zayed-Villa-2.avif",
    ],
  },
];

const PROFILE_URL =
  "https://drive.google.com/uc?export=download&id=1fttyseTbAl9yos9tyIFBp63Cv7SVILGw";

/* ─────────────────────────  COMPONENTS  ───────────────────────── */


function SegmentSwitch() {
  return (
    <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Work segments">
      <a
        href="/corporate"
        role="tab"
        aria-selected={false}
        className="border border-[var(--hairline)] px-4 py-2 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] transition-colors hover:border-[var(--red)] hover:text-[var(--red)]"
      >
        Corporate
      </a>
      <a
        href="/commercial"
        role="tab"
        aria-selected={false}
        className="border border-[var(--hairline)] px-4 py-2 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] transition-colors hover:border-[var(--red)] hover:text-[var(--red)]"
      >
        Commercial
      </a>
      <span
        role="tab"
        aria-selected={true}
        className="border border-[var(--ink)] bg-[var(--ink)] px-4 py-2 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white"
      >
        Residential
      </span>
    </div>
  );
}

function PageHero() {
  return (
    <section
      className="relative border-b border-[var(--hairline)] px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-24 lg:px-20 lg:pt-28 lg:pb-32"
      aria-labelledby="residential-title"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(var(--ink) 1px, transparent 1px), linear-gradient(90deg, var(--ink) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <div className="relative grid [grid-template-columns:repeat(12,minmax(0,1fr))] gap-x-2 gap-y-10 sm:gap-8">
        <div className="col-span-12 lg:col-span-7">
          <p className="mb-6 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">
            <span className="text-[var(--red)]">◆</span>
            <span className="ml-3">
              Selected work · Residential · {PROJECTS.length} projects
            </span>
          </p>
          <h1
            id="residential-title"
            className="font-display text-[44px] font-bold leading-[0.98] tracking-[-0.03em] text-[var(--ink)] sm:text-[64px] lg:text-[96px]"
          >
            Villas, homes &amp;<br />
            <span className="text-[var(--red)]">apartments.</span>
          </h1>
          <div className="mt-8">
            <SegmentSwitch />
          </div>
        </div>
        <div className="col-span-12 space-y-4 font-body text-[15px] leading-[1.6] text-[var(--ink-soft)] lg:col-span-5 lg:pt-6 lg:text-[16px]">
          <p>
            Homes are personal. YRD's residential work is scoped one house at a time,
            designed to match the family that will live in it — and delivered as a single
            contract covering design, finishing and furniture.
          </p>
          <p>
            Marble, natural wood, indirect lighting and carefully-chosen furniture recur
            across our residential portfolio — deployed differently for each client to
            protect character over signature.
          </p>
          <p>
            Every villa and apartment on this page was scoped with the client on day one —
            and delivered inside that scope.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-4">
            <a
              href={PROFILE_URL}
              className="inline-flex items-center gap-2 bg-[var(--ink)] px-5 py-3 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--red)]"
            >
              Download residential profile
              <span aria-hidden>↓</span>
            </a>
            <a
              href="/#contact"
              className="inline-flex items-center gap-2 border border-[var(--ink)] px-5 py-3 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white"
            >
              Scope your home →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatusPill({ status }: { status: Project["status"] }) {
  const color =
    status === "Completed"
      ? "bg-[var(--ink)] text-white"
      : status === "Under construction" || status === "Under completion"
      ? "bg-[var(--red)] text-white"
      : "border border-[var(--hairline)] text-[var(--meta)]";
  return (
    <span
      className={`inline-flex items-center px-2 py-1 font-body text-[10px] font-semibold uppercase tracking-[0.14em] ${color}`}
    >
      {status}
    </span>
  );
}

function ProjectBlock({ project, index }: { project: Project; index: number }) {
  const [active, setActive] = useState(0);
  const flip = index % 2 === 1;
  return (
    <article
      id={`project-${project.code}`}
      className="border-t border-[var(--hairline)] px-5 py-16 sm:px-8 sm:py-24 lg:px-20 lg:py-32"
    >
      <div className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] gap-x-2 gap-y-10 sm:gap-8">
        <div
          className={`col-span-12 lg:col-span-5 ${
            flip ? "lg:col-start-8" : "lg:col-start-1"
          }`}
        >
          <div className="flex items-center gap-4">
            <span className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--red)]">
              ◆ {project.code} / {String(PROJECTS.length).padStart(2, "0")}
            </span>
            <StatusPill status={project.status} />
          </div>
          <h2 className="mt-5 font-display text-[32px] font-bold leading-[1.02] tracking-[-0.02em] text-[var(--ink)] sm:text-[40px] lg:text-[52px]">
            {project.name}
          </h2>

          <dl className="mt-8 grid grid-cols-2 gap-y-4 border-t border-[var(--hairline)] pt-6 font-body text-[12px] lg:text-[13px]">
            <div>
              <dt className="uppercase tracking-[0.14em] text-[var(--meta)]">Client</dt>
              <dd className="mt-1 text-[var(--ink)]">{project.client}</dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.14em] text-[var(--meta)]">Year</dt>
              <dd className="mt-1 text-[var(--ink)]">{project.year}</dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.14em] text-[var(--meta)]">Area</dt>
              <dd className="mt-1 text-[var(--ink)]">{project.area}</dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.14em] text-[var(--meta)]">Location</dt>
              <dd className="mt-1 text-[var(--ink)]">{project.location}</dd>
            </div>
          </dl>

          <p className="mt-8 font-body text-[15px] leading-[1.65] text-[var(--ink-soft)] lg:text-[16px]">
            {project.description}
          </p>
          <Link
            to="/residential/$slug"
            params={{ slug: toSlug(project.name) }}
            className="mt-6 inline-flex items-center gap-2 border-b border-[var(--ink)] pb-1 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] transition-colors hover:border-[var(--red)] hover:text-[var(--red)]"
          >
            Full case study
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div
          className={`col-span-12 lg:col-span-7 ${
            flip ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-6"
          }`}
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-[var(--frame)]">
            <img
              key={project.images[active]}
              src={project.images[active]}
              alt={`${project.name} — image ${active + 1}`}
              loading="eager"
              fetchPriority="high"
              className="block size-full object-cover animate-in fade-in duration-500"
            />
            <div className="pointer-events-none absolute left-4 top-4 bg-[var(--ink)] px-2 py-1 font-body text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(project.images.length).padStart(2, "0")}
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
                    i === active
                      ? "border-[var(--red)]"
                      : "border-[var(--hairline)] hover:border-[var(--ink)]"
                  }`}
                >
                  <img src={src} alt="" loading="lazy" className="block size-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function IndexRail() {
  return (
    <section className="border-t border-[var(--hairline)] px-5 py-16 sm:px-8 sm:py-20 lg:px-20 lg:py-24">
      <p className="mb-8 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">
        <span className="text-[var(--red)]">◆</span>
        <span className="ml-3">Project index · Jump to a home</span>
      </p>
      <ol className="grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((p) => (
          <li key={p.code}>
            <a
              href={`#project-${p.code}`}
              className="group flex items-baseline justify-between gap-4 border-b border-[var(--hairline)] py-3 font-body text-[13px] transition-colors hover:border-[var(--ink)]"
            >
              <span className="flex items-baseline gap-3">
                <span className="text-[var(--meta)]">{p.code}</span>
                <span className="font-medium text-[var(--ink)] group-hover:text-[var(--red)]">
                  {p.name}
                </span>
              </span>
              <span className="text-[11px] uppercase tracking-[0.14em] text-[var(--meta)]">
                {p.year}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}

function CtaBand() {
  return (
    <section className="border-t border-[var(--hairline)] bg-[var(--ink)] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-20 lg:py-32">
      <div className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] gap-x-2 gap-y-8 sm:gap-8">
        <div className="col-span-12 lg:col-span-7">
          <p className="mb-6 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--red-menu)]">
            <span className="text-[var(--red)]">◆</span>
            <span className="ml-3">Your next villa, home or apartment</span>
          </p>
          <h2 className="font-display text-[36px] font-bold leading-[1.02] tracking-[-0.02em] sm:text-[48px] lg:text-[72px]">
            Bring us your brief.<br />
            We&apos;ll send back a scoped proposal in 2 days.
          </h2>
        </div>
        <div className="col-span-12 flex flex-col justify-end gap-4 lg:col-span-5">
          <a
            href="/#contact"
            className="inline-flex items-center justify-between gap-4 bg-white px-6 py-5 font-body text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] transition-colors hover:bg-[var(--red)] hover:text-white"
          >
            Start a home
            <span aria-hidden>→</span>
          </a>
          <a
            href={PROFILE_URL}
            className="inline-flex items-center justify-between gap-4 border border-white/40 px-6 py-5 font-body text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-white hover:bg-white/5"
          >
            Download residential profile
            <span aria-hidden>↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────  PAGE  ───────────────────────── */

function ResidentialPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--frame)] p-2 pb-24 sm:p-4 md:p-8 md:pb-8 lg:p-10">
      <div className="mx-auto max-w-[1360px] overflow-x-clip bg-[var(--paper)]">
        <SiteHeader
          activeLabel="Residential"
          activeStyle="border"
          tagline="Residential interiors"
        />
        <main>
          <PageHero />
          <IndexRail />
          {PROJECTS.map((p, i) => (
            <ProjectBlock key={p.code} project={p} index={i} />
          ))}
          <CtaBand />
        </main>
        <SiteFooter tagline="residential" />
      </div>
    </div>
  );

}
