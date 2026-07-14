import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import yrdLogo from "@/assets/yrd-logo.webp.asset.json";
import type { NavItem } from "@/lib/site-nav";
import { SITE_NAV } from "@/lib/site-nav";
import { MobileMenu } from "@/components/mobile-menu";
import { StickyMobileCTA } from "@/components/sticky-mobile-cta";

export type HeaderCTA = {
  short: string;
  long?: string;
  href: string;
  external?: boolean;
};

const DEFAULT_CTA: HeaderCTA = {
  short: "Free Quote",
  long: "Get a free quote",
  href: "/estimate",
};

type SiteHeaderProps = {
  nav?: NavItem[];
  /** Label of the NAV item (or child) to visually mark as current page. */
  activeLabel?: string;
  activeStyle?: "underline" | "border";
  /** Small tagline in the logo cluster (hidden below lg). */
  tagline?: string;
  cta?: HeaderCTA;
  /** Render the sticky bottom mobile CTA. Default true. */
  showStickyCTA?: boolean;
};

/**
 * Site-wide header. Renders:
 *   - full inline nav (with dropdowns) at lg+
 *   - hamburger + MobileMenu below lg (mobile + tablet)
 *   - sticky bottom CTA on mobile
 * Manages its own mobile-menu state and scroll shadow — pages just drop it in.
 */
export function SiteHeader({
  nav = SITE_NAV,
  activeLabel,
  activeStyle = "underline",
  tagline = "Cairo since 1996",
  cta = DEFAULT_CTA,
  showStickyCTA = true,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [menuOpen]);

  const activeCls =
    activeStyle === "border"
      ? "border-b-2 border-[var(--red)] pb-[6px] -mb-[8px]"
      : "underline underline-offset-[6px] decoration-[var(--red)] decoration-2";

  const isChildActive = (item: NavItem) =>
    !!item.children?.some((c) => c.label === activeLabel);

  return (
    <>
      <header
        className={`sticky top-0 z-40 flex h-[64px] items-center justify-between border-b bg-[var(--paper)]/95 px-4 backdrop-blur transition-colors sm:h-[72px] sm:px-6 md:h-[80px] md:px-10 lg:h-[88px] lg:px-20 ${
          scrolled ? "border-[var(--hairline)]" : "border-transparent"
        }`}
      >
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="YRD home">
          <img
            src={yrdLogo.url}
            alt="YRD"
            className="h-11 w-auto shrink-0 sm:h-12 md:h-14 lg:h-16"
          />
          <span className="hidden truncate text-[10px] uppercase tracking-[0.14em] text-[var(--meta)] lg:inline">
            {tagline}
          </span>
        </Link>

        {/* Desktop nav — lg+ only */}
        <nav
          className="hidden items-center gap-6 lg:flex xl:gap-8"
          aria-label="Primary"
        >
          {nav.map((item) => {
            const active = item.label === activeLabel || isChildActive(item);
            if (item.children && item.children.length > 0) {
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={openDropdown === item.label}
                    onClick={() =>
                      setOpenDropdown((v) => (v === item.label ? null : item.label))
                    }
                    className={`inline-flex items-center gap-1 font-body text-[14px] font-medium whitespace-nowrap text-[var(--ink)] ${
                      active ? activeCls : "hover:text-[var(--ink-soft)]"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className={`text-[10px] transition-transform ${
                        openDropdown === item.label ? "rotate-180" : ""
                      }`}
                    >
                      ▾
                    </span>
                  </button>
                  {openDropdown === item.label && (
                    <div
                      role="menu"
                      className="absolute left-0 top-full min-w-[220px] border border-[var(--hairline)] bg-[var(--paper)] py-2 shadow-lg"
                    >
                      {item.children.map((child) => {
                        const childActive = child.label === activeLabel;
                        return (
                          <a
                            key={child.label}
                            href={child.href}
                            role="menuitem"
                            className={`block px-4 py-2 font-body text-[13px] text-[var(--ink)] hover:bg-[var(--frame)] ${
                              childActive ? "text-[var(--red)]" : ""
                            }`}
                          >
                            {child.label}
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }
            return (
              <a
                key={item.label}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`font-body text-[14px] font-medium whitespace-nowrap text-[var(--ink)] ${
                  active ? activeCls : "hover:text-[var(--ink-soft)]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={cta.href}
            target={cta.external ? "_blank" : undefined}
            rel={cta.external ? "noopener noreferrer" : undefined}
            className="group relative hidden items-center gap-2 overflow-hidden whitespace-nowrap bg-[var(--ink)] px-4 py-3 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--red)] sm:inline-flex lg:px-6"
          >
            <span className={cta.long ? "lg:hidden" : ""}>{cta.short}</span>
            {cta.long ? <span className="hidden lg:inline">{cta.long}</span> : null}
            <span aria-hidden className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>

          {/* Hamburger — visible on mobile + tablet (below lg) */}
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
            className="flex flex-col gap-[5px] p-2 lg:hidden"
          >
            <span className="block h-[2px] w-[22px] bg-[var(--ink)]" />
            <span className="block h-[2px] w-[22px] bg-[var(--ink)]" />
            <span className="block h-[2px] w-[22px] bg-[var(--ink)]" />
          </button>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        nav={nav}
        activeLabel={activeLabel}
        ctaHref={cta.href}
        ctaLabel={cta.long ?? cta.short}
      />

      {showStickyCTA ? <StickyMobileCTA href={cta.href} label={cta.long ?? cta.short} /> : null}
    </>
  );
}
