import { FAQ } from "@/content/faq";
import { FEATURES } from "@/content/features";
import { AGENTS } from "@/content/ai";
import { CASES } from "@/content/cases";
import type { Bi, Lang } from "./i18n";

// Tiny offline "assistant" for the demo: picks the best-matching card from the sample content. No network, no AI.
const STOP = new Set("the and for how what does can you your with are this that from into have has not who why when which about will any all our out too use get".split(" "));
const tokens = (s: string) => s.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 2 && !STOP.has(w));

type Doc = { text: Bi; keys: string };
const DOCS: Doc[] = [
  ...FAQ.map((x) => ({ text: x.a, keys: `${x.q.en} ${x.q.hi} ${x.a.en}` })),
  ...AGENTS.map((a) => ({ text: a.pitch, keys: `${a.name} ${a.role.en} ${a.role.hi} ${a.pitch.en} ${a.pitch.hi}` })),
  ...FEATURES.map((f) => ({ text: { en: `${f.name.en}: ${f.blurb.en}`, hi: `${f.name.hi}: ${f.blurb.hi}` }, keys: `${f.name.en} ${f.name.hi} ${f.blurb.en} ${f.blurb.hi}` })),
  ...CASES.map((c) => ({ text: { en: `${c.brand} (demo): ${c.headline.en}`, hi: `${c.brand} (डेमो): ${c.headline.hi}` }, keys: `${c.brand} ${c.headline.en} ${c.headline.hi} ${c.stat}` })),
];

const NONE: Bi = {
  en: "I'm a small demo assistant with sample answers only. Try asking about failed deliveries, returns, tracking, carriers or the AI agents.",
  hi: "मैं सिर्फ़ सैंपल जवाबों वाला छोटा डेमो असिस्टेंट हूँ। फेल डिलीवरी, रिटर्न, ट्रैकिंग, कैरियर्स या AI एजेंट्स के बारे में पूछिए।",
};

export function demoAnswer(q: string, lang: Lang): string {
  const qt = new Set(tokens(q));
  let best: Doc | null = null, top = 0;
  for (const d of DOCS) {
    const dt = new Set(tokens(d.keys));
    let s = 0;
    qt.forEach((w) => { if (dt.has(w)) s += w.length > 5 ? 2 : 1; });
    if (s > top) { top = s; best = d; }
  }
  return top >= 2 && best ? best.text[lang] : NONE[lang];
}
