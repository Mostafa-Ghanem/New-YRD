import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { submitLead } from "@/lib/lead";
import yrdLogo from "@/assets/yrd-logo.webp.asset.json";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SiteShell } from "@/components/site-shell";
import { SITE_NAV_LEAN, SITE_URL } from "@/lib/site-nav";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const BASE = SITE_URL;
const PAGE_URL = `${BASE}/contact`;

const HERO_IMG = "https://yr-d.com/wp-content/uploads/2025/03/1-Air-Liquide-01.webp";

const CONTACTS = {
  whatsapp: {
    display: "+2010 999 33371",
    href: "https://api.whatsapp.com/send?phone=201099933371",
  },
  phone: { display: "+201025451555", href: "tel:+201025451555" },
  emails: [
    { label: "For offers", value: "quote@yr-d.com" },
    { label: "Ask us", value: "ask@yr-d.com" },
    { label: "Join us", value: "hr@yr-d.com" },
  ],
  address:
    "New Cairo – First Settlement – Neighbourhood 12011, Block 11/12 – Building 9 – Ground Floor",
};

const MAP_SRC =
  "https://www.google.com/maps?q=First+Settlement+Neighbourhood+12011+New+Cairo+Egypt&output=embed";
const MAP_LINK =
  "https://www.google.com/maps/search/?api=1&query=First+Settlement+Neighbourhood+12011+New+Cairo+Egypt";

const PROJECT_TYPES = ["Corporate / Office", "Commercial / Retail", "Residential", "Fit-Out Only"];
const BUDGETS = ["Under 1M EGP", "1M – 5M", "5M – 15M", "15M+"];

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact YRD — Interior Design & Fit-Out Studio, New Cairo" },
      {
        name: "description",
        content:
          "Contact YRD — Cairo-based interior design & build studio since 1996. Request a scoped proposal in 2 working days. WhatsApp, phone, email and studio address in First Settlement.",
      },
      { property: "og:title", content: "Contact YRD — New Cairo Interior Design Studio" },
      {
        property: "og:description",
        content:
          "Request a scoped proposal in 2 working days. Studio in First Settlement, New Cairo.",
      },
      { property: "og:image", content: HERO_IMG },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Contact YRD" },
      { name: "twitter:image", content: HERO_IMG },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "YRD — Yasser Ragab Design",
          url: PAGE_URL,
          logo: `${BASE}${yrdLogo.url}`,
          image: HERO_IMG,
          email: "quote@yr-d.com",
          telephone: "+201025451555",
          priceRange: "$$$",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Block 11/12, Building 9, Ground Floor, Neighbourhood 12011",
            addressLocality: "First Settlement, New Cairo",
            addressRegion: "Cairo",
            addressCountry: "EG",
          },
          geo: { "@type": "GeoCoordinates", latitude: 30.0299, longitude: 31.4515 },
          areaServed: ["EG", "MENA", "EU", "AF"],
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
              opens: "09:00",
              closes: "18:00",
            },
          ],
          contactPoint: [
            {
              "@type": "ContactPoint",
              contactType: "sales",
              email: "quote@yr-d.com",
              telephone: "+201025451555",
              areaServed: ["EG", "MENA", "EU", "AF"],
              availableLanguage: ["en", "ar"],
            },
            {
              "@type": "ContactPoint",
              contactType: "customer support",
              email: "ask@yr-d.com",
              availableLanguage: ["en", "ar"],
            },
            { "@type": "ContactPoint", contactType: "human resources", email: "hr@yr-d.com" },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: BASE },
            { "@type": "ListItem", position: 2, name: "Contact", item: PAGE_URL },
          ],
        }),
      },
    ],
  }),
  component: Contact,
});

/* Header + Footer moved to shared components. */

