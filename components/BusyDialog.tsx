"use client";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { UI } from "@/content/ui";

/** Two steps: a funny nudge to fill the form, then an honest warning if they still skip. */
export function BusyDialog({ onFill, onSkip, onClose }: { onFill: () => void; onSkip: () => void; onClose: () => void }) {
  const { t } = useLang();
  const [step, setStep] = useState<1 | 2>(1);
  const first = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    first.current?.focus();
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose, step]);

  const warn = step === 2;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 sm:items-center" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="busy-title"
        key={step}
        onClick={(e) => e.stopPropagation()}
        className={`pop w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl ${warn ? "border-2 border-accent" : ""}`}
      >
        <h2 id="busy-title" className="mb-2 text-xl font-bold">{t(warn ? UI.warnTitle : UI.busyTitle)}</h2>
        <p className="mb-6 text-sm leading-relaxed text-muted">{t(warn ? UI.warnBody : UI.busyBody)}</p>
        <div className="flex flex-col gap-2">
          <button
            ref={first}
            onClick={onFill}
            className="rounded-xl bg-blue px-4 py-3 font-semibold text-white hover:bg-blue-dark active:scale-[0.98]"
          >
            {t(warn ? UI.warnFill : UI.busyFill)}
          </button>
          <button
            onClick={() => (warn ? onSkip() : setStep(2))}
            className="rounded-xl px-4 py-3 text-sm font-medium text-muted hover:bg-surface"
          >
            {t(warn ? UI.warnShow : UI.busySkip)}
          </button>
        </div>
      </div>
    </div>
  );
}
