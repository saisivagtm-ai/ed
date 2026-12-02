"use client";
import { useMemo, useState } from "react";
import { useLang, type Bi } from "@/lib/i18n";
import { useProfile, type Pain } from "@/lib/profile";
import { FEATURES, STAGES } from "@/content/features";
import { FAMOUS } from "@/content/carriers";
import { INDUSTRIES, STOREFRONTS, SYSTEMS, UI } from "@/content/ui";
import { estimateSavings, PAIN_SHORT, rankBundles } from "@/lib/recommend";
import insights from "@/content/insights.json";

const b = (en: string, hi: string): Bi => ({ en, hi });
const T = {
  hello: (n: string) => b(`${n}, here's your plan`, `${n}, यह रहा आपका प्लान`),
  helloAnon: b("Here's your plan", "यह रहा आपका प्लान"),
  helloGeneric: b("Popular picks for brands like yours", "आप जैसे ब्रांड्स की लोकप्रिय पसंद"),
  start: b("Start here", "यहाँ से शुरू करें"),
  also: b("Then add", "फिर जोड़ें"),
  why: b("Why", "क्यों"),
  see: b("See the products", "प्रोडक्ट देखें"),
  hide: b("Hide", "छिपाएँ"),
  carriers: b("Your carriers", "आपके कैरियर्स"),
  carriersNote: b("All carriers here are fictional demo data.", "यहाँ सभी कैरियर्स काल्पनिक डेमो डेटा हैं।"),
  check: b("we'll check", "हम जाँच लेंगे"),
  road: b("Your first 90 days", "आपके पहले 90 दिन"),
  w1: b("Week 1", "हफ़्ता 1"), m1: b("Month 1", "महीना 1"), m3: b("Month 3", "महीना 3"),
  peers: b("From our demo data", "हमारे डेमो डेटा से"),
  save: b("Rough savings idea", "बचत का मोटा अंदाज़ा"),
  saveNote: b("Estimate: assumes a cautious 25% cut and ₹150 per returned order.", "अंदाज़ा: 25% कमी और हर लौटे ऑर्डर पर ₹150 मानकर।"),
  demo: b("Book a demo", "डेमो बुक करें"),
  demoNote: b("This is a portfolio demo with fictional data, so nothing is booked.", "यह काल्पनिक डेटा वाला पोर्टफ़ोलियो डेमो है, इसलिए कुछ बुक नहीं होता।"),
  copy: b("Copy my plan", "मेरा प्लान कॉपी करें"),
  copied: b("Copied ✓", "कॉपी हो गया ✓"),
  more: b("Add answers for sharper picks", "सटीक सुझावों के लिए और जवाब दें"),
  all: b("Browse all products", "सारे प्रोडक्ट देखें"),
};
const KEYMAP: Record<string, Pain> = { b2b_pod: "pod", reconciliation: "recon" };

