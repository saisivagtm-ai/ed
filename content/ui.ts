import type { Bi } from "@/lib/i18n";
import type { Biz, Goal, Handling, Pain } from "@/lib/profile";

const b = (en: string, hi: string): Bi => ({ en, hi });

export const UI = {
  brand: b("ZenEd", "ZenEd"),
  tagline: b("by Zenroute", "Zenroute की ओर से"),
  fillDetails: b("Tell us about you", "अपने बारे में बताएँ"),
  editDetails: b("Edit answers", "जवाब बदलें"),

  heroKicker: b("2-minute clarity", "2 मिनट में साफ़ समझें"),
  heroTitle: b("Not a courier. Not an aggregator.", "न कूरियर। न एग्रीगेटर।"),
  heroSub: b("Zenroute is the software layer over your carriers.", "Zenroute आपके कैरियर्स के ऊपर का सॉफ़्टवेयर है।"),
  ctaStart: b("Build my plan (30 sec)", "मेरा प्लान बनाएँ (30 सेकंड)"),
  ctaBusy: b("I'm busy, just show me", "टाइम नहीं, सीधे दिखाइए"),
  compareTitle: b("Tap to compare", "टैप करके फ़र्क देखें"),
  tabs: { courier: b("Courier", "कूरियर"), aggregator: b("Aggregator", "एग्रीगेटर"), zenroute: b("Zenroute", "Zenroute") },
  compare: {
    courier: { what: b("Carries your parcel.", "आपका पार्सल ले जाता है।"), you: b("A rider and a tracking number.", "राइडर और ट्रैकिंग नंबर।"), not: b("Won't pick the best carrier or fix failed deliveries.", "सबसे अच्छा कैरियर नहीं चुनता, फेल डिलीवरी नहीं सुलझाता।") },
    aggregator: { what: b("Resells shipping from many couriers.", "कई कूरियर की शिपिंग बेचता है।"), you: b("One rate card.", "एक रेट कार्ड।"), not: b("Your parcels move on its chosen couriers.", "पार्सल उसी के चुने कूरियर से जाते हैं।") },
    zenroute: { what: b("Software over 300+ carriers.", "300+ कैरियर्स के ऊपर सॉफ़्टवेयर।"), you: b("Smart routing, tracking, failed-delivery fixes, returns.", "स्मार्ट रूटिंग, ट्रैकिंग, फेल-डिलीवरी समाधान, रिटर्न।"), not: b("Never carries a parcel or sells shipping.", "कभी पार्सल नहीं ले जाता, शिपिंग नहीं बेचता।") },
  },
  whatLabel: b("What it is", "यह क्या है"),
  youLabel: b("You get", "आपको मिलता है"),
  notLabel: b("It doesn't", "यह नहीं करता"),
  flowBrand: b("Your brand", "आपका ब्रांड"),
  flowLayer: b("Zenroute", "Zenroute"),
  flowCarriers: b("Your carriers", "आपके कैरियर्स"),

  // wizard
  wizBack: b("Back", "पीछे"),
  wizSkip: b("Skip", "छोड़ें"),
  wizNext: b("Next", "आगे"),
  wizFinish: b("Show my plan", "मेरा प्लान दिखाएँ"),
  wizEarly: b("Enough, show my plan", "बस, प्लान दिखाएँ"),
  wizCaution: b("Honest answers = sharper plan. Rough guesses are fine.", "सही जवाब = सटीक प्लान। मोटा अंदाज़ा भी चलेगा।"),
  wizOf: (i: number, n: number) => b(`${i} of ${n}`, `${n} में से ${i}`),

  // busy flow
  busyTitle: b("Busy? We get it. 🏃", "जल्दी में हैं? समझ गए। 🏃"),
  busyBody: b("Our failed-delivery bot calls up to 3 times before giving up. We'll ask once: 30 seconds?", "हमारा फेल-डिलीवरी बॉट हार मानने से पहले 3 बार कॉल करता है। हम एक बार पूछते हैं: 30 सेकंड?"),
  busyFill: b("Fine, 30 seconds", "ठीक है, 30 सेकंड"),
  busySkip: b("No time, skip it", "टाइम नहीं, छोड़िए"),
  warnTitle: b("One honest warning ⚠️", "एक ईमानदार चेतावनी ⚠️"),
  warnBody: b("Without answers you get the one-size-fits-all view. Like a courier saying 'Delivered' with no photo proof: true, not useful.", "जवाब के बिना सबके लिए एक जैसा व्यू मिलेगा। जैसे कूरियर बिना फ़ोटो प्रूफ़ 'Delivered' लिख दे: सही, पर काम का नहीं।"),
  warnShow: b("I accept the risk, show me", "जोखिम मंज़ूर, दिखाइए"),
  warnFill: b("Okay okay, I'll answer", "अच्छा ठीक है, जवाब देता हूँ"),
  genericBanner: b("Generic view: popular picks, not yours.", "जनरल व्यू: लोकप्रिय चीज़ें, आपकी नहीं।"),
  genericBannerCta: b("Make it mine (30 sec)", "मेरा बनाएँ (30 सेकंड)"),
} as const;

