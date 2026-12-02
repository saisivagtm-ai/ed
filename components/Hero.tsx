"use client";
import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { UI } from "@/content/ui";
import { Faq } from "./Faq";
import { AudioButton } from "./AudioButton";
import { VideoPlayer } from "./VideoPlayer";

type Tab = "courier" | "aggregator" | "zenroute";
const ORDER: Tab[] = ["courier", "aggregator", "zenroute"];
const CARRIERS = ["Swift Parcel", "Atlas Express", "Kestrel Cargo", "Orion Courier", "Maple Freight", "+295"];

export function Hero({ onStart, onBusy }: { onStart: () => void; onBusy: () => void }) {
  const { t } = useLang();
  const [tab, setTab] = useState<Tab>("zenroute");
  const c = UI.compare[tab];

  return (
    <main>
      <section className="bg-gradient-to-b from-tint to-white">
        <div className="mx-auto max-w-5xl px-4 pb-10 pt-12 sm:pt-16">
          <p className="mb-3 inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-blue shadow-sm">{t(UI.heroKicker)}</p>
          <h1 className="max-w-3xl text-3xl font-bold leading-tight sm:text-5xl">{t(UI.heroTitle)}</h1>
          <p className="mt-4 max-w-2xl text-base text-muted sm:text-lg">{t(UI.heroSub)}</p>
          <VideoPlayer />
          <div className="mt-4"><AudioButton id="what" label={{ en: "or just listen (20 sec)", hi: "या सिर्फ़ सुनें (20 सेकंड)" }} /></div>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <button onClick={onStart} className="rounded-xl bg-blue px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue/25 transition hover:bg-blue-dark active:scale-[0.98]">
              {t(UI.ctaStart)}
            </button>
            <button onClick={onBusy} className="rounded-xl border border-blue/30 bg-white px-6 py-3.5 font-semibold text-blue transition hover:bg-tint active:scale-[0.98]">
              {t(UI.ctaBusy)}
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-10">
        <h2 className="mb-5 text-2xl font-semibold">{t(UI.compareTitle)}</h2>
        <div role="tablist" className="mb-5 grid grid-cols-3 gap-2 rounded-2xl bg-surface p-1.5">
          {ORDER.map((k) => (
            <button
              key={k}
              role="tab"
              aria-selected={tab === k}
              onClick={() => setTab(k)}
              className={`rounded-xl px-2 py-3 text-sm font-semibold transition ${tab === k ? "bg-blue text-white shadow" : "text-ink hover:bg-white"}`}
            >
              {t(UI.tabs[k])}
            </button>
          ))}
        </div>

        <div key={tab} className="rise grid gap-3 md:grid-cols-3">
            <Card label={t(UI.whatLabel)} text={t(c.what)} tone="blue" />
            <Card label={t(UI.youLabel)} text={t(c.you)} tone="ink" />
            <Card label={t(UI.notLabel)} text={t(c.not)} tone="warn" />
          </div>

        {/* Visual: brand -> Zenroute -> carriers */}
        <div className="mt-8 rounded-2xl border border-blue/15 bg-white p-4 sm:p-6" aria-hidden>
          <div className="grid items-center gap-3 sm:grid-cols-[1fr_auto_1.2fr_auto_1.4fr]">
            <Node title={t(UI.flowBrand)} sub="Shopify · OMS · WMS" />
            <Arrow />
            <Node title={t(UI.flowLayer)} sub="Route · Track · Rescue · Returns" highlight={tab === "zenroute"} />
            <Arrow />
            <div className="rounded-xl bg-surface p-3">
              <p className="mb-2 text-xs font-semibold text-muted">{t(UI.flowCarriers)}</p>
              <div className="flex flex-wrap gap-1.5">
                {CARRIERS.map((x) => (
                  <span key={x} className="rounded-full bg-white px-2.5 py-1 text-xs font-medium shadow-sm">{x}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Faq />
    </main>
  );
}

function Card({ label, text, tone }: { label: string; text: string; tone: "blue" | "ink" | "warn" }) {
  const bar = tone === "blue" ? "bg-blue" : tone === "warn" ? "bg-accent" : "bg-ink";
  return (
    <div className="rounded-2xl border border-black/5 bg-white p-4 shadow-sm">
      <div className={`mb-3 h-1 w-10 rounded-full ${bar}`} />
      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
      <p className="text-sm leading-relaxed">{text}</p>
    </div>
  );
}
function Node({ title, sub, highlight }: { title: string; sub: string; highlight?: boolean }) {
  return (
    <div
      className={`rounded-xl p-3 text-center transition-transform ${highlight ? "scale-105 bg-blue text-white shadow-lg shadow-blue/30" : "bg-tint text-ink"}`}
    >
      <p className="text-sm font-semibold">{title}</p>
      <p className={`text-xs ${highlight ? "text-white/80" : "text-muted"}`}>{sub}</p>
    </div>
  );
}
function Arrow() {
  return <div className="text-center text-xl text-blue sm:rotate-0 rotate-90">→</div>;
}