export function Brief({ onFill }: { onFill: () => void }) {
  const { t, lang } = useLang();
  const { profile } = useProfile();
  const [open, setOpen] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [demoNote, setDemoNote] = useState(false);
  const ranked = useMemo(() => (profile ? rankBundles(profile) : []), [profile]);
  if (!profile) return null;

  const top = ranked.slice(0, 3);
  const name = (id: string) => FEATURES.find((f) => f.id === id);
  const nm = (id: string) => { const f = name(id); return f ? t(f.name) : id; };
  const personal = !profile.generic;
  const brand = profile.brand || t(b("Your brand", "आपका ब्रांड"));
  const sv = personal && profile.biz !== "b2b" && profile.orders ? estimateSavings(profile) : null;

  // one-line summary built only from stated answers
  const bits: string[] = [];
  if (personal) {
    if (profile.biz !== "b2b" && profile.answered > 4) bits.push(`${profile.codPct}% COD`);
    bits.push(`${profile.orders >= 1e5 ? "1 lakh+" : profile.orders.toLocaleString("en-IN") + "+"} ${profile.biz === "b2b" ? t(b("shipments", "शिपमेंट")) : t(b("orders", "ऑर्डर"))}`);
    if (profile.carriers.length) bits.push(`${profile.carriers.length} ${t(b("carriers", "कैरियर"))}`);
  }

  // roadmap
  const nameOf = (list: { id: string; name: Bi }[], id: string) => { const x = list.find((s) => s.id === id); return x ? t(x.name) : ""; };
  const conn = [profile.store !== "marketplace" && profile.store !== "erp" ? nameOf(STOREFRONTS, profile.store) : "", ...profile.systems.filter((s) => s !== "none" && s !== "other").slice(0, 1).map((s) => nameOf(SYSTEMS, s))].filter(Boolean).join(" + ");
  const road = [
    { k: T.w1, text: b(`Connect ${conn || "your store and carriers"} and turn on tracking.`, `${conn || "अपना स्टोर और कैरियर"} जोड़ें और ट्रैकिंग चालू करें।`) },
    top[0] && { k: T.m1, text: b(`Launch “${top[0].b.title.en}”, starting with ${name(top[0].b.products[0])?.name.en}.`, `“${top[0].b.title.hi}” शुरू करें, पहले ${name(top[0].b.products[0])?.name.hi} से।`) },
    top[1] && { k: T.m3, text: b(`Add “${top[1].b.title.en}” and review results.`, `“${top[1].b.title.hi}” जोड़ें और नतीजे देखें।`) },
  ].filter(Boolean) as { k: Bi; text: Bi }[];

  // peers: only shown when at least 8 samples back it and the topic came up in 20%+ of them
  const peerSrc = profile.biz === "b2b" ? { n: insights.b2b.n, pains: insights.b2b.pains as [string, number][] } : (insights.industry as unknown as Record<string, { n: number; pains: [string, number][] }>)[profile.industry];
  const peerPains = (peerSrc?.pains ?? []).filter(([k, v]) => v >= 20 && k !== "other").map(([k]) => KEYMAP[k] ?? (k as Pain)).filter((k) => PAIN_SHORT[k]).slice(0, 2);
  const indName = INDUSTRIES.find((i) => i.id === profile.industry)?.name;
  const peer = personal && peerSrc && peerSrc.n >= 8 && peerPains.length === 2
    ? b(`Most ${profile.biz === "b2b" ? "B2B teams" : (indName?.en ?? "").toLowerCase() + " brands"} raise ${PAIN_SHORT[peerPains[0]].en} and ${PAIN_SHORT[peerPains[1]].en} first.`,
        `जिन ${profile.biz === "b2b" ? "B2B टीमों" : (indName?.hi ?? "") + " ब्रांड्स"} में ज़्यादातर पहले ${PAIN_SHORT[peerPains[0]].hi} और ${PAIN_SHORT[peerPains[1]].hi} उठाते हैं।`)
    : null;

  const copy = async () => {
    const text = `${brand}: Zenroute plan\n` + top.map((r, i) => `${i + 1}. ${r.b.title.en}: ${r.b.products.slice(0, 3).map((p) => name(p)?.name.en).join(", ")}`).join("\n") + "\n(ZenEd demo: fictional data)";
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-6">
      {!personal && (
        <div className="mb-5 flex flex-col gap-3 rounded-2xl border-2 border-accent bg-accent/10 p-4 sm:flex-row sm:items-center sm:justify-between" role="status">
          <p className="text-sm font-medium">📦 {t(UI.genericBanner)}</p>
          <button onClick={onFill} className="shrink-0 rounded-xl bg-blue px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-dark">{t(UI.genericBannerCta)}</button>
        </div>
      )}

      <section className="rounded-3xl bg-gradient-to-br from-blue to-blue-dark p-6 text-white shadow-xl shadow-blue/20">
        <h1 className="text-2xl font-bold sm:text-3xl">{personal ? (profile.brand ? t(T.hello(brand)) : t(T.helloAnon)) : t(T.helloGeneric)}</h1>
        {bits.length > 0 && <div className="mt-3 flex flex-wrap gap-2">{bits.map((x) => <span key={x} className="rounded-full bg-white/15 px-3 py-1 text-sm font-semibold">{x}</span>)}</div>}
        {personal && profile.answered < 6 && <button onClick={onFill} className="mt-4 text-sm font-semibold underline underline-offset-4">{t(T.more)} →</button>}
      </section>

      <div className="mt-5 space-y-3">
        {top.map((r, i) => {
          const isOpen = open === r.b.id;
          return (
            <article key={r.b.id} className={`rise rounded-2xl border bg-white p-4 shadow-sm ${i === 0 ? "border-blue/50" : "border-black/5"}`} style={{ animationDelay: `${i * 70}ms` }}>
              <p className="text-xs font-bold uppercase tracking-wide text-blue">{t(i === 0 ? T.start : T.also)}</p>
              <div className="mt-1 flex items-start gap-3">
                <span className="text-3xl" aria-hidden>{r.b.emoji}</span>
                <div className="min-w-0">
                  <h2 className="font-head text-lg font-semibold leading-snug">{t(r.b.title)}</h2>
                  <p className="text-sm text-ink/80">{t(r.b.promise)}</p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">{r.b.products.slice(0, 3).map((p) => <span key={p} className="rounded-full bg-tint px-2.5 py-1 text-xs font-semibold text-blue-dark">{nm(p)}</span>)}</div>
              {personal && <p className="mt-3 text-xs text-muted"><span className="font-semibold text-ink">{t(T.why)}:</span> {t(r.why)}</p>}
              {r.b.proof && <p className="mt-2 rounded-lg bg-surface px-3 py-2 text-xs">★ {t(r.b.proof)}</p>}
              <button onClick={() => setOpen(isOpen ? null : r.b.id)} aria-expanded={isOpen} className="mt-3 text-sm font-semibold text-blue hover:underline">{t(isOpen ? T.hide : T.see)} {isOpen ? "▴" : "▾"}</button>
              {isOpen && <ul className="rise mt-2 space-y-2 border-t border-black/5 pt-3">{r.b.products.map((p) => <li key={p} className="text-sm"><span className="font-semibold">{nm(p)}.</span> <span className="text-ink/75">{name(p) && t(name(p)!.blurb)}</span></li>)}</ul>}
            </article>
          );
        })}
      </div>

      {profile.carriers.length > 0 && (
        <section className="mt-6 rounded-2xl border border-black/5 bg-white p-4">
          <h2 className="font-head text-base font-semibold">🚚 {t(T.carriers)}</h2>
          <div className="mt-2 flex flex-wrap gap-2">{profile.carriers.map((c) => {
            const f = FAMOUS.find((x) => x.name === c);
            const ok = f ? true : true;
            return <span key={c} className={`rounded-full px-3 py-1.5 text-sm font-medium ${ok ? "bg-green-50 text-green-800" : "bg-accent/20 text-ink"}`}>{ok ? "✓" : "?"} {c}{!ok && <span className="text-xs text-muted"> · {t(T.check)}</span>}</span>;
          })}</div>
          <p className="mt-2 text-xs text-muted">{t(T.carriersNote)}</p>
        </section>
      )}

      <section className="mt-6 rounded-2xl border border-black/5 bg-white p-4">
        <h2 className="font-head text-base font-semibold">🗓️ {t(T.road)}</h2>
        <ol className="mt-3 space-y-3">{road.map((x, i) => (
          <li key={i} className="flex gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-blue text-xs font-bold text-white">{i + 1}</span><p className="text-sm"><span className="font-semibold">{t(x.k)}:</span> {t(x.text)}</p></li>
        ))}</ol>
      </section>

      {peer && <p className="mt-4 rounded-2xl bg-tint px-4 py-3 text-sm text-blue-dark">💡 <span className="font-semibold">{t(T.peers)}:</span> {t(peer)}</p>}

      {sv && (
        <section className="mt-4 rounded-2xl border border-black/5 bg-white p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-muted">{t(T.save)}</p>
          <p className="mt-1 text-sm">{lang === "hi" ? `हर महीने लगभग ${sv.rtoOrders.toLocaleString("en-IN")} ऑर्डर लौट सकते हैं। 25% कमी ≈ ₹${sv.rupees.toLocaleString("en-IN")} महीना।` : `About ${sv.rtoOrders.toLocaleString("en-IN")} orders a month may return. A 25% cut ≈ ₹${sv.rupees.toLocaleString("en-IN")} a month.`}</p>
          <p className="mt-1 text-xs text-muted">{t(T.saveNote)}</p>
        </section>
      )}

      <div className="mt-6 flex flex-col gap-2 sm:flex-row">
        <button onClick={() => setDemoNote(true)} className="rounded-xl bg-blue px-6 py-3.5 text-center font-semibold text-white shadow-lg shadow-blue/25 hover:bg-blue-dark active:scale-[0.98]">{t(T.demo)}</button>
        <button onClick={copy} className="rounded-xl border border-blue/30 bg-white px-6 py-3.5 font-semibold text-blue hover:bg-tint active:scale-[0.98]">{copied ? t(T.copied) : t(T.copy)}</button>
      </div>
      {demoNote && <p role="status" className="mt-3 rounded-xl bg-tint px-4 py-3 text-sm text-blue-dark">{t(T.demoNote)}</p>}

      <details className="mt-8 rounded-2xl border border-black/5 bg-white p-4">
        <summary className="cursor-pointer font-semibold">{t(T.all)}</summary>
        {STAGES.map((s) => (
          <div key={s.id} className="mt-4">
            <h3 className="text-sm font-bold text-blue">{s.emoji} {t(s.name)}</h3>
            <ul className="mt-1 space-y-1">{FEATURES.filter((f) => f.stage === s.id).map((f) => <li key={f.id} className="text-sm"><span className="font-semibold">{t(f.name)}.</span> <span className="text-ink/70">{t(f.blurb)}</span></li>)}</ul>
          </div>
        ))}
      </details>
    </main>
  );
}
