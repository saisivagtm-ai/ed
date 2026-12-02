import { FEATURES, type Feature } from "@/content/features";
import { BUNDLES, type Bundle } from "@/content/bundles";
import type { Goal, Pain, Profile } from "./profile";
import type { Bi } from "./i18n";

export type Tier = "must" | "next" | "later";
export type Ranked = { f: Feature; score: number; tier: Tier; why: Bi };
export type RankedBundle = { b: Bundle; score: number; why: Bi };

export const PAIN_SHORT: Record<Pain, Bi> = {
  rto: { en: "returns (RTO)", hi: "RTO" },
  ndr: { en: "failed deliveries", hi: "फेल डिलीवरी" },
  wismo: { en: "status calls", hi: "स्टेटस कॉल" },
  returns: { en: "customer returns", hi: "ग्राहक रिटर्न" },
  speed: { en: "manual work", hi: "मैनुअल काम" },
  cx: { en: "customer experience", hi: "ग्राहक अनुभव" },
  cost: { en: "shipping cost", hi: "शिपिंग खर्च" },
  integration: { en: "integrations", hi: "इंटीग्रेशन" },
  pod: { en: "proof of delivery", hi: "प्रूफ़ ऑफ़ डिलीवरी" },
  recon: { en: "reconciliation", hi: "रिकंसिलिएशन" },
};
const GOAL_SHORT: Record<Goal, Bi> = {
  rto: { en: "cut RTO", hi: "RTO घटाना" },
  support: { en: "fewer support calls", hi: "कम सपोर्ट कॉल" },
  returns: { en: "smoother returns", hi: "आसान रिटर्न" },
  ops: { en: "save ops hours", hi: "ऑप्स के घंटे बचाना" },
  growth: { en: "grow repeat orders", hi: "रिपीट ऑर्डर बढ़ाना" },
};

// Safe starter picks when someone skips everything.
const GENERIC_BUNDLES = ["stop-rto", "calm-support", "right-carrier"];

const fmt = (n: number) => n.toLocaleString("en-IN");

/** Scores each outcome bundle against the visitor's answers. Every point comes from a stated answer, so the "why" line is always true. */
export function rankBundles(p: Profile): RankedBundle[] {
  const out: RankedBundle[] = [];
  for (const b of BUNDLES) {
    if (!b.biz.includes(p.biz)) continue;
    if (p.generic) {
      const i = GENERIC_BUNDLES.indexOf(b.id);
      out.push({ b, score: i >= 0 ? 10 - i : 1, why: { en: "A common first pick.", hi: "ज़्यादातर की पहली पसंद।" } });
      continue;
    }
    let score = 0;
    let best = 0;
    let why: Bi = { en: "Useful as you grow.", hi: "बढ़ने पर काम आएगा।" };
    const gain = (pts: number, w: Bi) => { score += pts; if (pts > best) { best = pts; why = w; } };

    p.pains.forEach((pain, i) => {
      const w = b.pains[pain];
      if (w) gain(w * (i === 0 ? 1.5 : 1), { en: `You flagged ${PAIN_SHORT[pain].en}.`, hi: `आपने ${PAIN_SHORT[pain].hi} बताया।` });
    });
    if (p.goal && b.goal === p.goal) gain(4, { en: `Your goal: ${GOAL_SHORT[p.goal].en}.`, hi: `आपका लक्ष्य: ${GOAL_SHORT[p.goal].hi}।` });
    if (b.cod && p.biz !== "b2b" && p.codPct >= 40) gain(b.cod + (p.codPct >= 60 ? 1 : 0), { en: `${p.codPct}% COD means more failed deliveries.`, hi: `${p.codPct}% COD यानी ज़्यादा फेल डिलीवरी।` });
    if (b.volume && p.orders >= 50000) gain(b.volume, { en: `${fmt(p.orders)}+ a month: automate.`, hi: `महीने में ${fmt(p.orders)}+: ऑटोमेट करें।` });
    if (b.carriers && p.carriers.length >= 3) gain(b.carriers, { en: `${p.carriers.length} carriers: route smartly.`, hi: `${p.carriers.length} कैरियर: स्मार्ट रूटिंग।` });
    if (b.manual && (p.handling === "calls" || p.handling === "whatsapp")) gain(b.manual, { en: "Your team fixes these by hand.", hi: "आपकी टीम इन्हें हाथ से सुलझाती है।" });
    if (b.id === "calm-support" && p.store === "shopify" && p.pains.length === 0) score += 1;
    out.push({ b, score, why });
  }
  return out.sort((a, c) => c.score - a.score);
}

/** Per-product ranking, used by the journey map and the full catalogue. */
export function recommend(p: Profile): Ranked[] {
  const top = new Set(rankBundles(p).slice(0, 3).flatMap((r) => r.b.products));
  return FEATURES.map((f) => {
    if (f.shopify && p.store !== "shopify") return { f, score: 0, tier: "later" as Tier, why: { en: "Needs a Shopify store.", hi: "इसके लिए Shopify स्टोर चाहिए।" } };
    let score = top.has(f.id) ? 6 : 1;
    const hit = p.pains.findIndex((x) => f.solves.includes(x));
    if (hit >= 0) score += hit === 0 ? 3 : 1.5;
    if (f.cod && p.biz !== "b2b" && p.codPct >= 40) score += 1.5;
    if (f.volume === "high") score += p.orders >= 50000 ? 1 : p.orders < 10000 ? -1.5 : 0;
    const tier: Tier = score >= 6 ? "must" : score >= 3.5 ? "next" : "later";
    return { f, score, tier, why: { en: "", hi: "" } };
  }).sort((a, b) => b.score - a.score);
}

/** Rough RTO savings estimate for D2C. Assumptions are shown to the visitor. */
export function estimateSavings(p: Profile) {
  const rtoRate = 0.12 + (p.codPct / 100) * 0.1;
  const rtoOrders = Math.round(p.orders * rtoRate);
  const saved = Math.round(rtoOrders * 0.25);
  return { rtoOrders, saved, rupees: saved * 150 };
}
