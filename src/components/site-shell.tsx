import type { ReactNode } from "react";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--frame)] p-2 pb-24 sm:p-4 md:p-8 md:pb-8 lg:p-10">
      <div className="mx-auto max-w-[1360px] overflow-x-clip bg-[var(--paper)]">{children}</div>
    </div>
  );
}
