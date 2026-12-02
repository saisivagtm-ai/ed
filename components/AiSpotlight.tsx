"use client";
import { useState } from "react";
import { useLang, type Bi } from "@/lib/i18n";
import { AGENTS } from "@/content/ai";
import { useProfile } from "@/lib/profile";
import { AudioButton } from "./AudioButton";

const b = (en: string, hi: string): Bi => ({ en, hi });

const T = {
  title: b("Meet the three AI agents", "तीन AI एजेंट्स से मिलिए"),
  sub: b("Tap a step to watch one case from start to finish.", "किसी स्टेप पर टैप करें और एक केस शुरू से अंत तक देखें।"),
  next: b("Next step", "अगला स्टेप"),
  again: b("Replay", "फिर से देखें"),
  read: b("Read the source page", "सोर्स पेज पढ़ें"),
  fit: b("Looks like a fit for you", "आपके लिए सही लगता है"),
};

export function AiSpotlight() {
  const { t } = useLang();
  const { profile } = useProfile();
  const [id, setId] = useState<(typeof AGENTS)[number]["id"]>("veer");
  const [step, setStep] = useState(0);
  const a = AGENTS.find((x) => x.id === id)!;

  const fits = (aid: string) =>
    !!profile && !profile.generic &&
    ((aid === "veer" && profile.codPct >= 40) ||
      (aid === "sia" && profile.store === "shopify" && profile.pains.some((p) => p === "wismo" || p === "cx")) ||
      (aid === "nova" && (profile.orders >= 50000 || profile.pains.includes("speed"))));

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-2xl font-bold sm:text-3xl">{t(T.title)}</h1>
      <p className="mt-1 text-muted">{t(T.sub)}</p>

      <div role="tablist" className="mt-5 grid grid-cols-3 gap-2">
        {AGENTS.map((x) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={id === x.id}
            onClick={() => { setId(x.id); setStep(0); }}
            className={`relative rounded-2xl border p-3 text-left transition ${id === x.id ? "border-blue bg-blue text-white shadow-lg shadow-blue/25" : "border-black/10 bg-white hover:border-blue/40"}`}
          >
            <span className="text-2xl" aria-hidden>{x.emoji}</span>
            <span className="mt-1 block font-head text-base font-bold">{x.name}</span>
            <span className={`block text-xs ${id === x.id ? "text-white/80" : "text-muted"}`}>{t(x.role)}</span>
            {fits(x.id) && <span className="absolute right-2 top-2 rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold text-ink">★</span>}
          </button>
        ))}
      </div>

      <section className="mt-5 rounded-3xl border border-black/5 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex items-start gap-4">
          <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-tint sm:h-32 sm:w-32">
            <img src={`/img/${a.id}.svg`} alt="" width={640} height={640} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          </div>
          <p className="text-base leading-relaxed sm:text-lg">{t(a.pitch)}</p>
        </div>
        <p className="mt-2 text-sm text-muted">
          {fits(a.id) && <span className="mr-2 rounded-full bg-accent/30 px-2 py-0.5 text-xs font-semibold text-ink">★ {t(T.fit)}</span>}
          {t(a.forWho)}
        </p>

        <div className="mt-4"><AudioButton key={a.id} id={a.id} label={{ en: "20-second intro", hi: "20 सेकंड का परिचय" }} /></div>

        <ol className="mt-6 grid gap-2 sm:grid-cols-4">
          {a.steps.map((s, i) => (
            <li key={i}>
              <button
                onClick={() => setStep(i)}
                aria-current={step === i}
                className={`flex h-full w-full flex-col rounded-xl border p-3 text-left text-sm transition ${i === step ? "border-blue bg-tint" : i < step ? "border-blue/30 bg-white" : "border-black/10 bg-surface text-muted"}`}
              >
                <span className={`mb-1 grid h-6 w-6 place-items-center rounded-full text-xs font-bold ${i <= step ? "bg-blue text-white" : "bg-black/10"}`}>{i + 1}</span>
                <span className="font-semibold">{t(s.title)}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="mt-4 min-h-[5.5rem] rounded-2xl bg-tint p-4" aria-live="polite">
          <p className="text-sm leading-relaxed text-blue-dark sm:text-base">{t(a.steps[step].text)}</p>
        </div>
        <div className="mt-3 flex gap-2">
          <button
            onClick={() => setStep((s) => (s + 1) % a.steps.length)}
            className="rounded-xl bg-blue px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-dark active:scale-95"
          >
            {step === a.steps.length - 1 ? t(T.again) : t(T.next)}
          </button>
        </div>

        <p className="mt-5 border-t border-black/5 pt-3 text-xs text-muted">★ {t(a.proof)}</p>
      </section>
    </main>
  );
}
