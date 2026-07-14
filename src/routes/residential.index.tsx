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
      "/__l5e/assets-v1/863cd0b7-e777-43bb-bb5f-f2ed521c9777/1-madinaty-4055-8341a8.jpg",
      "/__l5e/assets-v1/59526632-cfe6-4a68-a4e9-bfe6e77cf445/1-madinaty-4051-5a2ce1.jpg",
      "/__l5e/assets-v1/9fd032de-ca02-42fb-9a04-b96fb1ab0f0e/1-madinaty-4052-d463ac.jpg",
      "/__l5e/assets-v1/2c6be381-0109-40e1-8c6d-157cf56f04c1/1-madinaty-4053-7627cc.jpg",
      "/__l5e/assets-v1/98067640-adca-482b-bc8b-f47ac702ac97/1-madinaty-4054-7b855d.jpg",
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
      "/__l5e/assets-v1/9cbd9f7a-37cb-4998-9c06-25544a5cceb8/2-joulz-4-13ee32.jpg",
      "/__l5e/assets-v1/621aa086-1ed0-41f0-b8a6-68dd61d6227f/2-joulz-5-6473aa.jpg",
      "/__l5e/assets-v1/381b73f5-6f4c-4a39-8795-7bffe44fcaa4/2-joulz-1-f7e115.jpg",
      "/__l5e/assets-v1/c775eb98-832a-414c-820c-ef1c568720eb/2-joulz-2-a8b3a2.jpg",
      "/__l5e/assets-v1/52219239-3054-40c8-84e2-5a7120171cf8/2-joulz-3-b20830.jpg",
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
      "/__l5e/assets-v1/2ecc08c8-a3b9-405e-a1d4-5f51ee45d9d6/3-lakewest-5-d3106e.jpg",
      "/__l5e/assets-v1/ef6f1bbf-ce61-4d2b-bda9-7cdf2194e76a/3-lakewest-6-2c0f7b.jpg",
      "/__l5e/assets-v1/df6b3493-4912-4851-bfa8-98578153b462/3-lakewest-1-27ca5a.jpg",
      "/__l5e/assets-v1/ee6568d7-a9b3-43df-b19e-3064c1fe28a1/3-lakewest-2-b6df13.jpg",
      "/__l5e/assets-v1/ff5f7e31-4f2c-40aa-a38f-9ec15210d564/3-lakewest-3-1a8b0e.jpg",
      "/__l5e/assets-v1/77b1e0bc-dcd5-40e3-8844-89e74216bbf0/3-lakewest-4-400485.jpg",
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
      "/__l5e/assets-v1/f1f0fef0-67b7-4b0a-bc49-c060cde41e68/5-tarek-3-02ada0.webp",
      "/__l5e/assets-v1/ab172fad-406c-4d59-94a3-b14895d9f70b/5-tarek-4-113c2c.webp",
      "/__l5e/assets-v1/22a7d23e-3f19-4d03-9262-99cd5763bccf/5-tarek-5-a2b70a.webp",
      "/__l5e/assets-v1/f0f33f14-bceb-45eb-8183-3f0763106ed2/5-tarek-1-0362fc.webp",
      "/__l5e/assets-v1/f022c99b-7b89-4b11-8829-8ba16f4f61de/5-tarek-2-scaled-e98fc7.webp",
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
      "/__l5e/assets-v1/57f731fd-2d21-4a23-843f-db36a2a0ef08/2-Up-Town-Apartment-6-37f428.avif",
      "/__l5e/assets-v1/4c32fe68-b821-4e07-a2ca-a5e22d14a16b/2-Up-Town-Apartment-1-d5a373.avif",
      "/__l5e/assets-v1/51eb2715-ae42-4197-8d12-79dee323076e/2-Up-Town-Apartment-3-f919d4.avif",
      "/__l5e/assets-v1/6cb33b4a-e9dd-4463-8b2a-9cd089cd9c53/2-Up-Town-Apartment-4-aa9779.avif",
      "/__l5e/assets-v1/2b5cd530-76c6-47e8-905d-69b47ca97f0f/2-Up-Town-Apartment-5-0d4040.avif",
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
      "/__l5e/assets-v1/4a4b7378-32e0-493d-ac32-9ef389d444fe/9-East-town-3--331d27.jpg",
      "/__l5e/assets-v1/bdcb5fd6-47b1-4d87-8578-eaf6c3ec9c80/5-East-town-2-af958b.avif",
      "/__l5e/assets-v1/b8b7cee5-7fe4-43f4-a84e-042e11cb4a47/5-East-town-1-2399ba.avif",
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
      "/__l5e/assets-v1/a3b31192-7351-4ea5-b982-ff936a07854c/7-Madinaty-Villa-3-becfd2.avif",
      "/__l5e/assets-v1/cff294d1-1e9f-49e0-8faf-7946cc0ba0a8/7-Madinaty-Villa-1-8995ad.avif",
      "/__l5e/assets-v1/0ad6ce06-bba3-4ad6-af0b-4a666aa85c99/7-Madinaty-Villa-2-683aa9.avif",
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
      "/__l5e/assets-v1/3b1fef26-b829-46a4-b380-c429e3b846a6/6-Zayed-Villa-1-3db3b3.avif",
      "/__l5e/assets-v1/f4f0c2c9-82df-43e3-972d-46acc9d43804/6-Zayed-Villa-2-636493.avif",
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
              loading="lazy"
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
          tagline="we think residential"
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