export const BIZ: { id: Biz; emoji: string; name: Bi; sub: Bi }[] = [
  { id: "d2c", emoji: "🛍️", name: b("D2C / online store", "D2C / ऑनलाइन स्टोर"), sub: b("I ship to customers", "मैं ग्राहकों को भेजता हूँ") },
  { id: "b2b", emoji: "🏭", name: b("B2B / wholesale", "B2B / थोक"), sub: b("I ship to dealers, stores", "मैं डीलर, स्टोर को भेजता हूँ") },
  { id: "both", emoji: "🔀", name: b("Both", "दोनों"), sub: b("D2C and B2B", "D2C और B2B") },
];

export const INDUSTRIES: { id: string; emoji: string; name: Bi }[] = [
  { id: "fashion", emoji: "👗", name: b("Fashion", "फ़ैशन") },
  { id: "beauty", emoji: "💄", name: b("Beauty & care", "ब्यूटी और केयर") },
  { id: "health", emoji: "💊", name: b("Health & wellness", "हेल्थ और वेलनेस") },
  { id: "food", emoji: "🍯", name: b("Food & grocery", "फ़ूड और ग्रॉसरी") },
  { id: "jewellery", emoji: "💍", name: b("Jewellery", "ज्वेलरी") },
  { id: "electronics", emoji: "📱", name: b("Electronics", "इलेक्ट्रॉनिक्स") },
  { id: "home", emoji: "🛋️", name: b("Home & decor", "घर और डेकोर") },
  { id: "other", emoji: "📦", name: b("Something else", "कुछ और") },
];

export const ORDER_BANDS: { v: number; label: Bi }[] = [
  { v: 1000, label: b("Under 2,000", "2,000 से कम") },
  { v: 5000, label: b("2,000 – 10,000", "2,000 – 10,000") },
  { v: 20000, label: b("10,000 – 50,000", "10,000 – 50,000") },
  { v: 100000, label: b("50,000 – 2 lakh", "50,000 – 2 लाख") },
  { v: 300000, label: b("2 lakh +", "2 लाख +") },
];

export const COD_PRESETS: { v: number; emoji: string; label: Bi }[] = [
  { v: 10, emoji: "💳", label: b("Mostly prepaid", "ज़्यादातर प्रीपेड") },
  { v: 40, emoji: "⚖️", label: b("Mixed", "मिला-जुला") },
  { v: 75, emoji: "💵", label: b("Mostly COD", "ज़्यादातर COD") },
];

