"use client";
import { useEffect, useRef, useState } from "react";
import { useLang, type Bi } from "@/lib/i18n";
import { GENERIC, useProfile, type Pain, type Profile } from "@/lib/profile";
import { BIZ, COD_PRESETS, GOALS, HANDLING, INDUSTRIES, ORDER_BANDS, PAINS, STOREFRONTS, SYSTEMS, UI } from "@/content/ui";
import { Carriers } from "./Carriers";

const b = (en: string, hi: string): Bi => ({ en, hi });
type StepId = "brand" | "biz" | "industry" | "orders" | "cod" | "store" | "systems" | "carriers" | "handling" | "pains" | "goal";
const ORDER: StepId[] = ["brand", "biz", "industry", "orders", "cod", "store", "systems", "carriers", "handling", "pains", "goal"];
const MULTI: StepId[] = ["brand", "cod", "systems", "carriers", "pains"];

const TITLE: Record<StepId, Bi> = {
  brand: b("What's your brand called?", "आपके ब्रांड का नाम क्या है?"),
  biz: b("Who do you ship to?", "आप किसे भेजते हैं?"),
  industry: b("What do you sell?", "आप क्या बेचते हैं?"),
  orders: b("How many orders a month?", "महीने में कितने ऑर्डर?"),
  cod: b("How do customers pay?", "ग्राहक कैसे पेमेंट करते हैं?"),
  store: b("Where do orders come from?", "ऑर्डर कहाँ से आते हैं?"),
  systems: b("Which systems do you use?", "आप कौन से सिस्टम इस्तेमाल करते हैं?"),
  carriers: b("Which carriers do you use?", "आप कौन से कैरियर इस्तेमाल करते हैं?"),
  handling: b("Who fixes failed deliveries today?", "फेल डिलीवरी आज कौन सुलझाता है?"),
  pains: b("Top headaches? Pick up to 3", "सबसे बड़ी परेशानियाँ? 3 तक चुनें"),
  goal: b("Your #1 goal this quarter?", "इस तिमाही का नंबर 1 लक्ष्य?"),
};
const HINT: Partial<Record<StepId, Bi>> = {
  brand: b("We'll use it to personalise your plan. Optional.", "आपके प्लान को आपका बनाने के लिए। वैकल्पिक।"),
  systems: b("Pick all that apply.", "जो लागू हों सब चुनें।"),
};

