import { useMemo, useState, type FormEvent } from "react";
import { CONTACTS } from "@/lib/site-nav";
import type { LandingPageConfig } from "@/lib/google-ads-landing-data";
import { collectAttribution, trackQuoteSuccess, trackWhatsAppClick } from "@/lib/google-ads-tracking";

export function AdsLandingPage({ page }: { page: LandingPageConfig }) {
  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--frame)] p-0 pb-20 sm:p-3 sm:pb-20 lg:p-6 lg:pb-6">
      <div className="mx-auto max-w-[1360px] overflow-hidden bg-[var(--paper)] shadow-[0_0_0_1px_var(--hairline)]">
        <LandingHeader page={page} />
        <Hero page={page} />
        <ProofStrip />
        <Benefits page={page} />
        <Deliverables page={page} />
        <Projects page={page} />
        <Process page={page} />
        <Faq page={page} />
        <FinalCta page={page} />
        <LandingFooter />
      </div>
      <MobileCta page={page} />
    </div>
  );
}

function LandingHeader({ page }: { page: LandingPageConfig }) {
  const whatsapp = () => trackWhatsAppClick({ landing_page: page.slug, ad_group: page.adGroup, placement: "header" });
  return (
    <header className="flex min-h-16 items-center justify-between gap-4 border-b border-[var(--hairline)] px-5 py-3 sm:px-8 lg:px-12">
      <a href="/" aria-label="YRD home" className="font-display text-2xl font-bold tracking-[-0.04em]">YRD<span className="text-[var(--red)]">.</span></a>
      <div className="hidden items-center gap-6 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-soft)] md:flex">
        <span>Cairo · Since 1996</span><span className="h-4 w-px bg-[var(--hairline)]" aria-hidden />
        <a href={CONTACTS.phone.href} className="hover:text-[var(--red)]">{CONTACTS.phone.display}</a>
      </div>
      <a href={CONTACTS.whatsapp.href} target="_blank" rel="noopener noreferrer" onClick={whatsapp} className="min-h-11 border border-[var(--hairline)] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] hover:bg-[var(--ink)] hover:text-white">WhatsApp</a>
    </header>
  );
}

