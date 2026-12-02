"use client";
import { useLang, type Bi } from "@/lib/i18n";

export type Tab = "plan" | "journey" | "ai" | "cases" | "setup";
const TABS: { id: Tab; label: Bi }[] = [
  { id: "plan", label: { en: "Your plan", hi: "आपका प्लान" } },
  { id: "journey", label: { en: "Journey map", hi: "जर्नी मैप" } },
  { id: "ai", label: { en: "AI agents", hi: "AI एजेंट" } },
  { id: "cases", label: { en: "Case studies", hi: "केस स्टडी" } },
  { id: "setup", label: { en: "Your setup", hi: "आपका सेटअप" } },
];

export function SubNav({ tab, onTab }: { tab: Tab; onTab: (t: Tab) => void }) {
  const { t } = useLang();
  return (
    <nav aria-label="Sections" className="sticky top-[57px] z-30 border-b border-black/5 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-4">
        {TABS.map((x) => (
          <button
            key={x.id}
            onClick={() => onTab(x.id)}
            aria-current={tab === x.id ? "page" : undefined}
            className={`shrink-0 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-semibold transition ${tab === x.id ? "border-blue text-blue" : "border-transparent text-muted hover:text-ink"}`}
          >
            {t(x.label)}
          </button>
        ))}
      </div>
    </nav>
  );
}
