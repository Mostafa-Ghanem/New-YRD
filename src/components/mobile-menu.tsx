import { useEffect } from "react";
import type { NavItem } from "@/lib/site-nav";
import { SITE_NAV, CONTACTS } from "@/lib/site-nav";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  nav?: NavItem[];
  /** Label to visually mark as current page. */
  activeLabel?: string;
  ctaHref?: string;
  ctaLabel?: string;
};

/**
 * Full-screen mobile/tablet menu. Nested groups are rendered as sub-lists
 * under a light header so the hierarchy stays readable on small screens.
 */
export function MobileMenu({
  open,
  onClose,
  nav = SITE_NAV,
  activeLabel,
  ctaHref = "/estimate",
  ctaLabel = "Get a free quote →",
}: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[var(--red-menu)] px-6 py-7 animate-in fade-in duration-300"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
    >
      <div className="flex items-center justify-between">
        <span className="font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-white">
          YRD · Menu
        </span>
        <button
          type="button"
          aria-label="Close menu"
          onClick={onClose}
          className="font-body text-[26px] leading-none text-white"
        >
          ✕
        </button>
      </div>

      <ul className="mt-8 flex-1">
        {nav.map((item) => {
          const isActive = item.label === activeLabel;
          const hasChildren = !!item.children?.length;
          return (
            <li key={item.label} className="border-b border-white/40 py-4">
              <div className="flex items-center justify-between">
                <a
                  href={item.href}
                  onClick={onClose}
                  className={`font-display text-[26px] font-semibold text-white sm:text-[30px] ${
                    isActive ? "line-through" : ""
                  }`}
                >
                  {item.label}
                </a>
                {!hasChildren && (
                  <span aria-hidden className="font-body text-[22px] text-white">
                    →
                  </span>
                )}
              </div>
              {hasChildren && (
                <ul className="mt-3 space-y-2 pl-3">
                  {item.children!.map((child) => {
                    const childActive = child.label === activeLabel;
                    return (
                      <li key={child.label} className="flex items-center justify-between">
                        <a
                          href={child.href}
                          onClick={onClose}
                          className={`font-body text-[16px] font-medium text-white/95 sm:text-[18px] ${
                            childActive ? "underline underline-offset-4" : ""
                          }`}
                        >
                          {child.label}
                        </a>
                        <span aria-hidden className="font-body text-[16px] text-white/80">
                          →
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          );
        })}
      </ul>

      <div className="mt-6 flex flex-col gap-3">
        <a
          href={ctaHref}
          onClick={onClose}
          className="block bg-white px-6 py-4 text-center font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--red)]"
        >
          {ctaLabel}
        </a>
        <a
          href={CONTACTS.whatsapp.href}
          target="_blank"
          rel="noopener noreferrer"
          className="block border border-white/70 px-6 py-4 text-center font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-white"
        >
          WhatsApp · {CONTACTS.whatsapp.display}
        </a>
      </div>
    </div>
  );
}