export const STOREFRONTS: { id: string; emoji: string; name: Bi }[] = [
  { id: "shopify", emoji: "🟢", name: b("Shopify", "Shopify") },
  { id: "woocommerce", emoji: "🔌", name: b("WooCommerce", "WooCommerce") },
  { id: "magento", emoji: "🧱", name: b("Magento", "Magento") },
  { id: "custom", emoji: "🧑‍💻", name: b("Own site / app", "अपनी साइट / ऐप") },
  { id: "marketplace", emoji: "🏬", name: b("Marketplaces", "मार्केटप्लेस") },
  { id: "erp", emoji: "🗂️", name: b("B2B via ERP", "ERP से B2B") },
];

export const SYSTEMS: { id: string; name: Bi }[] = [
  { id: "none", name: b("None / Excel", "कोई नहीं / Excel") },
  { id: "orderhub", name: b("OrderHub", "OrderHub") },
  { id: "ecomdesk", name: b("EcomDesk", "EcomDesk") },
  { id: "stocksync", name: b("StockSync", "StockSync") },
  { id: "wareflow", name: b("WareFlow", "WareFlow") },
  { id: "sap", name: b("SAP", "SAP") },
  { id: "zoho", name: b("Zoho", "Zoho") },
  { id: "dynamics", name: b("Dynamics 365", "Dynamics 365") },
  { id: "erpnext", name: b("ERPNext", "ERPNext") },
  { id: "tally", name: b("Tally", "Tally") },
  { id: "odoo", name: b("Odoo", "Odoo") },
  { id: "inhouse", name: b("In-house", "इन-हाउस") },
  { id: "other", name: b("Other", "अन्य") },
];

export const PAINS: { id: Pain; emoji: string; name: Bi; b2b?: boolean; d2c?: boolean }[] = [
  { id: "rto", emoji: "📉", name: b("Too many RTOs", "बहुत RTO"), d2c: true },
  { id: "ndr", emoji: "🚪", name: b("Failed deliveries", "फेल डिलीवरी"), d2c: true },
  { id: "wismo", emoji: "📞", name: b("'Where is my order?'", "'ऑर्डर कहाँ है?'") },
  { id: "returns", emoji: "↩️", name: b("Returns & refunds", "रिटर्न और रिफंड"), d2c: true },
  { id: "cost", emoji: "💸", name: b("Shipping cost", "शिपिंग खर्च") },
  { id: "speed", emoji: "🐢", name: b("Slow manual work", "धीमा मैनुअल काम") },
  { id: "integration", emoji: "🔗", name: b("Connecting my systems", "सिस्टम जोड़ना") },
  { id: "pod", emoji: "🧾", name: b("Proof of delivery", "प्रूफ़ ऑफ़ डिलीवरी"), b2b: true },
  { id: "recon", emoji: "🧮", name: b("Invoice reconciliation", "इनवॉइस रिकंसिलिएशन"), b2b: true },
  { id: "cx", emoji: "💙", name: b("Customer experience", "ग्राहक अनुभव") },
];

export const GOALS: { id: Goal; emoji: string; name: Bi }[] = [
  { id: "rto", emoji: "📉", name: b("Cut RTO", "RTO घटाना") },
  { id: "support", emoji: "🎧", name: b("Fewer support calls", "कम सपोर्ट कॉल") },
  { id: "returns", emoji: "↩️", name: b("Smoother returns", "आसान रिटर्न") },
  { id: "ops", emoji: "⏱️", name: b("Save team hours", "टीम के घंटे बचाना") },
  { id: "growth", emoji: "📈", name: b("More repeat orders", "ज़्यादा रिपीट ऑर्डर") },
];

export const HANDLING: { id: Handling; emoji: string; name: Bi }[] = [
  { id: "calls", emoji: "☎️", name: b("My team phones customers", "मेरी टीम ग्राहकों को फ़ोन करती है") },
  { id: "whatsapp", emoji: "💬", name: b("My team uses WhatsApp", "मेरी टीम WhatsApp पर बात करती है") },
  { id: "carrier", emoji: "🤷", name: b("The carrier handles it", "कैरियर संभालता है") },
  { id: "none", emoji: "🙈", name: b("Not handled", "कोई नहीं संभालता") },
];
