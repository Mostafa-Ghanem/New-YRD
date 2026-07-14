import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toSlug } from "@/lib/project-slug";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileMenu } from "@/components/mobile-menu";
import { StickyMobileCTA } from "@/components/sticky-mobile-cta";
import { SITE_NAV_FULL } from "@/lib/site-nav";


export const Route = createFileRoute("/corporate/")({
  head: () => ({
    meta: [
      { title: "Corporate Interiors — YRD · 15+ delivered HQs across MENA" },
      {
        name: "description",
        content:
          "Turnkey corporate interior design & fit-out projects by YRD — Airliquide, Elsewedy, Anasia, Homzmart, TPAY, PWC and more. Cairo studio, since 1996.",
      },
      { property: "og:title", content: "Corporate Interiors — YRD" },
      {
        property: "og:description",
        content:
          "Selected corporate HQ interior projects delivered turnkey by YRD across Egypt & KSA.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CorporatePage,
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
    name: "Airliquide HQ",
    year: "2023",
    client: "Airliquide",
    area: "1,350 m²",
    location: "Sodic Town — New Cairo",
    status: "Completed",
    description:
      "Airliquide, a leader in medical gases, entrusted YRD with the design of its new HQ in the Sodic administrative complex. The scheme rejects hierarchical space allocation in favour of equality — open floors for every employee, with meeting rooms as the only closed volumes, sized from two people up to thirteen. A calm palette of greys, light wood and full carpeting delivers a quiet, focused work environment, with open zones distributed along the façade to work under daylight.",
    images: [
      "/__l5e/assets-v1/53a9d265-2f58-494d-b9e6-f07de008af2e/1-airliquide-1-0c205c.webp",
      "/__l5e/assets-v1/5f2cede3-dab9-49f2-a688-5bcf3db5614f/1-airliquide-2-3f3b73.webp",
      "/__l5e/assets-v1/f09fff4d-c6de-4cf1-88a1-610803fc6200/1-airliquide-3-9fac8f.webp",
      "/__l5e/assets-v1/f61580ee-0dfc-4203-ad5f-3642847c670a/1-airliquide-4-be9e91.webp",
      "/__l5e/assets-v1/106de727-4027-4e63-b2c6-b46e2c125884/1-airliquide-5-2bb766.webp",
      "/__l5e/assets-v1/bb48742f-2073-4e72-981a-7cf39c1e56bb/1-airliquide-6-a55350.webp",
      "/__l5e/assets-v1/1101ff62-745b-4059-89f7-905b25318eef/1-airliquide-7-scaled-130811.webp",
      "/__l5e/assets-v1/a12bec72-01d1-4af4-be0f-caea4eba8a72/1-airliquide-8-52e776.webp",
    ],
  },
  {
    code: "02",
    name: "Elsewedy Electrometer HQ",
    year: "2024",
    client: "Elsewedy Electrometer Group",
    area: "1,000 m²",
    location: "Cairo",
    status: "Under construction",
    description:
      "A global leader in metering solutions and energy management for over 20 years, EMG asked YRD to design a headquarters that reflects its vision and international impact. Reception combines warm wood, minimalist furnishings and integrated lighting; the collaborative floor pairs ergonomic seating and dynamic lighting with a centrepiece green wall for sustainability. The executive meeting room blends neutral tones, natural lighting and a global map mural marking EMG’s international reach.",
    images: [
      "/__l5e/assets-v1/733f8d48-8495-4f1b-a63b-e5cafa74909d/2-Elswedy2-1-ab041b.webp",
      "/__l5e/assets-v1/6ff88c11-b369-4c19-bb05-4a549dad5e5a/2-Elswedy2-2-19f585.webp",
      "/__l5e/assets-v1/e4c895c2-f1e5-48b0-8630-16fa94ed903a/2-Elswedy2-3-2edf11.webp",
      "/__l5e/assets-v1/f4d22f03-4bbc-49be-9433-82dc45e6ff99/2-Elswedy2-4-6a1387.webp",
      "/__l5e/assets-v1/6160d039-97c9-4d87-9dfb-b842227e28f3/2-Elswedy2-5-3466b1.webp",
    ],
  },
  {
    code: "03",
    name: "Digital Gov. Building — Concept",
    year: "2023",
    client: "Saudi Digital Government Authority",
    area: "3,500 m²",
    location: "Riyadh, KSA",
    status: "Under construction",
    description:
      "YRD prepared the interior design concept for Saudi Arabia’s Digital Government Authority building in Riyadh (via Tools & Solution). The building supports technological activities aligned with Vision 2030, and the concept deploys the latest display systems throughout — an Emerging Lab for high-impact research, an Immersion Lab connecting the physical to the digital, and training halls reimagined for stronger trainer–trainee interaction.",
    images: [
      "/__l5e/assets-v1/72252fe8-e8b3-4039-9941-b490116ded78/1-DIGITAL-1-d4030a.jpg",
      "/__l5e/assets-v1/2d6a234c-8134-4a9b-b431-189a1e1b89f9/1-DIGITAL-2-c97268.jpg",
      "/__l5e/assets-v1/0343ae87-415f-4a70-87ca-5a22a10c8ae2/1-DIGITAL-3-681df2.jpg",
      "/__l5e/assets-v1/57bd1eb5-edfc-4e95-af44-374dc89a796e/1-DIGITAL-4-d37826.jpg",
      "/__l5e/assets-v1/0219cc7a-6f05-4dc5-b559-f66b4c9bd7fe/1-DIGITAL-5-19d275.jpg",
      "/__l5e/assets-v1/2282bcb4-fd94-4b6a-99da-1f66cbb37c99/1-DIGITAL-6-788f47.jpg",
      "/__l5e/assets-v1/7eb52b38-bec1-4126-9b1d-56cb0c082cff/1-DIGITAL-7-d43eb4.jpg",
    ],
  },
  {
    code: "04",
    name: "Paxton Headquarters",
    year: "2024",
    client: "Paxton LLC.",
    area: "150 m²",
    location: "Hyde Park Business District",
    status: "Under construction",
    description:
      "A sleek, modern workspace for Paxton — a leader in pharmaceuticals, cosmeceuticals and medical devices. The scheme opens with a warm-wood reception softened by greenery and glass partitions, backed by one-to-one alcoves for focused discussions, ergonomic workstations in a neutral, biophilic palette, and soundproof meeting rooms with integrated technology.",
    images: [
      "/__l5e/assets-v1/75d2590d-8282-447b-9f59-6a09ce559c2f/4-Paxton-1-229963.webp",
      "/__l5e/assets-v1/d1053388-34a2-496d-96a1-e531c18029af/4-Paxton-2-7a4dc3.webp",
      "/__l5e/assets-v1/205a62d3-144c-4dd7-82df-3b41a4d5d59c/4-Paxton-3-a1844b.webp",
      "/__l5e/assets-v1/e6212b5a-4b36-4496-a80b-3b378a647e9c/4-Paxton-4-1c01d9.webp",
    ],
  },
  {
    code: "05",
    name: "Anasia Headquarters",
    year: "2022",
    client: "Anasia",
    area: "1,100 m²",
    location: "Badr City",
    status: "Completed",
    description:
      "A design-and-build project for Anasia’s four-floor steel-structured HQ in Badr City. Rather than hide the industrial DNA, YRD emphasised it — corrugated iron sheets, exposed iron ceilings, OSB wood cladding and bespoke furniture were deployed across the building, delivering an office atmosphere far from the traditional corporate template.",
    images: [
      "/__l5e/assets-v1/703740cf-f6fb-43ad-8142-a94c92f6e91a/1-Anasia-1-0dcba6.avif",
      "/__l5e/assets-v1/06019615-9632-4f31-97a0-6c7b9d1cd028/1-Anasia-2-90a2c7.avif",
      "/__l5e/assets-v1/42e3e58d-6088-40dd-8346-c2b1443dd041/1-Anasia-3-85beae.avif",
      "/__l5e/assets-v1/171d2bc4-0ac4-431f-902d-e202dded565f/1-Anasia-4-b2e169.avif",
      "/__l5e/assets-v1/df133088-9f32-415c-8f94-d19cd45c90a1/1-Anasia-5-94329f.avif",
      "/__l5e/assets-v1/e7254a66-71d6-480f-87a7-77978c9da1c2/1-Anasia-6-abda66.avif",
      "/__l5e/assets-v1/3be6d8ca-0cf0-4b5b-a5e2-627af54f18ce/1-Anasia-7-7fe1b7.avif",
    ],
  },
  {
    code: "06",
    name: "El Helow HQ",
    year: "2021",
    client: "El Helow Group",
    area: "1,000 m²",
    location: "New Cairo",
    status: "Completed",
    description:
      "Design and implementation for El Helow Group’s headquarters, built around varying open and closed spaces distributed across the façade for a distinctive, motivating atmosphere. The logo’s blue is carried onto glass walls and wooden slats set against an industrial ceiling; brown wood cladding, partitions and matt beige porcelain floors add the warmth.",
    images: [
      "/__l5e/assets-v1/b2005500-02b5-46d9-b6aa-a4971fa58149/2-elhelow-1-7db0c3.avif",
      "/__l5e/assets-v1/e1e8e1fc-faed-490d-9da6-d291112fa108/2-elhelow-2-edb7c6.avif",
      "/__l5e/assets-v1/05979e3b-6e3c-40a4-a674-073349547052/2-elhelow-3-fcafaa.avif",
      "/__l5e/assets-v1/a30a469c-5d68-4882-b9b2-e0ab75816c2e/2-elhelow-4-7d9f7c.avif",
      "/__l5e/assets-v1/7e2c18ba-cf02-4780-b421-bea829c96448/2-elhelow-5-741880.avif",
      "/__l5e/assets-v1/9e70440c-9df0-430c-81ed-013413b824bb/2-elhelow-6-72b154.avif",
      "/__l5e/assets-v1/840ffaa9-5954-412e-9bfd-a01b361b364c/2-elhelow-8-04768d.avif",
      "/__l5e/assets-v1/a794c79f-41de-41f4-8de9-a15ffa426e3d/2-elhelow-9-2bca43.avif",
    ],
  },
  {
    code: "07",
    name: "Masria Office Space",
    year: "2019",
    client: "Masria for Cards",
    area: "1,100 m²",
    location: "New Cairo",
    status: "Completed",
    description:
      "Three months from inspection to handover. YRD applied an open-plan strategy — private only for managers and meeting rooms — and leaned on an industrial concept to control cost while giving the company a distinctive, modern identity. The reception faces the entry to showcase the brand, and the waiting area doubles as a product-timeline gallery.",
    images: [
      "/__l5e/assets-v1/14e590e4-59ca-4686-afd4-aafdcb20354d/3-Masria-1-2c2d45.avif",
      "/__l5e/assets-v1/433f7bc8-3ea0-407c-aaf0-752a6e319bb8/3-Masria-2-df1a39.avif",
      "/__l5e/assets-v1/447ae39b-8744-48c2-b666-b141ba40cf33/3-Masria-3-9e473f.avif",
      "/__l5e/assets-v1/f32ca0e9-ee57-4d8f-99d0-a81601b37565/3-Masria-4-ce5a5a.avif",
    ],
  },
  {
    code: "08",
    name: "Elsewedy Office Building",
    year: "2022",
    client: "Elsewedy Electrometer",
    area: "1,600 m²",
    location: "6 October City",
    status: "Under construction",
    description:
      "A four-floor, 1,600 m² office building for Elsewedy Electrometer, planned to maximise usable area against multiple, competing programme requirements. YRD reworked the structure to avoid excess columns, mapped inter-departmental connections onto the floor plates, and adopted an open-plan strategy for team communication with closed manager and meeting rooms. Daylight, red brand accents on grey backgrounds, and warm wood tie the identity together.",
    images: [
      "/__l5e/assets-v1/239939bd-52b5-4538-bc20-4ed1ec3ec9c2/4-ELSWEDY-1-9bd30a.avif",
      "/__l5e/assets-v1/0ee4095d-3ad1-4480-85af-774c7ba51a54/4-ELSWEDY-6-8750a8.avif",
    ],
  },
  {
    code: "09",
    name: "CCC Office",
    year: "2022",
    client: "CCC",
    area: "90 m²",
    location: "New Cairo",
    status: "Completed",
    description:
      "A tight 90 m² brief — maximum staff capacity plus a meeting room, kitchenette and toilet, while keeping a feel of spaciousness. Workstations were distributed along the façade to work under daylight; the modern language keeps straight lines and simple material colours.",
    images: [
      "/__l5e/assets-v1/5482752a-aadb-4927-94fa-be4841b033c1/5-CCC-1-dbcf2e.avif",
      "/__l5e/assets-v1/d736a7f6-0f35-43e0-8619-ad536faad89b/5-CCC-2-57af6f.avif",
      "/__l5e/assets-v1/1206fbfc-0d82-4adc-8486-43a19a6f168e/5-CCC-3-45677e.avif",
      "/__l5e/assets-v1/f7760acc-d742-49c6-bc75-3fd626ec2a90/5-CCC-4-986abf.avif",
    ],
  },
  {
    code: "10",
    name: "Homzmart HQ",
    year: "2021",
    client: "Homzmart",
    area: "1,650 m²",
    location: "Ring Road — Maadi",
    status: "Completed",
    description:
      "1,650 m² for a fast-growing startup — modern, casual and calibrated for a young team. Bespoke furniture units were designed for the project to signal difference in the sector, and painted-white industrial ceilings with gypsum and wood accents lifted the low ceiling constraint.",
    images: [
      "/__l5e/assets-v1/bfb1164d-2731-4585-b390-5d98139c50f5/6-homzmart-1-2c6f14.avif",
      "/__l5e/assets-v1/481ced19-4875-4aad-ac55-c499717e83a3/6-homzmart-2-8e5ead.avif",
      "/__l5e/assets-v1/59b33cff-647c-410f-b53b-59efa67aef5e/6-homzmart-3-259fcc.avif",
      "/__l5e/assets-v1/eba1441e-f9e0-4623-8dc4-194c3bc7cd74/6-homzmart-4-f8dde4.avif",
    ],
  },
  {
    code: "11",
    name: "Akhnaton School",
    year: "2022",
    client: "Akhnaton School",
    area: "2,741 m²",
    location: "New Cairo",
    status: "Not started",
    description:
      "A renovation proposal to move Akhnaton Language Schools from an ageing baseline to an ultra-modern reception and public-space language — printed glass, golden curved-line cladding on reception columns, and a re-planned counter position to fix circulation defects caused by legacy columns at the entrance.",
    images: [
      "/__l5e/assets-v1/6d9daadb-e7ba-49d3-972b-e9e92a01a43f/7-AKHNATON-1-47dd6b.avif",
      "/__l5e/assets-v1/a208b668-84ce-4610-aaff-9e486069ad7a/7-AKHNATON-2-a4510c.avif",
      "/__l5e/assets-v1/f854ef80-1dd3-45f8-a9f8-14303bb25307/7-AKHNATON-3-1c9934.avif",
      "/__l5e/assets-v1/d5ce9682-7ec8-4fa8-b85d-fbbe2ce5ca83/7-AKHNATON-4-1965db.avif",
    ],
  },
  {
    code: "12",
    name: "TPAY Office Space",
    year: "2020",
    client: "TPAY",
    area: "1,870 m²",
    location: "New Cairo",
    status: "Completed",
    description:
      "A five-floor design-and-build for TPAY’s headquarters, tuned to maximise every square metre. Ground floor holds the main entrance and meeting rooms; the first floor houses senior management; the remaining floors are open plate for the wider team. Each floor has an internal breaking area plus external recreation space. Light grey walls with white furniture keep the interior bright; the logo’s diagonals inform wall design; brand colours land in carpet, furniture and pendant lighting.",
    images: [
      "/__l5e/assets-v1/af0f0897-d001-4964-8151-36a00d7436fd/9-TPAY-1-ee7993.avif",
      "/__l5e/assets-v1/ceec316d-ddb8-4c69-957a-471494364cc7/9-TPAY-2-15af51.avif",
    ],
  },
  {
    code: "13",
    name: "Net Pulse Office",
    year: "2018",
    client: "Net Pulse",
    area: "160 m²",
    location: "New Cairo",
    status: "Completed",
    description:
      "Two months from design to handover. The brief was to preserve as much of the existing shell — floors, HVAC, lighting, doors, glass — to control cost. Manager offices were positioned to overlook the outer garden; staff open space anchors the internal court alongside reception. The company’s blue is carried through phenyl film on doors and glass.",
    images: [
      "/__l5e/assets-v1/25645ecf-0157-4364-b14b-c2334d9caab3/11-NetPulse-1-a7186e.avif",
      "/__l5e/assets-v1/0ba902d9-e8dc-46e4-947f-3f2146ef5a9f/11-NetPulse-2-fa3bac.avif",
    ],
  },
  {
    code: "14",
    name: "Ghonaim Group Office",
    year: "2018",
    client: "Ghonaim Group",
    area: "185 m²",
    location: "New Cairo",
    status: "Completed",
    description:
      "Two months, tight footprint, a long list of client needs and a large team — resolved through disciplined space distribution with no wasted area. The meeting room connects directly to the general director’s office for easy movement and preserved privacy; a plumbing riser inside the director’s room was reframed as a wooden bookcase with wallpaper and lighting spots, turning a defect into a signature backdrop.",
    images: [
      "/__l5e/assets-v1/f8c41f08-12f1-48be-beb2-f700e74e2cdf/15-Ghonaim-1-CAIRO-55ebd1.avif",
      "/__l5e/assets-v1/78042757-f69e-4c35-990e-20425be89f13/15-Ghonaim-2-CAIRO-e877a9.avif",
    ],
  },
  {
    code: "15",
    name: "YRD Office Space",
    year: "2016",
    client: "YRD",
    area: "450 m²",
    location: "New Cairo",
    status: "Completed",
    description:
      "Our own studio — a working answer to the question “can you run a corporate practice out of a residential building?” Entrance separated from the residential lobby, landscape tuned to signal the administrative character, walls demolished for an open plan with glass-and-brick partitions, an internal kitchenette overlooking the workstations, and a back garden reclaimed as a staff break area. Open black-painted ceilings, grey brick, white furniture and dark walnut.",
    images: [
      "/__l5e/assets-v1/33e83dae-f6d4-4ce6-bf05-6313dccb4ea3/12-YRD-1-3156d6.avif",
      "/__l5e/assets-v1/bc96f173-fb46-47f0-b631-a014408e00fc/12-YRD-2-8fc5ee.avif",
      "/__l5e/assets-v1/44fcafcf-f8c3-4528-8fa1-ecdb9116c1cf/12-YRD-3-5862cf.avif",
    ],
  },
  {
    code: "16",
    name: "Systra Branch",
    year: "2016",
    client: "Systra",
    area: "650 m²",
    location: "New Cairo",
    status: "Completed",
    description:
      "The Cairo branch of international engineering firm Systra, delivered in three months from design to imported-furniture supply. The plan mirrors Systra’s project-team operating model — repeated work units, each with a team area, manager office and assistant office — kept intentionally simple to lean into the Nile view. The brand red anchors wall signage and floor carpets.",
    images: [
      "/__l5e/assets-v1/2adc2df5-7136-4351-bb87-8cd0dcfe34dc/13-Systra-1-ae1396.avif",
      "/__l5e/assets-v1/1327fc64-9de2-48ec-8b63-e85ffbeab103/13-Systra-2-78e87c.avif",
    ],
  },
  {
    code: "17",
    name: "PWC Branch (Bid Design)",
    year: "2018",
    client: "PricewaterhouseCoopers",
    area: "295 m²",
    location: "Alexandria",
    status: "Not started",
    description:
      "YRD’s design entry for the PWC Alexandria Design-and-Build tender. The plate was constrained by a narrow, low-ceilinged middle zone — resolved by applying open space before and after the pinch and repurposing the middle as a beverage break area. The PWC identity is translated through custom lighting in reception, workstation separators in logo tones, and phenyl-printed percentage signs on the glass walls.",
    images: [
      "/__l5e/assets-v1/949f35b9-9f62-40dc-97dd-bf22bd018158/14-PWC-1-e1193a.avif",
      "/__l5e/assets-v1/6739989f-fcac-4ec5-a319-9f5a85abf0d9/14-PWC-2-d5eb98.avif",
    ],
  },
  {
    code: "18",
    name: "Menaitech Office",
    year: "2023",
    client: "Menaitech",
    area: "330 m²",
    location: "Azad Compound — New Cairo",
    status: "Under construction",
    description:
      "Menaitech’s medium-sized office fit its brief on paper, but YRD pushed the plate further — expanding capacity for more activity and headcount without congestion, through open planning broken only by glass-fronted meeting rooms and manager offices overlooking a daylit terrace. An exposed ceiling absorbs the low structural height and eases future modifications; grey matte porcelain meets grey carpet in the closed rooms; wooden claddings warm walls and ceilings. A triangular meeting table with a tree at its centre becomes the room’s focal point.",
    images: [
      "/__l5e/assets-v1/d0e63e69-d781-4115-a5f6-172955af9f38/3-meniatech-1-9e6066.jpg",
      "/__l5e/assets-v1/6f675f36-4ce7-4228-bce3-3bf0c60dc954/3-MENIATECH-2--4d5027.jpg",
      "/__l5e/assets-v1/1bc392e7-b700-4923-aa0a-f6f0a65e2bfb/3-MENIATECH-3--fed5e0.jpg",
    ],
  },
];

const PROFILE_URL =
  "https://drive.google.com/uc?export=download&id=1A2w9le_8y-tV1hVCmpid3Gl2IO6KFols";

/* ─────────────────────────  COMPONENTS  ───────────────────────── */


function PageHero() {
  return (
    <section
      className="relative border-b border-[var(--hairline)] px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-24 lg:px-20 lg:pt-28 lg:pb-32"
      aria-labelledby="corporate-title"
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
            <span className="ml-3">Selected work · Corporate · {PROJECTS.length} projects</span>
          </p>
          <h1
            id="corporate-title"
            className="font-display text-[44px] font-bold leading-[0.98] tracking-[-0.03em] text-[var(--ink)] sm:text-[64px] lg:text-[96px]"
          >
            Corporate interiors,<br />
            <span className="text-[var(--red)]">delivered turnkey.</span>
          </h1>
          <div className="mt-8 flex flex-wrap items-center gap-2" role="tablist" aria-label="Work segments">
            <span aria-selected={true} role="tab" className="border border-[var(--ink)] bg-[var(--ink)] px-4 py-2 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white">Corporate</span>
            <a href="/commercial" role="tab" aria-selected={false} className="border border-[var(--hairline)] px-4 py-2 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] transition-colors hover:border-[var(--red)] hover:text-[var(--red)]">Commercial</a>
            <a href="/residential" role="tab" aria-selected={false} className="border border-[var(--hairline)] px-4 py-2 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] transition-colors hover:border-[var(--red)] hover:text-[var(--red)]">Residential</a>
          </div>
        </div>
        <div className="col-span-12 space-y-4 font-body text-[15px] leading-[1.6] text-[var(--ink-soft)] lg:col-span-5 lg:pt-6 lg:text-[16px]">
          <p>
            Over the years, YRD has completed many turnkey interior projects for corporate
            office spaces — each one shaped to the client’s nature, sector and programme.
          </p>
          <p>
            Our interior designers develop bespoke design concepts; the finishes are built
            to industry standards, and the furniture supply and fit-out are chosen to serve
            the concept rather than compete with it.
          </p>
          <p>
            Most of these projects were delivered under time and cost pressures agreed with
            the client at day one — and delivered inside them.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-4">
            <a
              href={PROFILE_URL}
              className="inline-flex items-center gap-2 bg-[var(--ink)] px-5 py-3 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--red)]"
            >
              Download corporate profile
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
        {/* Text column */}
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
            to="/corporate/$slug"
            params={{ slug: toSlug(project.name) }}
            className="mt-6 inline-flex items-center gap-2 border-b border-[var(--ink)] pb-1 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] transition-colors hover:border-[var(--red)] hover:text-[var(--red)]"
          >
            Full case study
            <span aria-hidden>→</span>
          </Link>
        </div>

        {/* Gallery */}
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
                    i === active
                      ? "border-[var(--red)]"
                      : "border-[var(--hairline)] hover:border-[var(--ink)]"
                  }`}
                >
                  <img
                    src={src}
                    alt=""
                    loading="lazy"
                    className="block size-full object-cover"
                  />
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
            <span className="ml-3">Your next corporate HQ</span>
          </p>
          <h2 className="font-display text-[36px] font-bold leading-[1.02] tracking-[-0.02em] sm:text-[48px] lg:text-[72px]">
            Bring us your programme.<br />
            We’ll send back a scoped proposal in 2 days.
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
            Download corporate profile
            <span aria-hidden>↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}


/* ─────────────────────────  PAGE  ───────────────────────── */

function CorporatePage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--frame)] p-2 pb-24 sm:p-4 md:p-8 md:pb-8 lg:p-10">
      <div className="mx-auto max-w-[1360px] overflow-x-clip bg-[var(--paper)]">
        <SiteHeader
          activeLabel="Corporate"
          activeStyle="border"
          tagline="we think corporate"
        />
        <main>
          <PageHero />
          <IndexRail />
          {PROJECTS.map((p, i) => (
            <ProjectBlock key={p.code} project={p} index={i} />
          ))}
          <CtaBand />
        </main>
        <SiteFooter tagline="corporate" />
      </div>
    </div>
  );
}

