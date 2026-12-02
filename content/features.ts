import type { Bi } from "@/lib/i18n";
import type { Pain } from "@/lib/profile";

export type Stage = "ai" | "b2b" | "pre" | "track" | "notify" | "ndr" | "returns" | "insight" | "apps";

export type Feature = {
  id: string;
  n: number;
  stage: Stage;
  name: Bi;
  blurb: Bi; // one plain-words line
  /** pain points this solves (used to rank for a customer) */
  solves: Pain[];
  /** extra fit rules */
  cod?: boolean; // matters more when COD share is high
  shopify?: boolean; // Shopify-only product
  volume?: "high"; // matters more at high order volume
  proof?: Bi; // public proof point
};

export const STAGES: { id: Stage; name: Bi; emoji: string }[] = [
  { id: "ai", name: { en: "AI Agents", hi: "AI एजेंट" }, emoji: "🤖" },
  { id: "b2b", name: { en: "B2B shipping", hi: "B2B शिपिंग" }, emoji: "🏭" },
  { id: "pre", name: { en: "Before dispatch", hi: "डिस्पैच से पहले" }, emoji: "📦" },
  { id: "track", name: { en: "Tracking", hi: "ट्रैकिंग" }, emoji: "📍" },
  { id: "notify", name: { en: "Customer messages", hi: "ग्राहक संदेश" }, emoji: "💬" },
  { id: "ndr", name: { en: "Failed deliveries", hi: "फेल डिलीवरी" }, emoji: "🚪" },
  { id: "returns", name: { en: "Returns & refunds", hi: "रिटर्न और रिफंड" }, emoji: "↩️" },
  { id: "insight", name: { en: "Insights & tools", hi: "इनसाइट्स और टूल्स" }, emoji: "📊" },
  { id: "apps", name: { en: "Apps & add-ons", hi: "ऐप्स और ऐड-ऑन" }, emoji: "🧩" },
];

const f = (x: Feature) => x;

