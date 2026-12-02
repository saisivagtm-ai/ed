"use client";
import { useLang } from "@/lib/i18n";
import { UI } from "@/content/ui";
import { useProfile } from "@/lib/profile";

export function Header({ onFill, onHome }: { onFill: () => void; onHome: () => void }) {
  const { lang, setLang, t } = useLang();
  const { profile } = useProfile();
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <button onClick={onHome} className="flex items-baseline gap-2 text-left" aria-label="ZenEd home">
          <span className="font-head text-lg font-bold text-blue">{t(UI.brand)}</span>
          <span className="hidden text-xs text-muted sm:inline">{t(UI.tagline)}</span>
        </button>
        <div className="flex items-center gap-2">
          {profile && (
            <button onClick={onFill} className="rounded-full bg-tint px-3 py-1.5 text-xs font-medium text-blue-dark hover:bg-blue/10">
              {profile.generic ? t(UI.fillDetails) : `${profile.brand || t(UI.editDetails)}${profile.brand ? " · " + t(UI.editDetails) : ""}`}
            </button>
          )}
          <div role="group" aria-label="Language" className="flex overflow-hidden rounded-full border border-black/10 text-xs font-medium">
            {(["en", "hi"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`px-3 py-1.5 ${lang === l ? "bg-blue text-white" : "bg-white text-ink hover:bg-surface"}`}
              >
                {l === "en" ? "EN" : "हिं"}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
