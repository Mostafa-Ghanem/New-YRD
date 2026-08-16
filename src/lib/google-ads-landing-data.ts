import airliquide from "@/assets/airliquide.webp.asset.json";
import anasia from "@/assets/anasia.avif.asset.json";
import homzmart from "@/assets/homzmart.avif.asset.json";
import implementation1 from "@/assets/implementation-1.avif.asset.json";
import implementation2 from "@/assets/implementation-2.avif.asset.json";
import designsHero from "@/assets/designs-hero.avif.asset.json";
import designsInterior from "@/assets/designs-interior.avif.asset.json";

export type LandingPageConfig = {
  slug: string;
  adGroup: string;
  service: "Design" | "Implementation";
  title: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  heroImage: string;
  heroAlt: string;
  proofLine: string;
  benefits: { title: string; body: string }[];
  deliverables: string[];
  process: { step: string; title: string; body: string }[];
  projects: { name: string; meta: string; image: string; alt: string }[];
  faqs: { q: string; a: string }[];
};

const sharedProcess = [
  { step: "01", title: "Brief & site survey", body: "We align scope, operational needs, area, timeline and site conditions before design decisions." },
  { step: "02", title: "Design & technical package", body: "Layouts, visual direction, material selections, drawings and BOQ are developed into an auditable project package." },
  { step: "03", title: "Build & handover", body: "YRD coordinates finishes, MEP and site delivery through snagging and final handover under one accountable team." },
];

const sharedFaqs = [
  { q: "Do you handle design and construction under one team?", a: "Yes. YRD provides turnkey interior design and construction, including architectural finishes, electromechanical coordination and furniture supply when required." },
  { q: "Which areas do you serve?", a: "YRD is based in Cairo and has delivered projects in Egypt and across more than 15 countries in the Middle East, Africa, Europe and Asia." },
  { q: "What happens after I request a quote?", a: "Your project brief is reviewed by the YRD team. We use the scope, area and location to prepare the right next step for design, fit-out or both." },
];

