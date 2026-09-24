import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { submitLead } from "@/lib/lead";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SiteShell } from "@/components/site-shell";
import { SITE_NAV_LEAN, SITE_URL } from "@/lib/site-nav";

const BASE = SITE_URL;
const PAGE_URL = `${BASE}/estimate`;

const HERO_IMG = "https://yr-d.com/wp-content/uploads/2025/03/1-Air-Liquide-01.webp";

/* ─── PRICING MODEL — INDICATIVE RANGES (EGP / m²) ───
   Wide ranges are intentional. Final quote issued after site survey + BOQ. */
type Tier = "essential" | "signature" | "bespoke";
const TIER_RANGES: Record<Tier, { low: number; high: number; label: string; desc: string }> = {
  essential: {
    low: 12000,
    high: 20000,
    label: "Essential",
    desc: "Clean, functional, standard finishes. Best for practical corporate offices and volume commercial roll-outs.",
  },
  signature: {
    low: 20000,
    high: 35000,
    label: "Signature",
    desc: "Elevated materials, custom joinery, curated lighting. YRD's most delivered tier — HQ offices, flagship retail.",
  },
  bespoke: {
    low: 35000,
    high: 65000,
    label: "Bespoke",
    desc: "Premium imported materials, one-off design, art-direction. Executive floors, luxury residential, hospitality.",
  },
};

const LOCATIONS: { id: string; label: string; mult: number }[] = [
  { id: "cairo", label: "Cairo / Giza", mult: 1.0 },
  { id: "new-cairo", label: "New Cairo · 6 October · Sheikh Zayed", mult: 1.05 },
  { id: "coast", label: "North Coast · Red Sea · Sokhna", mult: 1.2 },
  { id: "gulf", label: "Gulf (UAE · KSA · Qatar)", mult: 1.35 },
  { id: "intl", label: "Europe / Africa / Other", mult: 1.5 },
];

const PROJECT_TYPES: { id: string; label: string; sub: string }[] = [
  { id: "corporate", label: "Corporate / Office", sub: "HQs, workspaces, executive floors" },
  {
    id: "commercial",
    label: "Commercial / Retail",
    sub: "Stores, showrooms, F&B, brand roll-outs",
  },
  { id: "residential", label: "Residential", sub: "Villas, apartments, penthouses" },
  { id: "hospitality", label: "Hospitality", sub: "Hotels, resorts, clinics" },
];

const TIMELINES: { id: string; label: string; mult: number }[] = [
  { id: "standard", label: "Standard programme", mult: 1.0 },
  { id: "flex", label: "Flexible — best value", mult: 0.95 },
  { id: "fast", label: "Fast-track (< 60 days on site)", mult: 1.2 },
];

const AREA_CHIPS = [80, 150, 300, 500, 1000, 2000];

const MIN_PROJECT_FLOOR = 300_000; // EGP

/* ─── SEO ─── */
export const Route = createFileRoute("/estimate")({
  head: () => ({
    meta: [
      { title: "Project Brief & Budget Estimator — YRD Cairo" },
      {
        name: "description",
        content:
          "Get an indicative budget range for your interior fit-out in Cairo, the Gulf or internationally. Six-step brief, private, no obligation. YRD returns a scoped proposal in 2 working days.",
      },
      { property: "og:title", content: "Project Brief & Budget Estimator — YRD" },
      {
        property: "og:description",
        content:
          "Six-step private brief. Indicative fit-out budget range. Scoped proposal within 2 working days.",
      },
      { property: "og:image", content: HERO_IMG },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "YRD Project Brief" },
      { name: "twitter:image", content: HERO_IMG },
      { name: "robots", content: "index,follow" },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Project Brief & Budget Estimator — YRD",
          url: PAGE_URL,
          isPartOf: { "@type": "WebSite", name: "YRD", url: BASE },
          about: "Interior design & fit-out budget estimator, Cairo Egypt",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: BASE },
            { "@type": "ListItem", position: 2, name: "Estimate", item: PAGE_URL },
          ],
        }),
      },
    ],
  }),
  component: EstimatePage,
});

/* ─── HEADER / FOOTER moved to shared components ─── */

