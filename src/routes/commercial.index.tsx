import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toSlug } from "@/lib/project-slug";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileMenu } from "@/components/mobile-menu";
import { StickyMobileCTA } from "@/components/sticky-mobile-cta";
import { SITE_NAV_FULL } from "@/lib/site-nav";

const PROFILE_URL =
  "https://drive.google.com/uc?export=download&id=1JmDcYMy5_J8qOdSB6CbKaCLPfXiD7USn";

export const Route = createFileRoute("/commercial/")({
  head: () => ({
    meta: [
      { title: "Commercial Interiors — YRD · Retail, showrooms & VIP lounges" },
      {
        name: "description",
        content:
          "Turnkey commercial interior design & fit-out projects by YRD — retail stores, showrooms, VIP airport lounges and booths across MENA and Europe. Cairo studio, since 1996.",
      },
      { property: "og:title", content: "Commercial Interiors — YRD" },
      {
        property: "og:description",
        content:
          "Selected commercial interior projects delivered turnkey by YRD — L'azurde, LG, Miss L, El Helw, NAS VIP lounges and more.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CommercialPage,
});

/* ─────────────────────────  DATA  ───────────────────────── */

export type Project = {
  code: string;
  name: string;
  year: string;
  client: string;
  area: string;
  location: string;
  status: "Completed" | "Under construction" | "Not started";
  description: string;
  images: string[];
};

export const PROJECTS: Project[] = [
  {
    code: "01",
    name: "L'azurde Store — Madinaty",
    year: "2022",
    client: "Oro Egypt",
    area: "70 m²",
    location: "Madinaty — New Cairo",
    status: "Completed",
    description:
      "Continuing our long-running work with ORO Egypt to roll out L'AZURDE's new store concept, YRD designed the Madinaty branch around modernity and restraint — a simple ceiling washed with indirect light, quiet wall claddings that carry the display units, marble and natural-wood floors, all in light beige with matt-gold stripes so the gold and diamond pieces read clearly for the customer.",
    images: [
      "/__l5e/assets-v1/5142a552-195f-4048-9b0f-5f2710db1f26/1-LAZURDE-MADINTY-1-e1fdcc.avif",
      "/__l5e/assets-v1/fb3e0e80-c8a1-4354-aaff-189bf0c6044c/1-LAZURDE-MADINTY-2-3afaa1.avif",
      "/__l5e/assets-v1/3515602c-d4e9-4b1d-ac99-53e4a9a73403/1-LAZURDE-MADINTY-3-9e0552.avif",
    ],
  },
  {
    code: "02",
    name: "LG Stores — Chain Rollout",
    year: "2016–2017",
    client: "LG Egypt",
    area: "Multiple footprints",
    location: "Egypt · Branches",
    status: "Completed",
    description:
      "Across LG's Egypt store chain, the objective was to preserve product categorisation and the brand concept in every detail. The storefronts open fully onto the mall façade — no glass wall — to pull customers in. A continuous customer path lets every category be seen with no dead ends. The finishes hold to the brand manual: grey and red back-painted glass at the front, glossy porcelain floors, HPL tiles in the waiting area, white/beige walls with gold stripes, backlit section markers and a white ceiling with wooden strips.",
    images: [
      "/__l5e/assets-v1/4a2298b2-d3eb-4b7d-9718-5c3133e6024a/2-LG-1-ec55ca.avif",
      "/__l5e/assets-v1/610befb1-23c6-46e3-afd5-0c64311459e5/2-LG-2-8642cd.avif",
    ],
  },
  {
    code: "03",
    name: "Miss L Stores",
    year: "2021",
    client: "Oro Egypt",
    area: "75 m²",
    location: "Point 90 Mall — New Cairo",
    status: "Completed",
    description:
      "A modern, youthful voice for a store aimed at younger women. Simple materials on floors, walls and ceilings are offset by bespoke display units on the walls and inside the space. Pistachio green pairs with white marble to lift the merchandise; sections of the façade and interior claddings are painted-wood, interlaced with curved indirect-light lines to keep the feminine, free-spirit posture.",
    images: [
      "/__l5e/assets-v1/c0189dae-9218-413c-b829-a0fb0e78687f/3-MISS-L-1-3cb47d.avif",
      "/__l5e/assets-v1/839c608c-04d6-457e-afb8-5183cb5c5077/3-MISS-L-2-2a951b.avif",
      "/__l5e/assets-v1/930486ee-5193-4272-80a5-d4714a4f588b/3-MISS-L-3-040a20.avif",
    ],
  },
  {
    code: "04",
    name: "L'azurde Store — CFC Mall",
    year: "2022",
    client: "Oro Egypt",
    area: "70 m²",
    location: "CFC Mall — New Cairo",
    status: "Completed",
    description:
      "The second store in the L'AZURDE new-concept rollout for CFC Mall — same design vocabulary as Madinaty, executed at a slightly different plate. Simple ceiling with indirect light, wall claddings that host the display units, marble and natural-wood floors in light beige with matt-gold accents to keep every gold and diamond piece legible on the shelf.",
    images: [
      "/__l5e/assets-v1/efa4b8a1-5292-4805-980a-b4d6808ecab8/4-lazurde-cfc-1-scaled-a0199e.webp",
      "/__l5e/assets-v1/d6cf136d-ee2d-40a2-a5f3-52bcacb1d3f6/4-lazurde-cfc-2-scaled-9fc339.webp",
      "/__l5e/assets-v1/017db6c1-67ea-48b8-ab86-69e6128b3d82/4-lazurde-cfc-3-scaled-b369d8.webp",
      "/__l5e/assets-v1/8f636a0f-284a-46b7-8d39-e1e408ced949/4-lazurde-cfc-4-scaled-fb3687.webp",
    ],
  },
  {
    code: "05",
    name: "El Helw Showroom",
    year: "2022",
    client: "El Helw Group",
    area: "1,030 m²",
    location: "New Cairo",
    status: "Under construction",
    description:
      "A 1,000 m², two-floor office-furniture showroom designed as a new shopping experience — each furniture family group set in its own zone for effortless browsing. The atmosphere reads light: matt marble tile floors, gypsum-board false ceilings with wooden stripes, and suspended lighting tuned to let the owners rotate the display over the seasons.",
    images: [
      "/__l5e/assets-v1/edf2a007-c9e8-4386-b121-0c6d612bdbfe/4-ELHELOW-SHOWROOM-1-26925a.avif",
      "/__l5e/assets-v1/9be5f652-1655-4214-820d-42a1de64a085/4-ELHELOW-SHOWROOM-2-b51eb5.avif",
      "/__l5e/assets-v1/d133ecba-a82a-459d-b59b-c55b8ea72be7/4-ELHELOW-SHOWROOM-3-7f54ad.avif",
      "/__l5e/assets-v1/a392a59d-416b-4159-99fb-ceb81b515e2d/4-ELHELOW-SHOWROOM-4-0d3d17.avif",
      "/__l5e/assets-v1/407c617e-4384-49c1-a3c4-ea6a1dccac17/4-ELHELOW-SHOWROOM-5-86de0e.avif",
      "/__l5e/assets-v1/55432ecc-d3aa-403d-a183-274c68ebcc2c/4-ELHELOW-SHOWROOM-6-9f09eb.avif",
      "/__l5e/assets-v1/2cfe6641-2b51-47d5-af2a-906bc9f9080d/4-ELHELOW-SHOWROOM-7-d394c5.avif",
    ],
  },
  {
    code: "06",
    name: "VIP Lounge — Naples Airport",
    year: "2019",
    client: "NAS Company",
    area: "428 m²",
    location: "Naples International Airport, Italy",
    status: "Completed",
    description:
      "YRD's tender entry for renewing the VIP lounge at Naples International. Given Italy's outsized contribution to the art world, the scheme is unapologetically artistic in its lines, materials, furniture and lighting — and reserves a dedicated zone for promoting local artists and young fashion designers via interactive art tech and multi-format displays. Diagonal lines in walls, floors, partitions and furniture align with the existing diagonal façade, and a stripped-back relaxation area is finished with art wallpapers and short partitions for passenger privacy.",
    images: [
      "/__l5e/assets-v1/b7b74262-ad8c-4a93-b94a-7d340e82badd/5-Naples-1-f9084a.avif",
      "/__l5e/assets-v1/9559991e-871a-4893-b332-4e5529ac5f64/5-Naples-2-d9cc96.avif",
    ],
  },
  {
    code: "07",
    name: "VIP Lounge — Helsinki Airport",
    year: "2019",
    client: "NAS Company",
    area: "461 m²",
    location: "Helsinki International Airport, Finland",
    status: "Not started",
    description:
      "An uncompromisingly modern lounge — the design register reads through the wall, ceiling and furniture lines. Warm, harmonising colours anchor the furniture selection; several pieces were designed bespoke to sit inside the lounge's style. A children's corner is kept open for easy supervision and family interaction. Matt porcelain floors, restrained matt wood, and white/grey walls with indirect lighting keep the atmosphere quiet, with relaxation zones located at the tail of the plan away from the traffic.",
    images: [
      "/__l5e/assets-v1/d6d8bee1-2c18-4821-b4de-ffb0a13b2a19/6-Helsinki-1-94823e.avif",
      "/__l5e/assets-v1/d0e86590-74ba-4d7b-adbf-f500dbdde0e8/6-Helsinki-2-8980fb.avif",
    ],
  },
  {
    code: "08",
    name: "Miss L Booth — Marassi",
    year: "2022",
    client: "Oro Egypt",
    area: "16 m²",
    location: "Marassi — North Coast",
    status: "Completed",
    description:
      "A seasonal summer booth for the Miss L gold brand at Marassi. Engineered around an easy, modular build so it can be disassembled and re-erected over multiple seasons. The interior keeps the same identity as the permanent Miss L stores — same materials, same lighting family — with a compact set of display units engineered to carry as many products as possible without cramping the customer path.",
    images: [
      "/__l5e/assets-v1/d2e418ca-9a3c-4c65-895a-bdaa4661989a/8-MISS-L-KIOSK-MARASI-1-b29075.avif",
      "/__l5e/assets-v1/231d5179-0781-4d36-9c8a-72f4fcfb1ba5/8-MISS-L-KIOSK-MARASI-2-51c6db.avif",
    ],
  },
  {
    code: "09",
    name: "VIP Lounge — Abu Dhabi Airport",
    year: "2018",
    client: "NAS Company",
    area: "3,560 m²",
    location: "Abu Dhabi Airport, UAE",
    status: "Under construction",
    description:
      "A landmark, large-footprint VIP lounge in the UAE's newest airport. The challenge: realise a level of luxury that meets every passenger need and honours Emirati culture, while holding to the UAE's sustainability agenda. The plan is broken into reception, multiple waiting areas, indoor restaurants, a bar, a businessmen service zone, meeting rooms, multi-purpose halls, and children's rooms with VR games — plus a spa with its own external entrance so guests can access it without crossing the lounge. Free-form design lines, beige-and-brown palette, wooden claddings, imported marble, indirect lighting and planting frame a luxury reading of Emirati heritage in a modern voice.",
    images: [
      "/__l5e/assets-v1/c4fc3339-e60a-4fff-867b-0b7bd5e2693a/11-UAE1-9fb8d3.avif",
      "/__l5e/assets-v1/b0ec3827-57cb-4e65-b64d-6ee057b3f88b/11-UAE2-fde68e.avif",
    ],
  },
  {
    code: "10",
    name: "VIP Lounge — Casablanca Airport",
    year: "2016",
    client: "NAS Company",
    area: "205 m²",
    location: "Mohammed V International Airport, Casablanca",
    status: "Completed",
    description:
      "A full renovation of the VIP lounge at Mohammed V International — from a dated baseline to a modern, brand-forward space that still nods to Moroccan heritage without over-designing the reference. Moroccan tiles land on portions of the floor; wooden partitions carry Moroccan formation motifs on the walls. Wood and marble mate to add majesty, and the furnishings were sourced from major European manufacturers to match the intended weight of the design.",
    images: [
      "/__l5e/assets-v1/2d67b6d2-48d0-4272-a9db-1de4fc5131fe/12-casa1-c3fad9.avif",
      "/__l5e/assets-v1/148e4be6-7468-4998-bed1-793818fe4e43/12-casa2-22455d.avif",
    ],
  },
  {
    code: "11",
    name: "Mersal Shop",
    year: "2024",
    client: "Mersal Charity Foundation",
    area: "100 m²",
    location: "Heliopolis — Cairo",
    status: "Completed",
    description:
      "Egypt's first charity shop, designed as a contemporary, inviting retail space. Warm-wood tones meet crisp white panels; the walls layer sleek panelling with recessed, backlit wooden shelving to lift the merchandise. Vertical greenery adds a fresh, eco-forward note. The ceiling holds a modern industrial line — black structural elements, concealed lighting and spotlights — for a balanced, elegant retail read that still carries the foundation's ethos.",
    images: [
      "/__l5e/assets-v1/71940507-fd3f-43ef-90d4-84a7e79dfb67/11-mersal-1-671fa2.webp",
      "/__l5e/assets-v1/127e526e-73b3-4775-8cf5-2ff1f7872ad1/11-mersal-2-d9c73b.webp",
      "/__l5e/assets-v1/9d45f9e5-7b61-45f7-9cfb-02b2d49f20c6/11-mersal-3-a808d5.webp",
    ],
  },
  {
    code: "12",
    name: "VIP Lounge — Rabat-Salé Airport",
    year: "2019",
    client: "NAS Company",
    area: "360 m²",
    location: "Rabat-Salé Airport, Morocco",
    status: "Completed",
    description:
      "A long-façade, narrow-plate departure lounge — planned as a single open interior indirectly zoned by stand-out businessmen service units. Two entrances on either side reinforce the open-plan reading. Individual zones inside the plate get short wooden beams and screens for privacy, alongside a signature fixed leather-clad wall seat that runs the lounge's length. A long, slanted wooden bar mirrors the room's proportions; blue and apple-green upholstery lifts the space against white marble floors.",
    images: [
      "/__l5e/assets-v1/7ad063f8-d9d5-42f7-b597-6a4ac8e569cc/14-Rabat-Departure-3-85fde8.avif",
      "/__l5e/assets-v1/064e8cae-784f-4356-9e10-71bb5b35a7dd/14-Rabat-Departure-4-3fc264.avif",
    ],
  },
  {
    code: "13",
    name: "VIP Lounge — Marrakech Airport",
    year: "2016",
    client: "NAS Company",
    area: "680 m²",
    location: "Marrakech International Airport, Morocco",
    status: "Completed",
    description:
      "The VIP lounge at Marrakech's newest terminal packs every waiting-passenger need into one plan. Individual seats sit against the glass front behind short wooden partitions for privacy. In the middle of the lounge, wooden-strip 'balls' echo the airport's architectural balls — each pod dressed as a private group or family seat. On one side, a run of meeting capsules and business-service stations. In the last corner, toilets with showers, bar, buffet, dining, a luxury smoking room and prayer rooms for both genders. Special chair models were imported specifically from Germany.",
    images: [
      "/__l5e/assets-v1/096175df-50be-4e94-957c-c824ffac351a/15-Marrakech1-572670.avif",
      "/__l5e/assets-v1/2d193e80-01ca-4829-9a84-18eb7fc69fe1/15-Marrakech2-feae69.avif",
      "/__l5e/assets-v1/353f2c9c-a88f-43cf-b044-7d2e993bdc75/15-Marrakech3-b48518.avif",
    ],
  },
  {
    code: "14",
    name: "VIP Lounge — Cairo Airport",
    year: "2017",
    client: "NAS Company",
    area: "526 m²",
    location: "Cairo International Airport, Egypt",
    status: "Completed",
    description:
      "A long-façade lounge wedged between two direct competitors — the design brief pivots on visibility. The full façade is glazed, with the entry zone deliberately door-less to pull passengers in; a large bar and a live cooking station drive the middle of the lounge to the same end, capped with a bespoke lighting piece for attention. Circular columns are treated with wood, artificial grass and a Corian suspended counter to double as dining and businessmen service centres. Built-in seating saves space while giving the waiting areas variety, and the smoking room is treated as an attraction with a glass interface.",
    images: [
      "/__l5e/assets-v1/6472fc84-404f-443a-832e-9d12647b85f8/16-Cairo1-43438c.avif",
      "/__l5e/assets-v1/bf9d49a8-ce58-4cf0-bf7f-6b59ad60bef9/16-Cairo2-0a8d84.jpg",
    ],
  },
  {
    code: "15",
    name: "VIP Lounge — Kilimanjaro Airport",
    year: "2019",
    client: "NAS Company",
    area: "380 m²",
    location: "Kilimanjaro Airport, Tanzania",
    status: "Completed",
    description:
      "The Kilimanjaro VIP lounge sits opposite the mountains and their landscape — an emotional anchor for its passengers. The palette and atmosphere are pulled straight from the mountains and surrounding nature; wood carries through partitions and furniture, and planting throughout the lounge references the local gardens and forests. The base constraint was preserving the existing wooden floor and ceiling, so colourful oval gypsum-board forms are layered onto the walls and ceiling of one open zone to break up the wood mass and pick up the mood of the interior planting.",
    images: [
      "/__l5e/assets-v1/83a26e6c-02d3-4cb0-93fe-a097d933f7b0/17-Tanzania-1-e6b7db.avif",
      "/__l5e/assets-v1/3a312295-0575-4d6f-835d-24733e355cf0/17-Tanzania-2-2e9695.avif",
    ],
  },
];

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
      <span
        role="tab"
        aria-selected={true}
        className="border border-[var(--ink)] bg-[var(--ink)] px-4 py-2 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white"
      >
        Commercial
      </span>
      <a
        href="/residential"
        role="tab"
        aria-selected={false}
        className="border border-[var(--hairline)] px-4 py-2 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] transition-colors hover:border-[var(--red)] hover:text-[var(--red)]"
      >
        Residential
      </a>
    </div>
  );
}

function PageHero() {
  return (
    <section
      className="relative border-b border-[var(--hairline)] px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-24 lg:px-20 lg:pt-28 lg:pb-32"
      aria-labelledby="commercial-title"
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
              Selected work · Commercial · {PROJECTS.length} projects
            </span>
          </p>
          <h1
            id="commercial-title"
            className="font-display text-[44px] font-bold leading-[0.98] tracking-[-0.03em] text-[var(--ink)] sm:text-[64px] lg:text-[96px]"
          >
            Retail, showrooms &amp;<br />
            <span className="text-[var(--red)]">VIP lounges.</span>
          </h1>
          <div className="mt-8">
            <SegmentSwitch />
          </div>
        </div>
        <div className="col-span-12 space-y-4 font-body text-[15px] leading-[1.6] text-[var(--ink-soft)] lg:col-span-5 lg:pt-6 lg:text-[16px]">
          <p>
            Whatever the nature of your commercial interior — shop, café, restaurant,
            showroom or VIP lounge — YRD delivers design, finishing and fit-out under one
            contract, on time and on cost.
          </p>
          <p>
            Our designers have shipped elegant commercial interiors that respect each
            brand&apos;s identity down to the detail; our construction engineers deliver
            the fit-out with the same discipline.
          </p>
          <p>
            Every project on this page was scoped with the client on day one — and
            delivered inside that scope.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-4">
            <a
              href={PROFILE_URL}
              className="inline-flex items-center gap-2 bg-[var(--ink)] px-5 py-3 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--red)]"
            >
              Download commercial profile
              <span aria-hidden>↓</span>
            </a>
            <a
              href="/#contact"
              className="inline-flex items-center gap-2 border border-[var(--ink)] px-5 py-3 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white"
            >
              Scope your project →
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
      : status === "Under construction"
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
            to="/commercial/$slug"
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
        <span className="ml-3">Project index · Jump to a case</span>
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
            <span className="ml-3">Your next store, showroom or lounge</span>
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
            Start a project
            <span aria-hidden>→</span>
          </a>
          <a
            href={PROFILE_URL}
            className="inline-flex items-center justify-between gap-4 border border-white/40 px-6 py-5 font-body text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-white hover:bg-white/5"
          >
            Download commercial profile
            <span aria-hidden>↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}


/* ─────────────────────────  PAGE  ───────────────────────── */

function CommercialPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--frame)] p-2 pb-24 sm:p-4 md:p-8 md:pb-8 lg:p-10">
      <div className="mx-auto max-w-[1360px] overflow-x-clip bg-[var(--paper)]">
        <SiteHeader
          activeLabel="Commercial"
          activeStyle="border"
          tagline="we think commercial"
        />
        <main>
          <PageHero />
          <IndexRail />
          {PROJECTS.map((p, i) => (
            <ProjectBlock key={p.code} project={p} index={i} />
          ))}
          <CtaBand />
        </main>
        <SiteFooter tagline="commercial" />
      </div>
    </div>
  );
}

