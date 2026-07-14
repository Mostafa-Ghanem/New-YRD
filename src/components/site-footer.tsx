import { Link } from "@tanstack/react-router";
import yrdLogo from "@/assets/yrd-logo.webp.asset.json";
import { CONTACTS } from "@/lib/site-nav";

type ProjectLink = { label: string; href: string };

const DEFAULT_PROJECT_LINKS: ProjectLink[] = [
  { label: "Corporate", href: "/corporate" },
  { label: "Commercial", href: "/commercial" },
  { label: "Residential", href: "/residential" },
];

type SiteFooterProps = {
  /** Kicker in the copyright row: "We think {tagline}". */
  tagline?: string;
  /** Optional DOM id (some pages jump to #studio). */
  id?: string;
  /** Overrides the "Our Projects" list. */
  projectLinks?: ProjectLink[];
};

/**
 * Rich 4-column footer used on the home + project index pages.
 */
export function SiteFooter({
  tagline = "corporate",
  id,
  projectLinks = DEFAULT_PROJECT_LINKS,
}: SiteFooterProps) {
  return (
    <footer
      id={id}
      className="border-t border-[var(--hairline)] px-5 py-12 sm:px-8 sm:py-16 lg:px-20"
      aria-label="Site footer"
    >
      <div className="mb-16 grid [grid-template-columns:repeat(12,minmax(0,1fr))] gap-x-2 gap-y-8 sm:gap-8">
        <div className="col-span-12 lg:col-span-6">
          <div className="flex items-center gap-3">
            <img src={yrdLogo.url} alt="YRD" className="h-14 w-auto sm:h-16" />
          </div>
          <p className="mt-6 max-w-[42ch] font-display text-[20px] font-semibold leading-[1.15] tracking-[-0.01em] text-[var(--ink)] sm:text-[24px] lg:text-[32px]">
            Interior design &amp; construction.
            <br />
            Cairo since 1996.
          </p>
        </div>

        <div className="col-span-6 md:col-span-4 lg:col-span-2 font-body text-[12px]">
          <div className="uppercase tracking-[0.14em] text-[var(--meta)]">
            Our Projects
          </div>
          <ul className="mt-4 flex flex-col gap-2 text-[var(--ink)]">
            {projectLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-6 md:col-span-4 lg:col-span-2 font-body text-[12px]">
          <div className="uppercase tracking-[0.14em] text-[var(--meta)]">
            Studio
          </div>
          <div className="mt-4 text-[var(--ink)]">{CONTACTS.addressShort}</div>
          <a
            href={`mailto:${CONTACTS.emails.quote}`}
            className="mt-1 block text-[var(--ink)]"
          >
            {CONTACTS.emails.quote}
          </a>
          <div className="mt-1 text-[var(--ink)]">+20 109 993 3371</div>
        </div>

        <div className="col-span-12 md:col-span-4 lg:col-span-2 font-body text-[12px]">
          <div className="uppercase tracking-[0.14em] text-[var(--meta)]">
            Elsewhere
          </div>
          <ul className="mt-4 flex flex-col gap-2 text-[var(--ink)]">
            <li>
              <a href="#">Instagram ↗</a>
            </li>
            <li>
              <a href="#">LinkedIn ↗</a>
            </li>
            <li>
              <a href="#">Behance ↗</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-2 border-t border-[var(--hairline)] pt-8 font-body text-[11px] uppercase tracking-[0.14em] text-[var(--meta)] md:flex-row">
        <span>
          © {new Date().getFullYear()} YRD · Interior Design &amp; Construction
        </span>
        <span className="flex gap-6">
          <a href="#" className="hover:text-[var(--ink)]">
            Privacy
          </a>
          <a href="#" className="hover:text-[var(--ink)]">
            Terms
          </a>
          <span>We think {tagline}</span>
        </span>
      </div>
    </footer>
  );
}

/**
 * Compact one-line footer used on secondary pages (about, contact, estimate).
 */
export function CompactFooter() {
  return (
    <footer className="border-t border-[var(--hairline)] px-5 py-10 sm:px-8 lg:px-20">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <p className="font-body text-[12px] text-[var(--meta)]">
          © {new Date().getFullYear()} YRD — Yasser Ragab Design. Cairo, Egypt.
        </p>
        <nav className="flex flex-wrap gap-5 font-body text-[12px] text-[var(--meta)]">
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}