function Hero({ page }: { page: LandingPageConfig }) {
  return (
    <section className="border-b border-[var(--hairline)]">
      <div className="grid lg:grid-cols-[1.12fr_.88fr]">
        <div className="flex flex-col justify-center border-b border-[var(--hairline)] px-5 py-10 sm:px-8 sm:py-14 lg:border-b-0 lg:border-r lg:px-14 lg:py-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--red)]">{page.eyebrow}</p>
          <h1 className="mt-4 max-w-[16ch] font-display text-[clamp(2.6rem,6vw,5.7rem)] font-bold leading-[.92] tracking-[-0.045em] text-[var(--ink)]">{page.h1}</h1>
          <p className="mt-6 max-w-[62ch] text-[16px] leading-[1.75] text-[var(--ink-soft)] sm:text-[18px]">{page.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className="inline-flex min-h-12 items-center justify-center bg-[var(--ink)] px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-[var(--red)]">Request a free project quote →</a>
            <a href="#work" className="inline-flex min-h-12 items-center justify-center border border-[var(--hairline)] px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.12em] hover:bg-[var(--frame)]">See relevant work ↓</a>
          </div>
          <p className="mt-6 text-[12px] leading-5 text-[var(--meta)]">{page.proofLine}</p>
        </div>
        <div id="quote" className="scroll-mt-4 bg-[var(--frame)] p-5 sm:p-8 lg:p-10">
          <LeadForm page={page} />
        </div>
      </div>
      <figure className="relative aspect-[16/7] min-h-[240px] overflow-hidden bg-[var(--ink)] sm:min-h-[340px]">
        <img src={page.heroImage} alt={page.heroAlt} fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        <figcaption className="absolute bottom-0 left-0 bg-[var(--ink)] px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">Selected YRD corporate work</figcaption>
      </figure>
    </section>
  );
}

function LeadForm({ page }: { page: LandingPageConfig }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", email: "", company: "", area: "", address: "", message: "", website: "" });
  const requiredOk = useMemo(() => form.name.trim().length > 1 && form.phone.trim().length >= 6 && /^\S+@\S+\.\S+$/.test(form.email) && form.area.trim().length > 0, [form]);
  const set = (key: keyof typeof form, value: string) => setForm((prev) => ({ ...prev, [key]: value }));

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!requiredOk || status === "sending") return;
    setStatus("sending"); setError("");
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...form, service: page.service, landingPage: page.slug, adGroup: page.adGroup, attribution: collectAttribution() }),
      });
      const result = await response.json() as { ok?: boolean; message?: string };
      if (!response.ok || !result.ok) throw new Error(result.message || "Could not send your request.");
      setStatus("success");
      trackQuoteSuccess({ landing_page: page.slug, ad_group: page.adGroup });
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Could not send your request.");
    }
  }

  if (status === "success") return (
    <div className="flex min-h-[520px] flex-col justify-center border border-[var(--hairline)] bg-[var(--paper)] p-7 sm:p-9" role="status" aria-live="polite">
      <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--red)]">Request sent</div>
      <h2 className="mt-3 font-display text-4xl font-bold leading-none tracking-[-0.03em]">Thank you, {form.name.split(" ")[0]}.</h2>
      <p className="mt-5 max-w-md text-[15px] leading-7 text-[var(--ink-soft)]">Your project brief reached YRD successfully. The team can now review the scope and follow up using the contact details you provided.</p>
      <a href={CONTACTS.whatsapp.href} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick({ landing_page: page.slug, ad_group: page.adGroup, placement: "success" })} className="mt-7 inline-flex min-h-12 w-fit items-center bg-[var(--ink)] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-[var(--red)]">Add details on WhatsApp →</a>
    </div>
  );

  const input = "min-h-12 w-full border border-[var(--hairline)] bg-white px-4 py-3 text-[15px] outline-none placeholder:text-[var(--meta)] focus:border-[var(--red)]";
  const label = "mb-2 block text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-soft)]";
  return (
    <form onSubmit={submit} className="border border-[var(--hairline)] bg-[var(--paper)] p-5 sm:p-7" noValidate>
      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--red)]">Project brief · No obligation</p>
      <h2 className="mt-2 font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em]">Tell us about your office.</h2>
      <p className="mt-3 text-[13px] leading-6 text-[var(--ink-soft)]">Share the essentials. YRD will review the project and contact you about the right design or fit-out next step.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label><span className={label}>Name *</span><input className={input} value={form.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" required maxLength={100} /></label>
        <label><span className={label}>Phone / WhatsApp *</span><input className={input} value={form.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" inputMode="tel" required maxLength={30} /></label>
        <label><span className={label}>Work email *</span><input className={input} type="email" value={form.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" required maxLength={120} /></label>
        <label><span className={label}>Company</span><input className={input} value={form.company} onChange={(e) => set("company", e.target.value)} autoComplete="organization" maxLength={120} /></label>
        <label><span className={label}>Project area (m²) *</span><input className={input} value={form.area} onChange={(e) => set("area", e.target.value)} inputMode="decimal" placeholder="e.g. 800" required maxLength={40} /></label>
        <label><span className={label}>Project location</span><input className={input} value={form.address} onChange={(e) => set("address", e.target.value)} placeholder="New Cairo, Giza…" maxLength={180} /></label>
      </div>
      <label className="mt-4 block"><span className={label}>Anything we should know?</span><textarea className={`${input} min-h-24 resize-y`} value={form.message} onChange={(e) => set("message", e.target.value)} maxLength={1200} placeholder="Timeline, current status, special rooms or requirements…" /></label>
      <label className="absolute -left-[9999px]" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => set("website", e.target.value)} /></label>
      {status === "error" && <p className="mt-4 border-l-2 border-[var(--red)] pl-3 text-[13px] text-[var(--red)]" role="alert">{error}</p>}
      <button type="submit" disabled={!requiredOk || status === "sending"} className="mt-5 min-h-13 w-full bg-[var(--ink)] px-5 py-4 text-[12px] font-semibold uppercase tracking-[0.13em] text-white hover:bg-[var(--red)] disabled:cursor-not-allowed disabled:opacity-40">{status === "sending" ? "Sending…" : "Request my project quote →"}</button>
      <p className="mt-3 text-center text-[10px] leading-4 text-[var(--meta)]">Your details are sent to YRD's existing quote workflow. No payment or commitment.</p>
    </form>
  );
}