/* ─── STATE ─── */
type Brief = {
  projectType: string;
  area: string; // m² as string
  location: string;
  tier: Tier | "";
  timeline: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  notes: string;
};

const EMPTY: Brief = {
  projectType: "",
  area: "",
  location: "",
  tier: "",
  timeline: "standard",
  name: "",
  email: "",
  phone: "",
  company: "",
  notes: "",
};

const STEP_LABELS = ["Project", "Area", "Location", "Finish", "Timeline", "You"];

function EstimatePage() {
  const [step, setStep] = useState(0);
  const [brief, setBrief] = useState<Brief>(EMPTY);
  const [submitted, setSubmitted] = useState(false);

  const totalSteps = STEP_LABELS.length;

  const canProceed = useMemo(() => {
    switch (step) {
      case 0:
        return !!brief.projectType;
      case 1:
        return !!brief.area && Number(brief.area) > 0 && Number(brief.area) < 100000;
      case 2:
        return !!brief.location;
      case 3:
        return !!brief.tier;
      case 4:
        return !!brief.timeline;
      case 5:
        return (
          brief.name.trim().length > 1 &&
          /^\S+@\S+\.\S+$/.test(brief.email) &&
          brief.phone.trim().length >= 6
        );
      default:
        return false;
    }
  }, [step, brief]);

  const set = <K extends keyof Brief>(k: K, v: Brief[K]) => setBrief((b) => ({ ...b, [k]: v }));

  return (
    <SiteShell>
      <SiteHeader
        activeLabel="Estimate"
        cta={{ short: "Contact", long: "Contact us", href: "/contact" }}
      />

      {submitted ? (
        <ResultView
          brief={brief}
          onReset={() => {
            setBrief(EMPTY);
            setStep(0);
            setSubmitted(false);
          }}
        />
      ) : (
        <Wizard
          step={step}
          totalSteps={totalSteps}
          brief={brief}
          set={set}
          canProceed={canProceed}
          onNext={() => {
            if (step < totalSteps - 1) return setStep(step + 1);
            submitLead("site-estimate", {
              name: brief.name,
              email: brief.email,
              phone: brief.phone,
              company: brief.company,
              projectType: brief.projectType,
              area: brief.area,
              location: brief.location,
              tier: brief.tier,
              timeline: brief.timeline,
              message: brief.notes,
            }).catch((err) => console.error(err));
            setSubmitted(true);
          }}
          onBack={() => setStep(Math.max(0, step - 1))}
        />
      )}
      <SiteFooter tagline="estimate" />
    </SiteShell>
  );
}

