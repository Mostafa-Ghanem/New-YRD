import { createFileRoute, notFound } from "@tanstack/react-router";
import { AdsLandingPage } from "@/components/ads-landing-page";
import { LANDING_PAGES } from "@/lib/google-ads-landing-data";
import { SITE_URL } from "@/lib/site-nav";

export const Route = createFileRoute("/ads/$slug")({
  loader: ({ params }) => {
    const page = LANDING_PAGES[params.slug];
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const url = `${SITE_URL}/ads/${loaderData.slug}`;
    return {
      meta: [
        { title: loaderData.title },
        { name: "description", content: loaderData.metaDescription },
        { name: "robots", content: "noindex,follow" },
        { property: "og:title", content: loaderData.title },
        { property: "og:description", content: loaderData.metaDescription },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { property: "og:image", content: loaderData.heroImage },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [
        { rel: "canonical", href: url },
        { rel: "preload", as: "image", href: loaderData.heroImage, fetchpriority: "high" },
      ],
    };
  },
  component: LandingRoute,
});

function LandingRoute() {
  const page = Route.useLoaderData();
  return <AdsLandingPage page={page} />;
}