function ProofStrip() {
  const facts = [["1996", "Established in Cairo"], ["15+", "Countries served"], ["Design + Build", "One delivery team"], ["Corporate", "Office-focused portfolio"]];
  return <section aria-label="YRD facts" className="grid border-b border-[var(--hairline)] sm:grid-cols-2 lg:grid-cols-4">{facts.map(([big,small],i)=><div key={big} className={`px-5 py-6 sm:px-7 ${i ? "border-t sm:border-t-0 sm:border-l" : ""} border-[var(--hairline)]`}><div className="font-display text-2xl font-bold tracking-[-0.03em]">{big}</div><div className="mt-1 text-[10px] uppercase tracking-[0.13em] text-[var(--meta)]">{small}</div></div>)}</section>;
}

function SectionLabel({ children }: { children: string }) { return <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--red)]">{children}</p>; }
function Benefits({ page }: { page: LandingPageConfig }) { return <section className="border-b border-[var(--hairline)] px-5 py-14 sm:px-8 lg:px-14 lg:py-20"><SectionLabel>Why this approach</SectionLabel><h2 className="mt-3 max-w-[18ch] font-display text-4xl font-bold leading-[1] tracking-[-0.035em] sm:text-5xl">Built for business requirements, not generic decoration.</h2><div className="mt-10 grid border border-[var(--hairline)] md:grid-cols-2 lg:grid-cols-4">{page.benefits.map((b,i)=><article key={b.title} className={`p-6 ${i ? "border-t md:border-t-0 md:border-l" : ""} border-[var(--hairline)]`}><span className="text-[10px] font-semibold tracking-[0.14em] text-[var(--meta)]">0{i+1}</span><h3 className="mt-5 font-display text-xl font-bold">{b.title}</h3><p className="mt-3 text-[14px] leading-6 text-[var(--ink-soft)]">{b.body}</p></article>)}</div></section>; }
function Deliverables({ page }: { page: LandingPageConfig }) { return <section className="grid border-b border-[var(--hairline)] lg:grid-cols-[.8fr_1.2fr]"><div className="bg-[var(--ink)] px-5 py-12 text-white sm:px-8 lg:px-14 lg:py-16"><SectionLabel>Scope</SectionLabel><h2 className="mt-3 font-display text-4xl font-bold leading-none">What your project can include.</h2><p className="mt-5 max-w-md text-[14px] leading-7 text-white/65">The final scope is tailored to your site and project stage. These are the core deliverables relevant to this search intent.</p></div><div className="grid sm:grid-cols-2">{page.deliverables.map((x,i)=><div key={x} className="flex min-h-20 items-center gap-4 border-b border-[var(--hairline)] px-5 py-5 sm:border-l sm:px-7"><span className="text-[10px] font-semibold text-[var(--red)]">{String(i+1).padStart(2,"0")}</span><span className="font-display text-lg font-semibold">{x}</span></div>)}</div></section>; }
function Projects({ page }: { page: LandingPageConfig }) { return <section id="work" className="scroll-mt-4 border-b border-[var(--hairline)] px-5 py-14 sm:px-8 lg:px-14 lg:py-20"><SectionLabel>Relevant corporate work</SectionLabel><div className="mt-3 flex flex-wrap items-end justify-between gap-5"><h2 className="font-display text-4xl font-bold leading-none tracking-[-0.035em] sm:text-5xl">Proof in delivered spaces.</h2><a href="/corporate" className="text-[11px] font-semibold uppercase tracking-[0.12em] underline underline-offset-4">Explore corporate portfolio →</a></div><div className="mt-9 grid gap-6 lg:grid-cols-3">{page.projects.map((p)=><article key={p.name} className="border border-[var(--hairline)]"><div className="aspect-[4/3] overflow-hidden bg-[var(--frame)]"><img src={p.image} alt={p.alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]" /></div><div className="p-5"><h3 className="font-display text-2xl font-bold">{p.name}</h3><p className="mt-2 text-[11px] uppercase tracking-[0.12em] text-[var(--meta)]">{p.meta}</p></div></article>)}</div></section>; }
function Process({ page }: { page: LandingPageConfig }) { return <section className="border-b border-[var(--hairline)] px-5 py-14 sm:px-8 lg:px-14 lg:py-20"><SectionLabel>How YRD works</SectionLabel><h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.035em] sm:text-5xl">A clear path from brief to handover.</h2><div className="mt-9 grid border-y border-[var(--hairline)] lg:grid-cols-3">{page.process.map((p,i)=><article key={p.step} className={`py-7 lg:px-7 ${i ? "border-t lg:border-t-0 lg:border-l" : ""} border-[var(--hairline)]`}><span className="text-[11px] font-semibold tracking-[0.16em] text-[var(--red)]">{p.step}</span><h3 className="mt-4 font-display text-2xl font-bold">{p.title}</h3><p className="mt-3 text-[14px] leading-7 text-[var(--ink-soft)]">{p.body}</p></article>)}</div></section>; }
function Faq({ page }: { page: LandingPageConfig }) { return <section className="grid border-b border-[var(--hairline)] lg:grid-cols-[.7fr_1.3fr]"><div className="px-5 py-12 sm:px-8 lg:px-14 lg:py-16"><SectionLabel>Questions before a brief</SectionLabel><h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.035em]">What clients usually ask.</h2></div><div className="border-t border-[var(--hairline)] lg:border-t-0 lg:border-l">{page.faqs.map((f)=><details key={f.q} className="group border-b border-[var(--hairline)] p-5 sm:p-7"><summary className="cursor-pointer list-none pr-8 font-display text-lg font-semibold marker:hidden">{f.q}<span className="float-right text-[var(--red)] group-open:rotate-45">+</span></summary><p className="mt-4 max-w-2xl text-[14px] leading-7 text-[var(--ink-soft)]">{f.a}</p></details>)}</div></section>; }
function FinalCta({ page }: { page: LandingPageConfig }) { return <section className="bg-[var(--red)] px-5 py-14 text-white sm:px-8 lg:px-14 lg:py-20"><div className="max-w-4xl"><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/70">Next step</p><h2 className="mt-3 font-display text-[clamp(2.8rem,7vw,6.4rem)] font-bold leading-[.9] tracking-[-0.045em]">Planning an office project?</h2><p className="mt-6 max-w-xl text-[16px] leading-7 text-white/80">Send the core project details. YRD can review whether the right next step is {page.service === "Implementation" ? "a fit-out scope" : "a design brief"} or a full turnkey package.</p><a href="#quote" className="mt-7 inline-flex min-h-13 items-center bg-white px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.13em] text-[var(--ink)]">Request a free project quote ↑</a></div></section>; }
function LandingFooter() { return <footer className="flex flex-wrap items-center justify-between gap-3 px-5 py-6 text-[10px] uppercase tracking-[0.12em] text-[var(--meta)] sm:px-8"><span>YRD · Interior Design & Construction · Cairo</span><span>quote@yr-d.com · {CONTACTS.phone.display}</span></footer>; }
function MobileCta({ page }: { page: LandingPageConfig }) { return <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--hairline)] bg-white p-2 pb-[max(env(safe-area-inset-bottom),8px)] lg:hidden"><div className="mx-auto flex max-w-3xl gap-2"><a href="#quote" className="flex min-h-12 flex-1 items-center justify-center bg-[var(--ink)] px-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-white">Get project quote</a><a href={CONTACTS.whatsapp.href} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick({ landing_page: page.slug, ad_group: page.adGroup, placement: "mobile_sticky" })} className="flex min-h-12 items-center justify-center border border-[var(--hairline)] px-4 text-[11px] font-semibold uppercase tracking-[0.1em]">WhatsApp</a></div></div>; }
