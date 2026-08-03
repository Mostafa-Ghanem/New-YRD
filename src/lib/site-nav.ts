/**
 * Shared site navigation and contact constants.
 * Consumed by SiteHeader / SiteFooter / MobileMenu across every route.
 */

export type NavItem = {
  label: string;
  href: string;
  /** Nested items — rendered as a dropdown on desktop and a group on mobile. */
  children?: NavItem[];
};

/**
 * Single source of truth for the site navigation.
 * Uses a nested "Our Services" dropdown so the header stays compact on tablet
 * and the top-level count stays small (4 items).
 */
export const SITE_NAV: NavItem[] = [
  {
    label: "Our Services",
    href: "/services",
    children: [
      { label: "Corporate", href: "/corporate" },
      { label: "Commercial", href: "/commercial" },
      { label: "Residential", href: "/residential" },
      { label: "All Services", href: "/services" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Estimate", href: "/estimate" },
  { label: "Contact", href: "/contact" },
];

/** Back-compat aliases so existing imports keep working. */
export const SITE_NAV_FULL: NavItem[] = SITE_NAV;
export const SITE_NAV_LEAN: NavItem[] = SITE_NAV;

export const SITE_URL = "https://new-yrd.mosstafaghanem.workers.dev";

export const CONTACTS = {
  whatsapp: {
    display: "+2010 999 33371",
    href: "https://api.whatsapp.com/send?phone=201099933371",
  },
  phone: { display: "+201025451555", href: "tel:+201025451555" },
  emails: {
    quote: "quote@yr-d.com",
    ask: "ask@yr-d.com",
    hr: "hr@yr-d.com",
  },
  address:
    "New Cairo – First Settlement – Neighbourhood 12011, Block 11/12 – Building 9 – Ground Floor",
  addressShort: "New Cairo, Egypt",
} as const;