export function Wizard({ onDone }: { onDone: () => void }) {
  const { t } = useLang();
  const { profile, save } = useProfile();
  const [d, setD] = useState<Profile>(() => (profile && !profile.generic ? profile : { ...GENERIC, brand: "", pains: [], goal: "", handling: "", generic: false, answered: 0 }));
  const [touched, setTouched] = useState<Set<StepId>>(new Set());
  const [i, setI] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const visible = ORDER.filter((s) => !((s === "cod" || s === "handling") && d.biz === "b2b"));
  const step = visible[Math.min(i, visible.length - 1)];
  const last = i >= visible.length - 1;
  const set = <K extends keyof Profile>(k: K, v: Profile[K]) => setD((x) => ({ ...x, [k]: v }));
  const mark = (s: StepId) => setTouched((x) => new Set(x).add(s));

  const finish = (override?: Partial<Profile>, extra?: StepId) => {
    const done = new Set(touched);
    if (extra) done.add(extra);
    const p: Profile = { ...d, ...override, brand: d.brand.trim().slice(0, 40), answered: done.size, generic: done.size === 0 };
    save(p);
    onDone();
  };
  const go = (n: number) => { setI(Math.max(0, n)); window.scrollTo({ top: 0 }); };
  const next = () => (last ? finish() : go(i + 1));
  const pick = <K extends keyof Profile>(s: StepId, k: K, v: Profile[K]) => {
    set(k, v);
    mark(s);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => (last ? finish({ [k]: v } as Partial<Profile>, s) : go(i + 1)), 240);
  };
  const toggle = <T extends string>(arr: T[], v: T, max = 99) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v].slice(-max));

  const pct = Math.round(((i + 1) / visible.length) * 100);
  const bands = ORDER_BANDS;
  const ordersTitle = d.biz === "b2b" ? b("How many shipments a month?", "महीने में कितने शिपमेंट?") : TITLE.orders;
  const card = (on: boolean) => `flex items-center gap-3 rounded-2xl border-2 p-3.5 text-left transition active:scale-[0.98] ${on ? "border-blue bg-tint" : "border-black/10 bg-white hover:border-blue/40"}`;

  return (
    <main className="mx-auto max-w-xl px-4 py-6">
      <div className="mb-5" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label={t(UI.wizOf(i + 1, visible.length))}>
        <div className="mb-1 flex justify-between text-xs font-medium text-muted"><span>{t(UI.wizOf(i + 1, visible.length))}</span><span>{t(UI.wizCaution)}</span></div>
        <div className="h-1.5 overflow-hidden rounded-full bg-black/10"><div className="h-full rounded-full bg-blue transition-all duration-300" style={{ width: `${pct}%` }} /></div>
      </div>

      <section key={step} className="rise" aria-live="polite">
        <h1 className="text-2xl font-bold leading-tight sm:text-3xl">{t(step === "orders" ? ordersTitle : TITLE[step])}</h1>
        {HINT[step] && <p className="mt-1 text-sm text-muted">{t(HINT[step]!)}</p>}

        <div className="mt-5">
          {step === "brand" && (
            <input autoFocus value={d.brand} maxLength={40} onChange={(e) => { set("brand", e.target.value); mark("brand"); }}
              onKeyDown={(e) => e.key === "Enter" && next()} autoComplete="organization" aria-label={t(TITLE.brand)}
              placeholder="Acme Brands" className="w-full rounded-2xl border-2 border-black/15 px-4 py-4 text-lg outline-none focus:border-blue" />
          )}
          {step === "biz" && <div className="grid gap-2.5">{BIZ.map((x) => (
            <button key={x.id} aria-pressed={d.biz === x.id} onClick={() => pick("biz", "biz", x.id)} className={card(d.biz === x.id)}>
              <span className="text-3xl" aria-hidden>{x.emoji}</span><span><span className="block font-semibold">{t(x.name)}</span><span className="text-sm text-muted">{t(x.sub)}</span></span>
            </button>))}</div>}
          {step === "industry" && <div className="grid grid-cols-2 gap-2.5">{INDUSTRIES.map((x) => (
            <button key={x.id} aria-pressed={d.industry === x.id && touched.has("industry")} onClick={() => pick("industry", "industry", x.id)} className={card(d.industry === x.id && touched.has("industry"))}>
              <span className="text-2xl" aria-hidden>{x.emoji}</span><span className="font-semibold">{t(x.name)}</span>
            </button>))}</div>}
          {step === "orders" && <div className="grid gap-2.5">{bands.map((x) => (
            <button key={x.v} aria-pressed={d.orders === x.v && touched.has("orders")} onClick={() => pick("orders", "orders", x.v)} className={card(d.orders === x.v && touched.has("orders"))}><span className="font-semibold">{t(x.label)}</span></button>))}</div>}
          {step === "cod" && (<div>
            <div className="grid grid-cols-3 gap-2.5">{COD_PRESETS.map((x) => (
              <button key={x.v} onClick={() => { set("codPct", x.v); mark("cod"); }} aria-pressed={touched.has("cod") && d.codPct === x.v} className={`${card(touched.has("cod") && d.codPct === x.v)} flex-col justify-center text-center`}>
                <span className="text-2xl" aria-hidden>{x.emoji}</span><span className="text-sm font-semibold">{t(x.label)}</span></button>))}</div>
            <input type="range" min={0} max={100} step={5} value={d.codPct} aria-label="COD %" onChange={(e) => { set("codPct", Number(e.target.value)); mark("cod"); }} className="mt-5 w-full accent-blue" />
            <div className="mt-1 flex justify-between text-sm font-semibold"><span className="text-blue">💳 {100 - d.codPct}%</span><span style={{ color: "#a67c00" }}>💵 COD {d.codPct}%</span></div>
          </div>)}
          {step === "store" && <div className="grid grid-cols-2 gap-2.5">{STOREFRONTS.map((x) => (
            <button key={x.id} aria-pressed={d.store === x.id && touched.has("store")} onClick={() => pick("store", "store", x.id)} className={card(d.store === x.id && touched.has("store"))}>
              <span className="text-xl" aria-hidden>{x.emoji}</span><span className="font-semibold">{t(x.name)}</span></button>))}</div>}
          {step === "systems" && <div className="flex flex-wrap gap-2">{SYSTEMS.map((x) => {
            const on = d.systems.includes(x.id);
            return <button key={x.id} aria-pressed={on} onClick={() => { set("systems", x.id === "none" ? (on ? [] : ["none"]) : toggle(d.systems.filter((s) => s !== "none"), x.id)); mark("systems"); }}
              className={`rounded-full border-2 px-4 py-2.5 text-sm font-semibold transition active:scale-95 ${on ? "border-blue bg-blue text-white" : "border-black/10 bg-white hover:border-blue/40"}`}>{on && "✓ "}{t(x.name)}</button>;
          })}</div>}
          {step === "carriers" && <Carriers value={d.carriers} onChange={(v) => { set("carriers", v); mark("carriers"); }} />}
          {step === "handling" && <div className="grid gap-2.5">{HANDLING.map((x) => (
            <button key={x.id} aria-pressed={d.handling === x.id} onClick={() => pick("handling", "handling", x.id)} className={card(d.handling === x.id)}>
              <span className="text-2xl" aria-hidden>{x.emoji}</span><span className="font-semibold">{t(x.name)}</span></button>))}</div>}
          {step === "pains" && <div className="grid grid-cols-2 gap-2.5">{PAINS.filter((x) => !(x.b2b && d.biz === "d2c") && !(x.d2c && d.biz === "b2b")).map((x) => {
            const on = d.pains.includes(x.id);
            return <button key={x.id} aria-pressed={on} onClick={() => { set("pains", toggle<Pain>(d.pains, x.id, 3)); mark("pains"); }} className={card(on)}>
              <span className="text-xl" aria-hidden>{x.emoji}</span><span className="text-sm font-semibold">{t(x.name)}</span></button>;
          })}</div>}
          {step === "goal" && <div className="grid gap-2.5">{GOALS.map((x) => (
            <button key={x.id} aria-pressed={d.goal === x.id} onClick={() => pick("goal", "goal", x.id)} className={card(d.goal === x.id)}>
              <span className="text-2xl" aria-hidden>{x.emoji}</span><span className="font-semibold">{t(x.name)}</span></button>))}</div>}
        </div>
      </section>

      <div className="mt-7 flex items-center justify-between gap-2">
        <button onClick={() => go(i - 1)} disabled={i === 0} className="rounded-xl px-4 py-3 text-sm font-semibold text-muted hover:bg-surface disabled:opacity-30">← {t(UI.wizBack)}</button>
        <div className="flex gap-2">
          {i >= 3 && !last && <button onClick={() => finish()} className="rounded-xl px-3 py-3 text-sm font-semibold text-blue hover:bg-tint">{t(UI.wizEarly)}</button>}
          {!MULTI.includes(step) && !last && <button onClick={() => go(i + 1)} className="rounded-xl px-4 py-3 text-sm font-semibold text-muted hover:bg-surface">{t(UI.wizSkip)}</button>}
          {(MULTI.includes(step) || last) && <button onClick={next} className="rounded-xl bg-blue px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue/25 hover:bg-blue-dark active:scale-95">{last ? t(UI.wizFinish) : t(UI.wizNext)} →</button>}
        </div>
      </div>
    </main>
  );
}