/* ─── WIZARD SHELL ─── */
function Wizard({
  step,
  totalSteps,
  brief,
  set,
  canProceed,
  onNext,
  onBack,
}: {
  step: number;
  totalSteps: number;
  brief: Brief;
  set: <K extends keyof Brief>(k: K, v: Brief[K]) => void;
  canProceed: boolean;
  onNext: () => void;
  onBack: () => void;
}) {
  const pct = ((step + 1) / totalSteps) * 100;
  return (
    <section className="grid lg:min-h-[calc(100vh-88px)] lg:grid-cols-12">
      {/* Left — editorial context */}
      <aside className="relative hidden overflow-hidden bg-[var(--ink)] px-8 py-14 text-white lg:col-span-5 lg:flex lg:flex-col lg:justify-between lg:px-16 lg:py-20 xl:col-span-4">
        <img
          src={HERO_IMG}
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.18] mix-blend-luminosity"
        />
        <div className="relative">
          <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
            <span
              className="mr-3 inline-block h-[1px] w-8 translate-y-[-4px] bg-[var(--red)] align-middle"
              aria-hidden
            />
            Project brief · Estimator
          </p>
          <h1 className="mt-6 font-display text-[44px] font-bold leading-[0.95] tracking-[-0.02em] xl:text-[64px]">
            Six honest
            <br />
            questions.
            <br />
            <span className="text-[var(--red)]">One budget range.</span>
          </h1>
          <p className="mt-8 max-w-[42ch] text-[15px] leading-[1.75] text-white/75">
            Not a magic quote. A grounded budget range based on 30 years of delivered fit-outs
            across 15+ countries — so you can plan realistically before we meet. The final figure is
            issued after a site survey and detailed BOQ.
          </p>
        </div>
        <ul className="relative mt-12 space-y-4 text-[13px] leading-[1.6] text-white/70">
          <li className="flex gap-3">
            <span
              className="mt-[7px] block h-[6px] w-[6px] shrink-0 rounded-none bg-[var(--red)]"
              aria-hidden
            />
            <span>Takes 2 minutes · no phone number required to see the range</span>
          </li>
          <li className="flex gap-3">
            <span
              className="mt-[7px] block h-[6px] w-[6px] shrink-0 rounded-none bg-[var(--red)]"
              aria-hidden
            />
            <span>
              Private — your brief is emailed only to a senior estimator, not stored publicly
            </span>
          </li>
          <li className="flex gap-3">
            <span
              className="mt-[7px] block h-[6px] w-[6px] shrink-0 rounded-none bg-[var(--red)]"
              aria-hidden
            />
            <span>Scoped proposal + programme sent back within 2 working days</span>
          </li>
        </ul>
      </aside>

      {/* Right — steps */}
      <div className="col-span-12 flex flex-col px-5 py-10 sm:px-8 lg:col-span-7 lg:px-16 lg:py-14 xl:col-span-8">
        {/* Progress */}
        <div className="mb-10">
          <div className="mb-3 flex items-center justify-between font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">
            <span>
              Step {step + 1} / {totalSteps} · {STEP_LABELS[step]}
            </span>
            <span>{Math.round(pct)}%</span>
          </div>
          <div className="h-[2px] w-full bg-[var(--hairline)]">
            <div
              className="h-full bg-[var(--red)] transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
          <ol className="mt-4 hidden grid-cols-6 gap-2 md:grid">
            {STEP_LABELS.map((l, i) => (
              <li
                key={l}
                className={`font-body text-[10px] uppercase tracking-[0.14em] ${
                  i === step
                    ? "text-[var(--ink)]"
                    : i < step
                      ? "text-[var(--ink-soft)]"
                      : "text-[var(--meta)]/60"
                }`}
              >
                0{i + 1} · {l}
              </li>
            ))}
          </ol>
        </div>

        {/* Step content */}
        <div className="flex-1">
          {step === 0 && (
            <StepProjectType value={brief.projectType} onChange={(v) => set("projectType", v)} />
          )}
          {step === 1 && <StepArea value={brief.area} onChange={(v) => set("area", v)} />}
          {step === 2 && (
            <StepLocation value={brief.location} onChange={(v) => set("location", v)} />
          )}
          {step === 3 && <StepTier value={brief.tier} onChange={(v) => set("tier", v)} />}
          {step === 4 && (
            <StepTimeline value={brief.timeline} onChange={(v) => set("timeline", v)} />
          )}
          {step === 5 && <StepContact brief={brief} set={set} />}
        </div>

        {/* Nav */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--hairline)] pt-6">
          <button
            type="button"
            onClick={onBack}
            disabled={step === 0}
            className="font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-soft)] transition-colors hover:text-[var(--ink)] disabled:cursor-not-allowed disabled:opacity-30"
          >
            ← Back
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={!canProceed}
            className="group inline-flex items-center gap-2 bg-[var(--ink)] px-6 py-4 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--red)] disabled:cursor-not-allowed disabled:bg-[var(--meta)] disabled:opacity-60"
          >
            {step === STEP_LABELS.length - 1 ? "Reveal my range" : "Continue"}
            <span aria-hidden className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </button>
        </div>

        <p className="mt-4 font-body text-[11px] leading-[1.7] text-[var(--meta)]">
          Indicative only. Ranges reflect market benchmarks 2024–2025 and are not a binding quote.
          Final pricing depends on site survey, BOQ, material selection and market fluctuation.
        </p>
      </div>
    </section>
  );
}

/* ─── STEP COMPONENTS ─── */
function StepHeading({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <header className="mb-8">
      <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--red)]">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-[28px] font-bold leading-[1.05] tracking-tight text-[var(--ink)] lg:text-[40px]">
        {title}
      </h2>
      {sub && (
        <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.7] text-[var(--ink-soft)]">{sub}</p>
      )}
    </header>
  );
}

