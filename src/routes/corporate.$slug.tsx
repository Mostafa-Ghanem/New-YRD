import { createFileRoute, notFound, useRouter } from "@tanstack/react-router";
import { PROJECTS } from "./corporate.index";
import { toSlug } from "@/lib/project-slug";
import { ProjectDetail } from "@/components/project-detail";
import { SITE_URL } from "@/lib/site-nav";

const BASE = SITE_URL;

export const Route = createFileRoute("/corporate/$slug")({
  loader: ({ params }) => {
    const project = PROJECTS.find((p) => toSlug(p.name) === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Project not found — YRD" }, { name: "robots", content: "noindex" }] };
    }
    const p = loaderData.project;
    const url = `${BASE}/corporate/${params.slug}`;
    const title = `${p.name} — Corporate interior by YRD, ${p.location}`;
    const description = `${p.name} (${p.year}) — ${p.area} corporate interior for ${p.client} in ${p.location}. Turnkey design & fit-out delivered by YRD, Cairo.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:image", content: p.images[0] },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: p.images[0] },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: p.name,
            headline: p.name,
            image: p.images,
            dateCreated: p.year,
            locationCreated: { "@type": "Place", name: p.location },
            creator: { "@type": "Organization", name: "YRD", url: BASE },
            about: `Corporate interior design & construction — ${p.area}, ${p.client}`,
            description: p.description,
            url,
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: BASE },
              { "@type": "ListItem", position: 2, name: "Corporate", item: `${BASE}/corporate` },
              { "@type": "ListItem", position: 3, name: p.name, item: url },
            ],
          }),
        },
      ],
    };
  },
  component: CorporateProjectPage,
  notFoundComponent: NotFound,
  errorComponent: ErrorView,
});

function CorporateProjectPage() {
  const { project } = Route.useLoaderData();
  return <ProjectDetail project={project} category="corporate" allProjects={PROJECTS} />;
}

function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--paper)] px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-[48px] font-bold text-[var(--ink)]">Project not found</h1>
        <p className="mt-4 font-body text-[15px] text-[var(--ink-soft)]">
          That case study doesn&rsquo;t exist. Browse all corporate projects instead.
        </p>
        <a href="/corporate" className="mt-6 inline-flex items-center gap-2 bg-[var(--ink)] px-5 py-3 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-[var(--red)]">
          View Corporate → 
        </a>
      </div>
    </div>
  );
}

function ErrorView({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  console.error(error);
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-[32px] font-bold">Something went wrong</h1>
        <button
          onClick={() => { router.invalidate(); reset(); }}
          className="mt-6 inline-flex items-center gap-2 bg-[var(--ink)] px-5 py-3 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
