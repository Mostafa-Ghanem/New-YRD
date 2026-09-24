import { CONTACTS } from "@/lib/site-nav";

type StickyMobileCTAProps = {
  href?: string;
  label?: string;
};

/**
 * Fixed bottom-of-viewport call-to-action shown on mobile + tablet (below lg).
 * Two buttons: primary "get a free quote" + secondary WhatsApp contact.
 */
export function StickyMobileCTA({
  href = "/estimate",
  label = "Get a free quote",
}: StickyMobileCTAProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--hairline)] bg-[var(--paper)] p-3 pb-[max(env(safe-area-inset-bottom),12px)] lg:hidden">
      <div className="mx-auto flex max-w-3xl items-stretch gap-2">
        <a
          href={href}
          className="flex flex-1 items-center justify-center gap-2 bg-[var(--ink)] px-4 py-3 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-white sm:py-4"
        >
          <span>{label}</span>
          <span aria-hidden>→</span>
        </a>
        <a
          href={CONTACTS.whatsapp.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Contact us on WhatsApp ${CONTACTS.whatsapp.display}`}
          className="flex shrink-0 items-center justify-center gap-2 border border-[var(--hairline)] bg-[var(--paper)] px-4 py-3 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] sm:py-4"
        >
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
