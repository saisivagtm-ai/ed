import type { Bi } from "@/lib/i18n";
import type { Biz, Goal, Pain } from "@/lib/profile";

const b = (en: string, hi: string): Bi => ({ en, hi });

export type Bundle = {
  id: string;
  emoji: string;
  title: Bi; // ≤ 5 words
  promise: Bi; // ≤ 10 words
  products: string[]; // feature ids, most important first
  proof?: Bi;
  biz: Biz[]; // who it is for
  // scoring: which answers pull this bundle up
  pains: Partial<Record<Pain, number>>;
  goal?: Goal;
  cod?: number; // extra points when COD share >= 40%
  volume?: number; // extra points when orders >= 50,000
  carriers?: number; // extra points when 3+ carriers
  manual?: number; // extra when failed deliveries are handled by hand
};

export const BUNDLES: Bundle[] = [
  { id: "stop-rto", emoji: "📉", title: b("Stop parcels coming back", "लौटते पार्सल रोकें"),
    promise: b("Fix failed deliveries before they become RTO.", "फेल डिलीवरी को RTO बनने से पहले सुलझाएँ।"),
    products: ["ndr", "veer", "reco-adv", "edit-order"], biz: ["d2c", "both"],
    proof: b("Lumera (demo): Veer resolves 75% of failed deliveries the same day.", "Lumera (डेमो): वीर 75% फेल डिलीवरी उसी दिन सुलझाता है।"),
    pains: { rto: 5, ndr: 5 }, goal: "rto", cod: 3, manual: 2 },
  { id: "calm-support", emoji: "📞", title: b("End 'where is my order?'", "'ऑर्डर कहाँ है?' खत्म करें"),
    promise: b("Customers see live status. Support stops chasing.", "ग्राहक लाइव स्टेटस देखते हैं। सपोर्ट को पीछे नहीं भागना पड़ता।"),
    products: ["tracking-page", "wa-adv", "edd-adv", "sia"], biz: ["d2c", "both"],
    proof: b("Willow & Leaf (demo): 52% fewer status calls.", "Willow & Leaf (डेमो): स्टेटस कॉल 52% कम।"),
    pains: { wismo: 5, cx: 4 }, goal: "support" },
  { id: "right-carrier", emoji: "🚚", title: b("Right carrier, every order", "हर ऑर्डर पर सही कैरियर"),
    promise: b("AI picks the best carrier for each route.", "AI हर रूट का सबसे अच्छा कैरियर चुनता है।"),
    products: ["reco-adv", "serviceability", "control-tower", "order-creation"], biz: ["d2c", "b2b", "both"],
    proof: b("CureWell (demo): 29% lower RTO with performance-based allocation.", "CureWell (डेमो): परफ़ॉर्मेंस-आधारित आवंटन से RTO 29% कम।"),
    pains: { cost: 4, speed: 3, rto: 3 }, carriers: 4, volume: 2 },
  { id: "easy-returns", emoji: "↩️", title: b("Painless returns", "आसान रिटर्न"),
    promise: b("Branded portal, auto pickup, exchange-first.", "ब्रांडेड पोर्टल, ऑटो पिकअप, पहले एक्सचेंज।"),
    products: ["returns-ui", "exchanges-ui", "refund-auto", "returns-plus"], biz: ["d2c", "both"],
    proof: b("Demo figure: up to 50% of returns turned into exchanges.", "डेमो आँकड़ा: 50% तक रिटर्न एक्सचेंज में बदले।"),
    pains: { returns: 6 }, goal: "returns" },
  { id: "autopilot", emoji: "🛰️", title: b("Ops on autopilot", "ऑपरेशंस ऑटोपायलट पर"),
    promise: b("AI agents chase carriers, so your team doesn't.", "AI एजेंट कैरियर के पीछे लगते हैं, आपकी टीम नहीं।"),
    products: ["nova", "control-tower", "ndr-journey", "reporting-api"], biz: ["d2c", "b2b", "both"],
    pains: { speed: 5, integration: 2 }, goal: "ops", volume: 3, carriers: 2 },
  { id: "b2b-proof", emoji: "🧾", title: b("Proof & reconciliation", "प्रूफ़ और रिकंसिलिएशन"),
    promise: b("POD, receipt and carrier invoices checked for you.", "POD, receipt और कैरियर इनवॉइस आपके लिए जाँचे जाते हैं।"),
    products: ["grn", "pod", "recon", "control-tower"], biz: ["b2b", "both"],
    proof: b("PantryBox B2B (demo): 60+ hours saved every month on PODs.", "PantryBox B2B (डेमो): POD पर हर महीने 60+ घंटे बचे।"),
    pains: { pod: 6, recon: 6, cost: 2 }, goal: "ops" },
  { id: "b2b-dispatch", emoji: "🏭", title: b("B2B booking on autopilot", "B2B बुकिंग ऑटोपायलट पर"),
    promise: b("Rules pick the carrier and print the labels.", "नियम कैरियर चुनते हैं और लेबल निकालते हैं।"),
    products: ["b2b-dispatch", "order-creation", "reco-basic", "tracking"], biz: ["b2b", "both"],
    proof: b("Evermode (demo): 75% less dispatch time.", "Evermode (डेमो): डिस्पैच समय 75% कम।"),
    pains: { integration: 5, speed: 4, cost: 2 }, goal: "ops", volume: 2 },
];
