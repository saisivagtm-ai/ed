"use client";
import { useRef, useState } from "react";
import { useLang, type Bi } from "@/lib/i18n";
import { FAMOUS, CARRIER_COUNT } from "@/content/carriers";

const b = (en: string, hi: string): Bi => ({ en, hi });
const T = {
  connected: b("carriers connected", "कैरियर्स जुड़े हैं"),
  tap: b("Tap the ones you use", "जिन्हें आप इस्तेमाल करते हैं, उन पर टैप करें"),
  search: b("Search any other carrier", "कोई और कैरियर खोजें"),
  more: b("Show more", "और दिखाएँ"),
  less: b("Show less", "कम दिखाएँ"),
  none: b("No match. Your Zenroute contact can check it.", "नहीं मिला। आपका Zenroute संपर्क जाँच लेगा।"),
};
const VISIBLE = 18;

export function Carriers({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const { t } = useLang();
  const [all, setAll] = useState<[string, string][] | null>(null);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const loading = useRef(false);

  const toggle = (name: string) => onChange(value.includes(name) ? value.filter((x) => x !== name) : [...value, name].slice(0, 30));
  const load = () => {
    if (all || loading.current) return;
    loading.current = true;
    fetch("/carriers.json").then((r) => r.json()).then(setAll).catch(() => setAll([])).finally(() => { loading.current = false; });
  };
  const famous = new Set(FAMOUS.map((c) => c.name.toLowerCase()));
  const custom = value.filter((v) => !famous.has(v.toLowerCase()));
  const needle = q.trim().toLowerCase();
  const hits = needle.length >= 2 && all ? all.filter(([s, n]) => (n.toLowerCase().includes(needle) || s.includes(needle)) && !value.includes(n)).slice(0, 6) : [];
  const list = open ? FAMOUS : FAMOUS.slice(0, VISIBLE);

  return (
    <div>
      <div className="mb-4 flex items-baseline gap-2">
        <span className="font-head text-4xl font-bold text-blue">{CARRIER_COUNT}</span>
        <span className="text-sm font-medium text-muted">{t(T.connected)}</span>
      </div>
      <p className="mb-2 text-sm font-semibold">{t(T.tap)}</p>
      <div className="flex flex-wrap gap-2">
        {list.map((c) => {
          const on = value.includes(c.name);
          return (
            <button key={c.id} type="button" aria-pressed={on} onClick={() => toggle(c.name)}
              className={`rounded-full border px-3.5 py-2 text-sm font-medium transition active:scale-95 ${on ? "border-blue bg-blue text-white" : "border-black/15 bg-white hover:border-blue/50"}`}>
              {on && "✓ "}{c.name}
            </button>
          );
        })}
        {custom.map((n) => (
          <button key={n} type="button" aria-pressed onClick={() => toggle(n)} className="rounded-full border border-blue bg-blue px-3.5 py-2 text-sm font-medium text-white active:scale-95">✓ {n} ×</button>
        ))}
        <button type="button" onClick={() => setOpen(!open)} className="rounded-full px-3 py-2 text-sm font-semibold text-blue hover:bg-tint">{open ? t(T.less) : t(T.more)}</button>
      </div>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value.slice(0, 40))}
        onFocus={load}
        placeholder={t(T.search)}
        aria-label={t(T.search)}
        className="mt-4 w-full rounded-xl border border-black/15 bg-white px-3.5 py-3 text-base outline-none focus:border-blue focus:ring-2 focus:ring-blue/20"
      />
      {needle.length >= 2 && (
        <div className="mt-2 flex flex-wrap gap-2" aria-live="polite">
          {hits.map(([s, n]) => (
            <button key={s} type="button" onClick={() => { toggle(n); setQ(""); }} className="rounded-full border border-dashed border-blue/50 px-3.5 py-2 text-sm font-medium text-blue hover:bg-tint">＋ {n}</button>
          ))}
          {all && hits.length === 0 && <p className="text-sm text-muted">{t(T.none)}</p>}
        </div>
      )}
    </div>
  );
}