export const FEATURES: Feature[] = [
  // ---------- AI agents ----------
  f({ id: "veer", n: 23, stage: "ai", solves: ["ndr", "rto"], cod: true,
    name: { en: "Veer – AI Voice Agent", hi: "वीर – AI वॉइस एजेंट" },
    blurb: { en: "A voice AI that phones your customers to fix failed deliveries, confirm COD orders and recover abandoned checkouts.", hi: "वॉइस AI जो ग्राहकों को फ़ोन करके फेल डिलीवरी सुलझाता है, COD ऑर्डर कन्फ़र्म करता है और छोड़े हुए चेकआउट वापस लाता है।" },
    proof: { en: "Demo figure: up to 35% lower RTO, 60% less support work.", hi: "डेमो आँकड़ा: RTO 35% तक कम, सपोर्ट का काम 60% कम।" } }),
  f({ id: "nova", n: 43, stage: "ai", solves: ["speed", "cx", "rto"], volume: "high",
    name: { en: "Nova – AI Workflow Agents", hi: "नोवा – AI वर्कफ़्लो एजेंट" },
    blurb: { en: "No-code AI agents that follow your own process on every shipment: chase carriers, inform customers and claim money owed until each case is closed.", hi: "बिना कोड के AI एजेंट जो हर शिपमेंट पर आपकी प्रक्रिया चलाते हैं: कैरियर के पीछे लगना, ग्राहक को बताना और बकाया क्लेम करना, जब तक केस बंद न हो।" } }),
  f({ id: "sia", n: 44, stage: "ai", solves: ["cx", "wismo", "returns"], shopify: true,
    name: { en: "Sia – AI Support & Shopping Agent", hi: "सिया – AI सपोर्ट और शॉपिंग एजेंट" },
    blurb: { en: "A customer-support agent for Shopify brands. It answers, sells and remembers context across WhatsApp, chat, email and calls.", hi: "Shopify ब्रांड्स के लिए सपोर्ट एजेंट। WhatsApp, चैट, ईमेल और कॉल पर जवाब देता है, बेचता है और बातचीत याद रखता है।" } }),

  // ---------- Pre-dispatch ----------
  f({ id: "order-creation", n: 1, stage: "pre", solves: ["speed", "integration"],
    name: { en: "LabelFlow", hi: "LabelFlow" },
    blurb: { en: "One API to make shipping labels and manifests across 300+ carriers, in bulk.", hi: "एक API से 300+ कैरियर्स के लिए शिपिंग लेबल और मैनिफेस्ट, बल्क में।" } }),
  f({ id: "reco-basic", n: 2, stage: "pre", solves: ["speed", "rto", "cost"],
    name: { en: "RouteRules", hi: "RouteRules" },
    blurb: { en: "Rules pick the carrier for each order: pin code, weight, cost, with backups.", hi: "नियमों से हर ऑर्डर का कैरियर चुनता है: पिन कोड, वज़न, लागत, बैकअप के साथ।" } }),
  f({ id: "reco-adv", n: 3, stage: "pre", solves: ["rto", "speed", "cost"], volume: "high",
    name: { en: "PathPilot AI", hi: "PathPilot AI" },
    blurb: { en: "AI picks the best-performing carrier for every route using past RTO, speed and delivery success.", hi: "पिछले RTO, स्पीड और डिलीवरी सफलता देखकर हर रूट का सबसे अच्छा कैरियर चुनता है।" },
    proof: { en: "CureWell (demo) cut RTO by 29% with performance-based carrier allocation.", hi: "CureWell (डेमो) ने परफ़ॉर्मेंस-आधारित कैरियर आवंटन से RTO 29% घटाया।" } }),
  f({ id: "edd-basic", n: 4, stage: "pre", solves: ["wismo", "cx"],
    name: { en: "ArriveBy Lite", hi: "ArriveBy Lite" },
    blurb: { en: "Shows 'arrives by' dates on product and checkout pages. Shopify app can go live in 24 hours.", hi: "प्रोडक्ट और चेकआउट पेज पर 'इस तारीख तक पहुँचेगा' दिखाता है। Shopify ऐप 24 घंटे में लाइव।" } }),
  f({ id: "edd-adv", n: 5, stage: "pre", solves: ["wismo", "cx"], volume: "high",
    name: { en: "ArriveBy Plus", hi: "ArriveBy Plus" },
    blurb: { en: "Data-science delivery dates with 90%+ accuracy. Updates on delay and warns customers by itself.", hi: "90%+ सटीक डेटा-साइंस डिलीवरी डेट। देरी होने पर खुद अपडेट और ग्राहक को अलर्ट।" } }),
  f({ id: "serviceability", n: 6, stage: "pre", solves: ["rto", "cx"],
    name: { en: "ZipCheck", hi: "ZipCheck" },
    blurb: { en: "Checks if you can deliver to a pin code before the customer buys, across all carriers.", hi: "ग्राहक के खरीदने से पहले जाँचता है कि उस पिन कोड पर डिलीवरी हो सकती है या नहीं।" } }),

  // ---------- Tracking ----------
  f({ id: "tracking", n: 7, stage: "track", solves: ["wismo"],
    name: { en: "TrackHub", hi: "TrackHub" },
    blurb: { en: "Every carrier's statuses in one standard format on one dashboard, with stuck-shipment alerts.", hi: "सभी कैरियर्स के स्टेटस एक ही फ़ॉर्मेट में एक डैशबोर्ड पर, अटके शिपमेंट के अलर्ट के साथ।" },
    proof: { en: "Demo figure: up to 65% fewer 'where is my order' calls.", hi: "डेमो आँकड़ा: 'मेरा ऑर्डर कहाँ है' कॉल 65% तक कम।" } }),
  f({ id: "tracking-page", n: 8, stage: "track", solves: ["wismo", "cx"],
    name: { en: "GlowTrack Page", hi: "GlowTrack Page" },
    blurb: { en: "A tracking page in your brand's look, with product suggestions and happiness score.", hi: "आपके ब्रांड के लुक में ट्रैकिंग पेज, प्रोडक्ट सुझाव और happiness score के साथ।" },
    proof: { en: "Willow & Leaf (demo) cut status calls by about 52%.", hi: "Willow & Leaf (डेमो) ने status calls लगभग 52% घटाया।" } }),

  // ---------- Notifications ----------
  f({ id: "sms-basic", n: 9, stage: "notify", solves: ["wismo"], name: { en: "PingText Lite", hi: "PingText Lite" }, blurb: { en: "Milestone SMS through Zenroute's gateway.", hi: "Zenroute गेटवे से हर पड़ाव पर SMS।" } }),
  f({ id: "email-basic", n: 10, stage: "notify", solves: ["wismo"], name: { en: "MailDrop Lite", hi: "MailDrop Lite" }, blurb: { en: "Branded emails at each delivery milestone.", hi: "हर पड़ाव पर ब्रांडेड ईमेल।" } }),
  f({ id: "ivrs-basic", n: 11, stage: "notify", solves: ["ndr", "rto"], cod: true, name: { en: "AutoDial Lite", hi: "AutoDial Lite" }, blurb: { en: "Automated confirmation calls. Good for COD-heavy brands.", hi: "ऑटोमेटेड कन्फ़र्मेशन कॉल। COD वाले ब्रांड्स के लिए अच्छा।" } }),
  f({ id: "wa-basic", n: 12, stage: "notify", solves: ["wismo", "cx"], name: { en: "ChatPing Lite", hi: "ChatPing Lite" }, blurb: { en: "One-way delivery alerts. Open rates in India are far higher than email.", hi: "एकतरफ़ा डिलीवरी अलर्ट। भारत में ईमेल से कहीं ज़्यादा खुलते हैं।" } }),
  f({ id: "sms-adv", n: 13, stage: "notify", solves: ["wismo", "ndr"], volume: "high", name: { en: "PingText Plus", hi: "PingText Plus" }, blurb: { en: "Multi-step journeys, templates per carrier and event, fallbacks and analytics.", hi: "मल्टी-स्टेप जर्नी, कैरियर और इवेंट के हिसाब से टेम्पलेट, फ़ॉलबैक और एनालिटिक्स।" } }),
  f({ id: "email-adv", n: 14, stage: "notify", solves: ["cx"], name: { en: "MailDrop Plus", hi: "MailDrop Plus" }, blurb: { en: "A/B tests, personalisation and shipment-triggered journeys.", hi: "A/B टेस्ट, पर्सनलाइज़ेशन और शिपमेंट-आधारित जर्नी।" } }),
  f({ id: "ivrs-adv", n: 15, stage: "notify", solves: ["ndr", "rto"], cod: true, name: { en: "AutoDial Plus", hi: "AutoDial Plus" }, blurb: { en: "Two-way, multi-language voice flows that resolve failed deliveries.", hi: "दोतरफ़ा, कई भाषाओं वाले वॉइस फ़्लो जो फेल डिलीवरी सुलझाते हैं।" } }),
  f({ id: "wa-adv", n: 16, stage: "notify", solves: ["ndr", "returns", "cx"], name: { en: "ChatPing Plus", hi: "ChatPing Plus" }, blurb: { en: "Rich media and two-way chat. Customers fix failed deliveries and returns inside the chat.", hi: "रिच मीडिया और दोतरफ़ा चैट। ग्राहक चैट में ही फेल डिलीवरी और रिटर्न सुलझाते हैं।" } }),
  f({ id: "own-basic", n: 17, stage: "notify", solves: ["wismo"], name: { en: "BringYourSender Lite", hi: "BringYourSender Lite" }, blurb: { en: "Zenroute triggers; your own vendor sends.", hi: "Zenroute ट्रिगर करता है; आपका अपना वेंडर भेजता है।" } }),
  f({ id: "own-adv", n: 18, stage: "notify", solves: ["wismo", "cx"], name: { en: "BringYourSender Plus", hi: "BringYourSender Plus" }, blurb: { en: "Journeys, custom triggers and analytics on your own vendor.", hi: "आपके अपने वेंडर पर जर्नी, कस्टम ट्रिगर और एनालिटिक्स।" } }),
  f({ id: "marketing", n: 19, stage: "notify", solves: ["cx"], name: { en: "NudgeBoard", hi: "NudgeBoard" }, blurb: { en: "Banners and cross-sell on tracking pages and messages, with 50+ triggers. Raises order value and repeat buying.", hi: "ट्रैकिंग पेज और संदेशों पर बैनर और क्रॉस-सेल, 50+ ट्रिगर के साथ। ऑर्डर वैल्यू और रिपीट खरीद बढ़ाता है।" } }),

  // ---------- failed-delivery ----------
  f({ id: "ndr", n: 20, stage: "ndr", solves: ["ndr", "rto"], cod: true, name: { en: "RescueDesk", hi: "RescueDesk" },
    blurb: { en: "Spots failed deliveries live, finds the reason, reaches the customer on SMS, WhatsApp, calls and email, then asks the carrier to retry.", hi: "फेल डिलीवरी तुरंत पकड़ता है, कारण पहचानता है, SMS, WhatsApp, कॉल और ईमेल पर ग्राहक तक पहुँचता है, फिर कैरियर से दोबारा कोशिश करवाता है।" },
    proof: { en: "Herbique (demo) lifted failed-delivery recovery from 30% to 37%.", hi: "Herbique (डेमो) की फेल-डिलीवरी रिकवरी 30% से 37% हुई।" } }),
  f({ id: "ndr-journey", n: 21, stage: "ndr", solves: ["ndr", "speed"], name: { en: "RescueFlow Studio", hi: "RescueFlow Studio" }, blurb: { en: "Drag-and-drop failed-delivery flows. Live in under a day.", hi: "ड्रैग-एंड-ड्रॉप फेल-डिलीवरी फ़्लो। एक दिन से कम में लाइव।" } }),
  f({ id: "ndr-widget", n: 22, stage: "ndr", solves: ["ndr", "cx"], name: { en: "RescueDesk Widget", hi: "RescueDesk Widget" }, blurb: { en: "Support agents trigger reattempts and fix addresses without leaving the helpdesk.", hi: "सपोर्ट एजेंट हेल्पडेस्क छोड़े बिना रीअटेम्प्ट और पता ठीक करवाते हैं।" } }),

  // ---------- Returns ----------
  f({ id: "returns-ui", n: 24, stage: "returns", solves: ["returns"], name: { en: "SendBack Portal", hi: "SendBack Portal" }, blurb: { en: "A branded self-service portal with your policy rules. Auto-approval, labels and pickups.", hi: "आपकी पॉलिसी के नियमों वाला ब्रांडेड सेल्फ़-सर्विस पोर्टल। ऑटो-अप्रूवल, लेबल और पिकअप।" } }),
  f({ id: "exchanges-ui", n: 25, stage: "returns", solves: ["returns"], name: { en: "Swap Portal", hi: "Swap Portal" }, blurb: { en: "Exchange-first flow that handles price differences.", hi: "एक्सचेंज-फ़र्स्ट फ़्लो जो कीमत का अंतर संभालता है।" }, proof: { en: "Demo figure: up to 50% of returns turned into exchanges.", hi: "डेमो आँकड़ा: 50% तक रिटर्न एक्सचेंज में बदले।" } }),
  f({ id: "returns-api", n: 26, stage: "returns", solves: ["returns"], volume: "high", name: { en: "SendBack Connect", hi: "SendBack Connect" }, blurb: { en: "The returns engine as an API for your own app.", hi: "आपके अपने ऐप के लिए API के रूप में रिटर्न इंजन।" } }),
  f({ id: "exchanges-api", n: 27, stage: "returns", solves: ["returns"], volume: "high", name: { en: "Swap Connect", hi: "Swap Connect" }, blurb: { en: "Reverse pickup plus the replacement shipment, by API.", hi: "API से रिवर्स पिकअप और रिप्लेसमेंट शिपमेंट।" } }),
  f({ id: "refund-auto", n: 28, stage: "returns", solves: ["returns", "cx"], name: { en: "AutoRefund Pro", hi: "AutoRefund Pro" }, blurb: { en: "Refunds fire automatically after a quality check, to the original payment, store credit or bank.", hi: "क्वालिटी चेक के बाद रिफंड अपने-आप, ओरिजिनल पेमेंट, स्टोर क्रेडिट या बैंक में।" } }),
  f({ id: "rto-refund", n: 29, stage: "returns", solves: ["rto", "returns"], name: { en: "BounceBack Refunds", hi: "BounceBack Refunds" }, blurb: { en: "Auto-refunds prepaid orders that come back undelivered.", hi: "लौटे हुए प्रीपेड ऑर्डर का अपने-आप रिफंड।" } }),
  f({ id: "npr", n: 30, stage: "returns", solves: ["returns", "ndr"], name: { en: "PickupRescue", hi: "PickupRescue" }, blurb: { en: "Like failed-delivery, but for return pickups. Contacts the customer and reschedules.", hi: "failed-delivery जैसा, पर रिटर्न पिकअप के लिए। ग्राहक से संपर्क कर दोबारा शेड्यूल करता है।" } }),
  f({ id: "npr-journey", n: 31, stage: "returns", solves: ["returns"], name: { en: "PickupRescue Studio", hi: "PickupRescue Studio" }, blurb: { en: "Drag-and-drop flows to recover failed pickups.", hi: "फेल पिकअप वापस लाने के लिए ड्रैग-एंड-ड्रॉप फ़्लो।" } }),

  // ---------- Insights ----------
  f({ id: "control-tower", n: 32, stage: "insight", solves: ["speed", "rto", "wismo", "recon"], volume: "high", name: { en: "Pulse Deck", hi: "Pulse Deck" }, blurb: { en: "Mission-control dashboard: live carrier SLA, RTO%, failed-delivery rate and stuck-shipment alerts.", hi: "मिशन-कंट्रोल डैशबोर्ड: लाइव कैरियर SLA, RTO%, failed-delivery rate और अटके शिपमेंट के अलर्ट।" } }),
  f({ id: "hld", n: 33, stage: "insight", solves: ["wismo"], name: { en: "BikeTrack Live", hi: "BikeTrack Live" }, blurb: { en: "Rider-level tracking for quick commerce.", hi: "क्विक कॉमर्स के लिए राइडर-लेवल ट्रैकिंग।" } }),
  f({ id: "accounts", n: 34, stage: "insight", solves: ["wismo", "cx"], name: { en: "MyParcels Hub", hi: "MyParcels Hub" }, blurb: { en: "A 'my orders' hub for your customers.", hi: "आपके ग्राहकों के लिए 'मेरे ऑर्डर' हब।" } }),
  f({ id: "edit-order", n: 35, stage: "insight", solves: ["ndr", "rto"], cod: true, name: { en: "FixMyAddress", hi: "FixMyAddress" }, blurb: { en: "Customers fix their own address or phone number.", hi: "ग्राहक अपना पता या फ़ोन नंबर खुद ठीक करते हैं।" } }),
  f({ id: "benchmark", n: 36, stage: "insight", solves: ["speed"], volume: "high", name: { en: "PeerCompare", hi: "PeerCompare" }, blurb: { en: "Compare your happiness score, RTO, SLA and failed-delivery with industry averages.", hi: "अपने happiness score, RTO, SLA और failed-delivery की इंडस्ट्री औसत से तुलना करें।" } }),
  f({ id: "pod", n: 37, stage: "insight", solves: ["rto", "cx", "pod"], name: { en: "SnapProof", hi: "SnapProof" }, blurb: { en: "Photos, signatures and timestamps to settle disputes and fraud.", hi: "विवाद और फ्रॉड सुलझाने के लिए फ़ोटो, सिग्नेचर और टाइमस्टैम्प।" } }),
  f({ id: "cancel-api", n: 38, stage: "insight", solves: ["speed", "rto"], name: { en: "OneTap Cancel", hi: "OneTap Cancel" }, blurb: { en: "Cancel an order on any carrier in one call.", hi: "एक कॉल में किसी भी कैरियर पर ऑर्डर कैंसल।" } }),
  f({ id: "nps", n: 39, stage: "insight", solves: ["cx"], name: { en: "HappyScore", hi: "HappyScore" }, blurb: { en: "Collect happiness score after purchase, split by carrier, milestone and region.", hi: "खरीद के बाद happiness score लें, कैरियर, पड़ाव और क्षेत्र के हिसाब से बाँटकर।" } }),
  f({ id: "reporting-api", n: 40, stage: "insight", solves: ["speed"], volume: "high", name: { en: "DataPipe", hi: "DataPipe" }, blurb: { en: "Send logistics data to your BI tool.", hi: "लॉजिस्टिक्स डेटा अपने BI टूल में भेजें।" } }),

  // ---------- B2B  ----------
  f({ id: "b2b-dispatch", n: 45, stage: "b2b", solves: ["speed", "integration"], volume: "high",
    name: { en: "BulkBook", hi: "BulkBook" },
    blurb: { en: "Books B2B shipments by your rules, with box labels and one master label.", hi: "आपके नियमों से B2B शिपमेंट बुक करता है, बॉक्स लेबल और एक मास्टर label के साथ।" },
    proof: { en: "Evermode (demo) cut dispatch time by 75%.", hi: "Evermode (डेमो) ने डिस्पैच समय 75% घटाया।" } }),
  f({ id: "recon", n: 46, stage: "b2b", solves: ["recon", "cost"],
    name: { en: "BillMatch", hi: "BillMatch" },
    blurb: { en: "Matches carrier invoices with deliveries, so you stop checking by hand.", hi: "कैरियर इनवॉइस को डिलीवरी से मिलाता है, हाथ से जाँचना बंद।" },
    proof: { en: "Northcloth (demo) saved 40+ hours a month.", hi: "Northcloth (डेमो) ने महीने में 40+ घंटे बचाए।" } }),
  f({ id: "grn", n: 47, stage: "b2b", solves: ["pod", "recon"],
    name: { en: "ReceiptCheck", hi: "ReceiptCheck" },
    blurb: { en: "Gets proof and goods-received notes from carriers and checks them for you.", hi: "कैरियर से प्रूफ़ और गुड्स-रिसीव्ड नोट लेकर आपके लिए जाँचता है।" },
    proof: { en: "Opalite (demo) raised first-try receipt success from ~70% to 85%.", hi: "Opalite (डेमो) की पहली कोशिश में receipt सफलता ~70% से 85% हुई।" } }),

  // ---------- Apps ----------
  f({ id: "returns-plus", n: 41, stage: "apps", solves: ["returns"], shopify: true, name: { en: "SwapKit for Shopify", hi: "SwapKit for Shopify" }, blurb: { en: "Native Shopify returns and exchanges. Set up in under 30 minutes.", hi: "Shopify के अंदर रिटर्न और एक्सचेंज। 30 मिनट से कम में सेटअप।" } }),
  f({ id: "url-short", n: 42, stage: "apps", solves: ["cx"], name: { en: "TinyLink", hi: "TinyLink" }, blurb: { en: "Short, trackable links for SMS and WhatsApp.", hi: "SMS और WhatsApp के लिए छोटे, ट्रैक होने वाले लिंक।" } }),
];