/* ─── Split hero: editorial left + dark form right ─── */
function SplitHero() {
  const [type, setType] = useState<string>(PROJECT_TYPES[0]);
  const [budget, setBudget] = useState<string>("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Client-side validation with actionable toast feedback.
    const name = form.name.trim();
    const email = form.email.trim();
    if (name.length < 2) {
      toast.error("Please enter your full name.");
      return;
    }
    if (!EMAIL_RE.test(email)) {
      toast.error("That email address doesn't look right.");
      return;
    }
    if (form.phone.replace(/\D/g, "").length < 8) {
      toast.error("Please add a phone or WhatsApp number.");
      return;
    }

    setState("sending");
    const phone = form.phone.trim();
    submitLead("site-contact", {
      name,
      email,
      phone,
      projectType: type,
      budget,
      message: form.message.trim(),
    })
      .then((sent) => {
        if (sent) {
          setState("sent");
          toast.success("Brief received — we'll reply within 2 working days.");
          return;
        }
        openMailto(name, email, phone);
      })
      .catch((err) => {
        console.error(err);
        openMailto(name, email, phone);
      });
  };

  const openMailto = (name: string, email: string, phone: string) => {
    const subject = `New brief — ${type}${budget ? " · " + budget : ""}`;
    const bodyLines = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || "—"}`,
      `Project type: ${type}`,
      `Budget: ${budget || "—"}`,
      "",
      form.message.trim() || "(no additional notes)",
    ].join("\n");
    window.location.href = `mailto:quote@yr-d.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(bodyLines)}`;
    window.setTimeout(() => {
      setState("sent");
      toast.success("Opening your email app…", {
        description: "If nothing opens, email quote@yr-d.com directly.",
      });
    }, 400);
  };

  return (
    <section className="px-5 py-14 sm:px-8 lg:px-20 lg:py-20" aria-labelledby="contact-h1">
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        {/* LEFT — editorial */}
        <div className="flex flex-col space-y-10 lg:col-span-5 lg:space-y-12">
          <header className="space-y-6">
            <div className="inline-flex items-center gap-3 border-l-2 border-[var(--red)] pl-4">
              <span className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--red)]">
                Interior Design & Build · Cairo
              </span>
            </div>
            <h1
              id="contact-h1"
              className="font-display text-[44px] font-extrabold leading-[0.9] tracking-[-0.035em] text-[var(--ink)] sm:text-[64px] lg:text-[80px]"
            >
              Ready to
              <br />
              build <span className="text-[var(--red)]">better?</span>
            </h1>
            <p className="max-w-[42ch] text-[16px] leading-[1.7] text-[var(--ink-soft)] lg:text-[18px]">
              From turnkey office design to fit-out contracting across New Cairo and beyond. Send
              your brief — we come back with a scoped proposal and a programme within two working
              days.
            </p>
          </header>

          {/* trust metrics */}
          <dl className="grid grid-cols-3 gap-4 border-y border-[var(--hairline)] py-8 lg:py-10">
            <div>
              <dt className="sr-only">Years of experience</dt>
              <dd className="font-display text-[36px] font-bold tracking-[-0.03em] text-[var(--ink)] lg:text-[44px]">
                30<span className="text-[var(--red)]">+</span>
              </dd>
              <p className="mt-1 font-body text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--meta)]">
                Years experience
              </p>
            </div>
            <div>
              <dt className="sr-only">Response SLA</dt>
              <dd className="font-display text-[36px] font-bold tracking-[-0.03em] text-[var(--ink)] lg:text-[44px]">
                48h
              </dd>
              <p className="mt-1 font-body text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--meta)]">
                Proposal SLA
              </p>
            </div>
            <div>
              <dt className="sr-only">Countries delivered</dt>
              <dd className="font-display text-[36px] font-bold tracking-[-0.03em] text-[var(--ink)] lg:text-[44px]">
                15<span className="text-[var(--red)]">+</span>
              </dd>
              <p className="mt-1 font-body text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--meta)]">
                Countries
              </p>
            </div>
          </dl>

          {/* direct access */}
          <div className="space-y-8">
            <div className="flex flex-col gap-1">
              <p className="font-body text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--meta)]">
                Primary address
              </p>
              <address className="not-italic text-[14px] font-medium leading-relaxed text-[var(--ink)]">
                {CONTACTS.address}
              </address>
            </div>
            <div className="flex flex-wrap gap-x-12 gap-y-6">
              <div className="space-y-1">
                <p className="font-body text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--meta)]">
                  Inquiries
                </p>
                <a
                  href="mailto:quote@yr-d.com"
                  className="block text-[14px] font-bold text-[var(--ink)] transition-colors hover:text-[var(--red)]"
                >
                  quote@yr-d.com
                </a>
              </div>
              <div className="space-y-1">
                <p className="font-body text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--meta)]">
                  Direct
                </p>
                <a
                  href={CONTACTS.phone.href}
                  className="block text-[14px] font-bold text-[var(--ink)] transition-colors hover:text-[var(--red)]"
                >
                  {CONTACTS.phone.display}
                </a>
              </div>
              <div className="space-y-1">
                <p className="font-body text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--meta)]">
                  WhatsApp
                </p>
                <a
                  href={CONTACTS.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[14px] font-bold text-[var(--ink)] transition-colors hover:text-[var(--red)]"
                >
                  {CONTACTS.whatsapp.display}
                </a>
              </div>
            </div>
          </div>

          {/* location tile */}
          <a
            href={MAP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex aspect-video w-full flex-col items-center justify-center space-y-3 border border-[var(--hairline)] bg-[var(--ink)]/5 p-8 text-center transition-colors hover:border-[var(--ink)]"
          >
            <div className="relative flex h-12 w-12 items-center justify-center rounded-none border border-[var(--red)]">
              <span
                aria-hidden
                className="absolute inline-flex h-full w-full animate-ping rounded-none bg-[var(--red)]/40"
              />
              <span className="relative h-2 w-2 rounded-none bg-[var(--red)]" />
            </div>
            <div>
              <p className="font-display text-[13px] font-bold uppercase tracking-[0.14em]">
                New Cairo HQ
              </p>
              <p className="mt-1 font-body text-[10px] uppercase tracking-[0.14em] text-[var(--meta)]">
                30.03° N / 31.45° E · Open in Maps →
              </p>
            </div>
          </a>
        </div>

        {/* RIGHT — dark conversion block */}
        <div className="relative overflow-hidden bg-[var(--ink)] p-7 sm:p-10 lg:col-span-7 lg:p-14">
          <form onSubmit={onSubmit} className="relative z-10 space-y-9">
            <div className="space-y-2">
              <h2 className="font-display text-[24px] font-bold tracking-tight text-[var(--paper)] sm:text-[30px]">
                Request a proposal
              </h2>
              <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
                No obligation · Free scoping call
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
              <label className="flex flex-col gap-2">
                <span className="font-body text-[10px] font-bold uppercase tracking-[0.14em] text-white/60">
                  Name
                </span>
                <input
                  id="contact-name"
                  name="name"
                  required
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Full name"
                  className="border-b border-white/20 bg-transparent py-2 text-[15px] text-white outline-none transition-colors placeholder:text-white/35 focus:border-[var(--red)]"
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="font-body text-[10px] font-bold uppercase tracking-[0.14em] text-white/60">
                  Email
                </span>
                <input
                  id="contact-email"
                  name="email"
                  required
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="you@company.com"
                  className="border-b border-white/20 bg-transparent py-2 text-[15px] text-white outline-none transition-colors placeholder:text-white/35 focus:border-[var(--red)]"
                />
              </label>
              <label className="flex flex-col gap-2 md:col-span-2">
                <span className="font-body text-[10px] font-bold uppercase tracking-[0.14em] text-white/60">
                  Phone / WhatsApp
                </span>
                <input
                  id="contact-phone"
                  name="phone"
                  required
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  placeholder="+20 10 0000 0000"
                  className="border-b border-white/20 bg-transparent py-2 text-[15px] text-white outline-none transition-colors placeholder:text-white/35 focus:border-[var(--red)]"
                />
              </label>
            </div>

            <fieldset className="space-y-4">
              <legend className="font-body text-[10px] font-bold uppercase tracking-[0.14em] text-white/60">
                Project type
              </legend>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {PROJECT_TYPES.map((t) => {
                  const active = type === t;
                  return (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setType(t)}
                      className={`px-4 py-2.5 font-body text-[10px] font-bold uppercase tracking-[0.14em] transition-all sm:px-5 ${
                        active
                          ? "border border-[var(--red)] bg-[var(--red)]/10 text-[var(--red)]"
                          : "border border-white/10 text-white hover:border-[var(--red)] hover:text-[var(--red)]"
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="space-y-4">
              <legend className="font-body text-[10px] font-bold uppercase tracking-[0.14em] text-white/60">
                Estimated budget (optional)
              </legend>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {BUDGETS.map((b) => {
                  const active = budget === b;
                  return (
                    <button
                      type="button"
                      key={b}
                      onClick={() => setBudget(active ? "" : b)}
                      className={`px-4 py-2.5 font-body text-[10px] font-bold uppercase tracking-[0.14em] transition-all sm:px-5 ${
                        active
                          ? "border border-[var(--red)] bg-[var(--red)]/10 text-[var(--red)]"
                          : "border border-white/10 text-white hover:border-[var(--red)] hover:text-[var(--red)]"
                      }`}
                    >
                      {b}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <label className="flex flex-col gap-2">
              <span className="font-body text-[10px] font-bold uppercase tracking-[0.14em] text-white/60">
                Project brief
              </span>
              <textarea
                id="contact-message"
                name="message"
                rows={3}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder="Floor area, location, target handover, references…"
                className="resize-none border-b border-white/20 bg-transparent py-2 text-[15px] text-white outline-none transition-colors placeholder:text-white/35 focus:border-[var(--red)]"
              />
            </label>

            <div className="space-y-5">
              <button
                type="submit"
                disabled={state === "sending"}
                className="flex w-full items-center justify-center gap-4 bg-[var(--red)] py-5 font-body text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--paper)] transition-all hover:bg-white hover:text-[var(--ink)] disabled:opacity-60"
              >
                {state === "sent" ? "Opening your mail…" : "Get technical proposal"}
                <span aria-hidden>→</span>
              </button>

              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
                <a
                  href={CONTACTS.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-[10px] font-bold uppercase tracking-[0.14em] text-white/60 underline underline-offset-[6px] transition-colors hover:text-[var(--red)]"
                >
                  Instant WhatsApp
                </a>
                <span aria-hidden className="h-1 w-1 rounded-none bg-white/20" />
                <span className="font-body text-[10px] font-bold uppercase tracking-[0.14em] text-white/60">
                  Average reply · 15 min
                </span>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ─── Direct emails strip ─── */
function DirectEmails() {
  return (
    <section
      className="border-t border-[var(--hairline)] bg-[var(--paper)] px-5 py-14 sm:px-8 lg:px-20 lg:py-20"
      aria-labelledby="emails-h2"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">
            Direct emails
          </p>
          <h2
            id="emails-h2"
            className="mt-3 font-display text-[32px] font-bold leading-[1.02] tracking-[-0.02em] lg:text-[44px]"
          >
            Reach the right desk.
          </h2>
        </div>
        <ul className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)] lg:col-span-8">
          {CONTACTS.emails.map((e) => (
            <li key={e.value} className="flex flex-wrap items-center justify-between gap-4 py-5">
              <span className="font-body text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--meta)]">
                {e.label}
              </span>
              <a
                href={`mailto:${e.value}`}
                className="font-display text-[20px] tracking-[-0.01em] text-[var(--ink)] transition-colors hover:text-[var(--red)] lg:text-[24px]"
              >
                {e.value}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─── Map band ─── */
function MapBand() {
  return (
    <section className="px-5 pb-16 sm:px-8 lg:px-20 lg:pb-24" aria-labelledby="map-h2">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
        <div>
          <p className="font-body text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--meta)]">
            Studio location
          </p>
          <h2
            id="map-h2"
            className="mt-2 font-display text-[28px] font-bold leading-[1.05] tracking-[-0.02em] lg:text-[36px]"
          >
            First Settlement, New Cairo.
          </h2>
        </div>
        <a
          href={MAP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="font-body text-[12px] font-bold uppercase tracking-[0.14em] text-[var(--ink)] transition-colors hover:text-[var(--red)]"
        >
          Get directions →
        </a>
      </div>
      <div className="aspect-[16/10] w-full overflow-hidden border border-[var(--hairline)] bg-[var(--hairline)] md:aspect-[21/9]">
        <iframe
          title="YRD studio location — New Cairo"
          src={MAP_SRC}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full"
          style={{ border: 0 }}
          allowFullScreen
        />
      </div>
    </section>
  );
}

/* ─── Floating WhatsApp ─── */
function FloatingWhatsApp() {
  return (
    <a
      href={CONTACTS.whatsapp.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 bg-[var(--ink)] px-5 py-3 font-body text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--red)] md:bottom-8 md:right-8"
    >
      <span aria-hidden className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-none bg-[var(--red)] opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-none bg-[var(--red)]" />
      </span>
      WhatsApp us
    </a>
  );
}

function Contact() {
  return (
    <SiteShell>
      <SiteHeader
        activeLabel="Contact"
        cta={{
          short: "WhatsApp",
          long: "WhatsApp us",
          href: CONTACTS.whatsapp.href,
          external: true,
        }}
      />

      <SplitHero />
      <DirectEmails />
      <MapBand />
      <SiteFooter tagline="contact" />
      <FloatingWhatsApp />
    </SiteShell>
  );
}