function StepProjectType({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <StepHeading eyebrow="01 · Project" title="What are we designing?" />
      <div className="grid gap-3 sm:grid-cols-2">
        {PROJECT_TYPES.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => onChange(p.id)}
            className={`group border p-5 text-left transition-all ${
              value === p.id
                ? "border-[var(--ink)] bg-[var(--ink)] text-white"
                : "border-[var(--hairline)] bg-[var(--paper)] hover:border-[var(--ink)]"
            }`}
          >
            <span
              className={`font-body text-[11px] font-semibold uppercase tracking-[0.14em] ${value === p.id ? "text-[var(--red)]" : "text-[var(--red)]"}`}
            >
              0{PROJECT_TYPES.indexOf(p) + 1}
            </span>
            <h3 className="mt-2 font-display text-[20px] font-semibold leading-tight">{p.label}</h3>
            <p
              className={`mt-2 text-[13px] leading-[1.6] ${value === p.id ? "text-white/70" : "text-[var(--ink-soft)]"}`}
            >
              {p.sub}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

function StepArea({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <StepHeading
        eyebrow="02 · Area"
        title="What is the built-up area?"
        sub="Approximate is fine — we'll confirm on the site survey. Enter the total m² to be designed and delivered."
      />
      <div className="max-w-md">
        <label className="block">
          <span className="mb-3 block font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">
            Built-up area (m²)
          </span>
          <input
            id="project-area"
            name="area"
            type="number"
            autoComplete="off"
            inputMode="numeric"
            min={1}
            max={99999}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="e.g. 450"
            className="w-full border-b-2 border-[var(--hairline)] bg-transparent py-4 font-display text-[36px] font-bold tracking-tight text-[var(--ink)] outline-none focus:border-[var(--red)] lg:text-[52px]"
          />
        </label>
        <div className="mt-6 flex flex-wrap gap-2">
          {AREA_CHIPS.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => onChange(String(n))}
              className={`border px-4 py-2 font-body text-[12px] uppercase tracking-[0.14em] transition-colors ${
                value === String(n)
                  ? "border-[var(--ink)] bg-[var(--ink)] text-white"
                  : "border-[var(--hairline)] text-[var(--ink-soft)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
              }`}
            >
              {n} m²
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function StepLocation({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <StepHeading
        eyebrow="03 · Location"
        title="Where is the project?"
        sub="Location affects logistics, labour, and material sourcing — we've delivered in 15+ countries."
      />
      <div className="space-y-2">
        {LOCATIONS.map((l) => (
          <button
            key={l.id}
            type="button"
            onClick={() => onChange(l.id)}
            className={`flex w-full items-center justify-between gap-4 border p-4 text-left transition-all ${
              value === l.id
                ? "border-[var(--ink)] bg-[var(--frame)]"
                : "border-[var(--hairline)] hover:border-[var(--ink)]"
            }`}
          >
            <span className="font-display text-[16px] font-semibold text-[var(--ink)] lg:text-[18px]">
              {l.label}
            </span>
            <span
              className={`block h-4 w-4 rounded-none border-2 ${value === l.id ? "border-[var(--red)] bg-[var(--red)]" : "border-[var(--hairline)]"}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

function StepTier({ value, onChange }: { value: Tier | ""; onChange: (v: Tier) => void }) {
  return (
    <div>
      <StepHeading
        eyebrow="04 · Finish"
        title="Which finish level fits the brief?"
        sub="This is the biggest lever on cost. Pick where you see the project — we can refine after the site meeting."
      />
      <div className="grid gap-4 md:grid-cols-3">
        {(Object.keys(TIER_RANGES) as Tier[]).map((k) => {
          const t = TIER_RANGES[k];
          const active = value === k;
          return (
            <button
              key={k}
              type="button"
              onClick={() => onChange(k)}
              className={`flex flex-col p-5 text-left transition-all ${
                active
                  ? "bg-[var(--ink)] text-white"
                  : "border border-[var(--hairline)] bg-[var(--paper)] text-[var(--ink)] hover:border-[var(--ink)]"
              }`}
            >
              <span
                className={`font-body text-[11px] font-semibold uppercase tracking-[0.14em] ${active ? "text-[var(--red)]" : "text-[var(--red)]"}`}
              >
                Tier · {t.label}
              </span>
              <span
                className={`mt-3 font-display text-[22px] font-bold leading-tight ${active ? "" : ""}`}
              >
                {t.low.toLocaleString()}–{t.high.toLocaleString()}
                <span
                  className={`ml-1 font-body text-[11px] font-medium uppercase tracking-[0.14em] ${active ? "text-white/60" : "text-[var(--meta)]"}`}
                >
                  EGP / m²
                </span>
              </span>
              <p
                className={`mt-4 text-[13px] leading-[1.7] ${active ? "text-white/75" : "text-[var(--ink-soft)]"}`}
              >
                {t.desc}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function StepTimeline({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <StepHeading
        eyebrow="05 · Timeline"
        title="How urgent is delivery?"
        sub="Fast-track compresses procurement and doubles up crews — it works, but it does move the price."
      />
      <div className="grid gap-3 md:grid-cols-3">
        {TIMELINES.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => onChange(t.id)}
            className={`border p-5 text-left transition-all ${
              value === t.id
                ? "border-[var(--ink)] bg-[var(--ink)] text-white"
                : "border-[var(--hairline)] hover:border-[var(--ink)]"
            }`}
          >
            <span
              className={`font-body text-[11px] font-semibold uppercase tracking-[0.14em] ${value === t.id ? "text-[var(--red)]" : "text-[var(--red)]"}`}
            >
              {t.mult < 1 ? "Save" : t.mult > 1 ? "Premium" : "Standard"}
            </span>
            <h3 className="mt-2 font-display text-[18px] font-semibold leading-tight">{t.label}</h3>
            <p
              className={`mt-3 text-[12px] uppercase tracking-[0.14em] ${value === t.id ? "text-white/60" : "text-[var(--meta)]"}`}
            >
              {t.mult === 1
                ? "Baseline"
                : t.mult < 1
                  ? `−${Math.round((1 - t.mult) * 100)}%`
                  : `+${Math.round((t.mult - 1) * 100)}%`}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

function StepContact({
  brief,
  set,
}: {
  brief: Brief;
  set: <K extends keyof Brief>(k: K, v: Brief[K]) => void;
}) {
  return (
    <div>
      <StepHeading
        eyebrow="06 · You"
        title="Where should we send the scoped proposal?"
        sub="Your details go directly to a senior estimator. We reply within 2 working days with a scoped proposal, programme and reference case study."
      />
      <div className="grid gap-5 md:grid-cols-2">
        <Field
          label="Full name *"
          value={brief.name}
          onChange={(v) => set("name", v)}
          placeholder="Your name"
          maxLength={80}
        />
        <Field
          label="Company (optional)"
          value={brief.company}
          onChange={(v) => set("company", v)}
          placeholder="Company / organisation"
          maxLength={80}
        />
        <Field
          label="Email *"
          type="email"
          value={brief.email}
          onChange={(v) => set("email", v)}
          placeholder="you@company.com"
          maxLength={120}
        />
        <Field
          label="Phone / WhatsApp *"
          value={brief.phone}
          onChange={(v) => set("phone", v)}
          placeholder="+20 ..."
          maxLength={30}
        />
      </div>
      <label className="mt-5 block">
        <span className="mb-2 block font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">
          Anything specific we should know? (optional)
        </span>
        <textarea
          id="project-notes"
          name="notes"
          value={brief.notes}
          onChange={(e) => set("notes", e.target.value)}
          maxLength={600}
          rows={4}
          placeholder="Existing building, brand references, hard deadlines, procurement constraints…"
          className="w-full border border-[var(--hairline)] bg-[var(--paper)] p-4 font-body text-[14px] leading-[1.6] text-[var(--ink)] outline-none transition-colors focus:border-[var(--ink)]"
        />
      </label>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  maxLength,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  maxLength?: number;
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--meta)]">
        {label}
      </span>
      <input
        id={label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
        name={label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
        type={type}
        autoComplete={
          type === "email"
            ? "email"
            : label.toLowerCase().includes("name")
              ? "name"
              : label.toLowerCase().includes("phone")
                ? "tel"
                : "organization"
        }
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        className="w-full border-b-2 border-[var(--hairline)] bg-transparent py-3 font-body text-[15px] text-[var(--ink)] outline-none transition-colors focus:border-[var(--red)]"
      />
    </label>
  );
}

/* ─── RESULT ─── */
function computeRange(brief: Brief) {
  const tier = TIER_RANGES[brief.tier as Tier];
  const loc = LOCATIONS.find((l) => l.id === brief.location);
  const tl = TIMELINES.find((t) => t.id === brief.timeline);
  const area = Number(brief.area) || 0;
  if (!tier || !loc || !tl || !area) return null;

  const mult = loc.mult * tl.mult;
  const low = Math.round((tier.low * area * mult) / 1000) * 1000;
  const high = Math.round((tier.high * area * mult) / 1000) * 1000;

  return { tier, loc, tl, area, low, high };
}

function fmtEGP(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 2)}M`;
  if (n >= 1_000) return `${Math.round(n / 1000).toLocaleString()}K`;
  return n.toLocaleString();
}

function ResultView({ brief, onReset }: { brief: Brief; onReset: () => void }) {
  const r = computeRange(brief);
  if (!r) {
    return (
      <section className="px-5 py-20 sm:px-8 lg:px-20">
        <p className="text-[16px] text-[var(--ink)]">
          Missing inputs.{" "}
          <button onClick={onReset} className="underline">
            Start again
          </button>
          .
        </p>
      </section>
    );
  }

  const belowFloor = r.low < MIN_PROJECT_FLOOR;

  // mailto lead
  const mailBody = [
    `— YRD Project Brief —`,
    `Type: ${brief.projectType}`,
    `Area: ${r.area} m²`,
    `Location: ${r.loc.label}`,
    `Finish tier: ${r.tier.label} (${r.tier.low.toLocaleString()}–${r.tier.high.toLocaleString()} EGP/m²)`,
    `Timeline: ${r.tl.label}`,
    ``,
    `Indicative range: ${fmtEGP(r.low)} – ${fmtEGP(r.high)} EGP`,
    ``,
    `Name: ${brief.name}`,
    brief.company ? `Company: ${brief.company}` : "",
    `Email: ${brief.email}`,
    `Phone: ${brief.phone}`,
    ``,
    brief.notes ? `Notes:\n${brief.notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const mailto = `mailto:quote@yr-d.com?subject=${encodeURIComponent(`New project brief — ${brief.name}`)}&body=${encodeURIComponent(mailBody)}`;

  return (
    <section className="grid lg:min-h-[calc(100vh-88px)] lg:grid-cols-12">
      {/* Left — result headline */}
      <aside className="relative overflow-hidden bg-[var(--ink)] px-8 py-14 text-white lg:col-span-6 lg:px-16 lg:py-20">
        <img
          src={HERO_IMG}
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.18] mix-blend-luminosity"
        />
        <div className="relative">
          <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
            <span
              className="mr-3 inline-block h-[1px] w-8 translate-y-[-4px] bg-[var(--red)] align-middle"
              aria-hidden
            />
            Indicative budget range
          </p>
          <h1 className="mt-6 font-display text-[40px] font-bold leading-[0.95] tracking-[-0.02em] lg:text-[64px]">
            {fmtEGP(r.low)} — {fmtEGP(r.high)}
            <span className="ml-2 font-body text-[14px] font-medium uppercase tracking-[0.14em] text-white/50 lg:text-[16px]">
              EGP
            </span>
          </h1>
          <p className="mt-6 max-w-[46ch] text-[15px] leading-[1.75] text-white/80">
            For a <strong className="text-white">{r.area} m²</strong>{" "}
            {brief.projectType.replace(/^\w/, (c) => c.toUpperCase())} project in {r.loc.label} at
            the <strong className="text-[var(--red)]">{r.tier.label}</strong> tier. Range spans
            typical low/high delivered outcomes on comparable YRD projects.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/15 pt-8">
            <div>
              <dt className="font-body text-[10px] uppercase tracking-[0.14em] text-white/50">
                Tier
              </dt>
              <dd className="mt-2 font-display text-[18px] font-semibold">{r.tier.label}</dd>
            </div>
            <div>
              <dt className="font-body text-[10px] uppercase tracking-[0.14em] text-white/50">
                Area
              </dt>
              <dd className="mt-2 font-display text-[18px] font-semibold">
                {r.area.toLocaleString()} m²
              </dd>
            </div>
            <div>
              <dt className="font-body text-[10px] uppercase tracking-[0.14em] text-white/50">
                Location
              </dt>
              <dd className="mt-2 font-display text-[16px] font-semibold leading-tight">
                {r.loc.label}
              </dd>
            </div>
            <div>
              <dt className="font-body text-[10px] uppercase tracking-[0.14em] text-white/50">
                Programme
              </dt>
              <dd className="mt-2 font-display text-[16px] font-semibold leading-tight">
                {r.tl.label}
              </dd>
            </div>
          </dl>
        </div>
      </aside>

      {/* Right — honesty + CTA */}
      <div className="col-span-12 flex flex-col justify-between px-5 py-10 sm:px-8 lg:col-span-6 lg:px-14 lg:py-20">
        <div>
          {belowFloor && (
            <div className="mb-8 border border-[var(--red)] bg-[var(--red)]/5 p-5">
              <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--red)]">
                Heads up
              </p>
              <p className="mt-2 text-[14px] leading-[1.7] text-[var(--ink)]">
                This range sits below our typical minimum project size. We can still help with a
                <strong> design-only consultation package</strong> — start with a call and we'll
                advise the best path forward.
              </p>
            </div>
          )}

          <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--red)]">
            What this range does — and doesn't — cover
          </p>
          <h2 className="mt-3 font-display text-[26px] font-bold leading-tight tracking-tight text-[var(--ink)] lg:text-[34px]">
            Honesty over hype.
          </h2>

          <ul className="mt-6 space-y-3 text-[14px] leading-[1.75] text-[var(--ink-soft)]">
            <li className="flex gap-3">
              <span
                className="mt-[8px] block h-[6px] w-[6px] shrink-0 rounded-none bg-[var(--red)]"
                aria-hidden
              />
              <span>
                <strong className="text-[var(--ink)]">Included:</strong> concept, technical
                drawings, MEP, main contracting, finishes, joinery, standard FF&E.
              </span>
            </li>
            <li className="flex gap-3">
              <span
                className="mt-[8px] block h-[6px] w-[6px] shrink-0 rounded-none bg-[var(--red)]"
                aria-hidden
              />
              <span>
                <strong className="text-[var(--ink)]">Not included:</strong> statutory permits,
                imported one-off art, custom AV, base-build modifications.
              </span>
            </li>
            <li className="flex gap-3">
              <span
                className="mt-[8px] block h-[6px] w-[6px] shrink-0 rounded-none bg-[var(--red)]"
                aria-hidden
              />
              <span>
                <strong className="text-[var(--ink)]">Final price</strong> is set only after a site
                survey and detailed BOQ — usually within 2 working days of our first call.
              </span>
            </li>
          </ul>
        </div>

        <div className="mt-10">
          <div className="flex flex-wrap gap-3">
            <a
              href={mailto}
              className="group inline-flex items-center gap-2 bg-[var(--ink)] px-6 py-4 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--red)]"
            >
              Send this brief to YRD
              <span aria-hidden className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href={`https://api.whatsapp.com/send?phone=201099933371&text=${encodeURIComponent(`Hi YRD — I just used the estimator. My indicative range is ${fmtEGP(r.low)}–${fmtEGP(r.high)} EGP for a ${r.area} m² ${brief.projectType} project. My name is ${brief.name}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[var(--ink)] px-6 py-4 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-white"
            >
              WhatsApp instead →
            </a>
          </div>

          <button
            type="button"
            onClick={onReset}
            className="mt-6 font-body text-[12px] uppercase tracking-[0.14em] text-[var(--ink-soft)] underline underline-offset-4 hover:text-[var(--ink)]"
          >
            ← Adjust the brief
          </button>

          <p className="mt-8 border-t border-[var(--hairline)] pt-6 font-body text-[11px] leading-[1.7] text-[var(--meta)]">
            Indicative only. Ranges reflect Cairo & regional fit-out market benchmarks 2024–2025 for
            comparable YRD projects and are <strong>not a binding quote</strong>. Final pricing is
            issued after a site survey, agreed specification and detailed BOQ.
          </p>
        </div>
      </div>
    </section>
  );
}
