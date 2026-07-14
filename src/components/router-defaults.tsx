import { Link, useRouter } from "@tanstack/react-router";
import { useEffect } from "react";
import { reportLovableError } from "../lib/lovable-error-reporting";

/**
 * Fallback shown when a route throws and does not declare its own errorComponent.
 * TanStack requires `defaultErrorComponent` on the router.
 */
export function DefaultErrorComponent({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  const router = useRouter();

  useEffect(() => {
    // eslint-disable-next-line no-console
    console.error(error);
    reportLovableError(error, { boundary: "router_default_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--paper)] px-4">
      <div className="max-w-md text-center">
        <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--red)]">
          Something went wrong
        </p>
        <h1 className="mt-3 font-display text-[32px] font-bold leading-tight tracking-tight text-[var(--ink)] lg:text-[40px]">
          This page didn&apos;t load.
        </h1>
        <p className="mt-4 font-body text-[14px] leading-[1.7] text-[var(--ink-soft)]">
          A temporary issue stopped this section from rendering. Try again — if it
          keeps happening, please contact us and mention the page URL.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center gap-2 bg-[var(--ink)] px-5 py-3 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--red)]"
          >
            Try again →
          </button>
          <Link
            to="/"
            className="inline-flex items-center gap-2 border border-[var(--ink)] px-5 py-3 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-white"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

/**
 * Fallback shown when a route throws `notFound()` and does not declare
 * its own notFoundComponent.
 */
export function DefaultNotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--paper)] px-4">
      <div className="max-w-md text-center">
        <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--red)]">
          404 · Not found
        </p>
        <h1 className="mt-3 font-display text-[40px] font-bold leading-none tracking-tight text-[var(--ink)] lg:text-[56px]">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-4 font-body text-[14px] leading-[1.7] text-[var(--ink-soft)]">
          The link may be outdated or the project has been archived.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-[var(--ink)] px-5 py-3 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--red)]"
          >
            Home
          </Link>
          <Link
            to="/corporate"
            className="inline-flex items-center gap-2 border border-[var(--ink)] px-5 py-3 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-white"
          >
            View projects
          </Link>
        </div>
      </div>
    </div>
  );
}