export const LANDING_PAGES: Record<string, LandingPageConfig> = {
  "office-interior-design": {
    slug: "office-interior-design",
    adGroup: "01 | Office Interior Design",
    service: "Design",
    title: "Office Interior Design Company Egypt | YRD",
    metaDescription: "Corporate office interior design by YRD in Cairo. Space planning, 2D/3D design, materials, working drawings and turnkey delivery from a team established in 1996.",
    eyebrow: "Office interior design · Cairo",
    h1: "Office interior design built around how your team works.",
    lead: "From space planning and 3D concepts to technical drawings and execution, YRD turns corporate requirements into a workplace your team can use from day one.",
    heroImage: airliquide.url,
    heroAlt: "Corporate office interior designed by YRD for Air Liquide",
    proofLine: "Corporate interiors since 1996 · Projects delivered across 15+ countries",
    benefits: [
      { title: "Space before style", body: "Layouts start with circulation, team needs and the best use of the available area — not decoration alone." },
      { title: "Brand-aligned design", body: "Materials, lighting, furniture and visual language are developed around your company and operational brief." },
      { title: "Buildable documentation", body: "2D/3D concepts progress into working drawings, specifications and BOQs that can move into execution." },
      { title: "Design + build continuity", body: "The same team can carry the approved design through fit-out, reducing the handoff gap between designer and contractor." },
    ],
    deliverables: ["Space planning", "2D layouts", "3D visualisation", "Material & sample boards", "Working drawings", "BOQ & specifications", "MEP coordination", "Fit-out option"],
    process: sharedProcess,
    projects: [
      { name: "Air Liquide HQ", meta: "1,350 m² · New Cairo · 2023", image: airliquide.url, alt: "Air Liquide headquarters interior by YRD" },
      { name: "Anasia HQ", meta: "1,100 m² · Badr City · 2022", image: anasia.url, alt: "Anasia headquarters interior by YRD" },
      { name: "Homzmart HQ", meta: "1,650 m² · Maadi · 2021", image: homzmart.url, alt: "Homzmart headquarters interior by YRD" },
    ],
    faqs: [
      { q: "Can YRD design only, without construction?", a: "Yes. The design scope can include layouts, 3D views, construction drawings, material specifications and BOQs. Fit-out can be quoted separately when required." },
      { q: "Do you design corporate headquarters and smaller offices?", a: "Yes. YRD's corporate portfolio includes headquarters, offices and compact workplace projects at different scales." },
      ...sharedFaqs,
    ],
  },
  "office-fit-out": {
    slug: "office-fit-out",
    adGroup: "02 | Office Fit-Out & Turnkey",
    service: "Implementation",
    title: "Office Fit-Out Company Egypt | Turnkey YRD",
    metaDescription: "Turnkey office fit-out in Cairo by YRD. Architectural finishes, MEP works, BOQ, site management, furnishing and handover under one accountable team.",
    eyebrow: "Office fit-out & turnkey · Cairo",
    h1: "Office fit-out from approved design to finished workplace.",
    lead: "One team coordinates architectural finishes, MEP works, procurement, site execution and handover — reducing the coordination risk between multiple contractors.",
    heroImage: implementation1.url,
    heroAlt: "Office fit-out and interior construction by YRD",
    proofLine: "Turnkey interior construction · Architectural + MEP works · Since 1996",
    benefits: [
      { title: "One accountable team", body: "Design intent, BOQ, MEP coordination and site execution stay connected under one delivery structure." },
      { title: "Clear scope & BOQ", body: "The execution package is built around measured quantities, material specifications and a defined project scope." },
      { title: "Multi-trade coordination", body: "Architectural finishes and electromechanical works are coordinated instead of being managed as disconnected packages." },
      { title: "Handover-ready finish", body: "Execution runs through snagging, final touches and handover, with furniture supply available when part of the scope." },
    ],
    deliverables: ["Architectural finishes", "Electrical works", "HVAC coordination", "Firefighting coordination", "Plumbing works", "Custom joinery", "Site management", "Snagging & handover"],
    process: sharedProcess,
    projects: [
      { name: "Homzmart HQ", meta: "1,650 m² · Maadi · 2021", image: homzmart.url, alt: "Homzmart office fit-out delivered by YRD" },
      { name: "Air Liquide HQ", meta: "1,350 m² · New Cairo · 2023", image: airliquide.url, alt: "Air Liquide office fit-out by YRD" },
      { name: "Corporate implementation", meta: "Design · MEP · Finishes · Handover", image: implementation2.url, alt: "YRD interior construction and fit-out work" },
    ],
    faqs: [
      { q: "Can you execute an office design prepared by another consultant?", a: "YRD can review the available design package and scope the implementation. Technical coordination and BOQ clarity are checked before execution." },
      { q: "Does fit-out include MEP works?", a: "YRD's implementation services include architectural finishing and electromechanical works, with the exact package defined in the project BOQ." },
      ...sharedFaqs,
    ],
  },
  "workspace-design": {
    slug: "workspace-design",
    adGroup: "03 | Workspace Design & Planning",
    service: "Design",
    title: "Office Space Planning & Workspace Design | YRD Egypt",
    metaDescription: "Office space planning and corporate workspace design by YRD. Smarter layouts for circulation, focus, collaboration and future growth, backed by turnkey delivery.",
    eyebrow: "Workspace design & space planning",
    h1: "Use every square metre of your office more intelligently.",
    lead: "YRD plans corporate workplaces around people, workflow, circulation, meeting needs and future growth — then translates the strategy into a complete interior design package.",
    heroImage: designsHero.url,
    heroAlt: "Modern corporate workspace and office space planning by YRD",
    proofLine: "Workspace planning · Corporate interiors · Cairo studio established in 1996",
    benefits: [
      { title: "Better area utilisation", body: "Planning starts with headcount, functions, circulation and adjacency so the available area works harder." },
      { title: "Focus + collaboration", body: "Work settings are balanced for concentrated work, meetings, collaboration and shared team functions." },
      { title: "Plan for change", body: "Layouts consider flexibility and growth instead of locking the office into a single operating pattern." },
      { title: "From plan to interior", body: "Space planning connects directly to material, lighting, furniture and technical design for a coherent final workplace." },
    ],
    deliverables: ["Workplace brief", "Space allocation", "Adjacency planning", "2D layouts", "Meeting & focus zones", "Furniture planning", "3D visualisation", "Technical drawings"],
    process: sharedProcess,
    projects: [
      { name: "Anasia HQ", meta: "1,100 m² · Badr City · 2022", image: anasia.url, alt: "Anasia office workspace planning by YRD" },
      { name: "Air Liquide HQ", meta: "1,350 m² · New Cairo · 2023", image: airliquide.url, alt: "Air Liquide corporate workspace by YRD" },
      { name: "Corporate design studies", meta: "Layouts · 3D · Technical design", image: designsInterior.url, alt: "YRD corporate office planning and interior design" },
    ],
    faqs: [
      { q: "What information do you need to start space planning?", a: "A useful starting brief includes area, headcount, departments, meeting requirements, special rooms, growth expectations and any existing drawings or site information." },
      { q: "Can the space plan be developed before the full interior design?", a: "Yes. Layout planning is an early design stage and can be reviewed and approved before the visual and technical design is developed further." },
      ...sharedFaqs,
    ],
  },
};
