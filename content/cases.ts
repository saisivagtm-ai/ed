import type { Bi } from "@/lib/i18n";
import type { Pain } from "@/lib/profile";

// DEMO DATA: every brand and number below is invented for this portfolio demo.
export type Case = {
  slug: string;
  brand: string;
  industries: string[];
  b2b?: boolean;
  pains: Pain[];
  stat: string; // the big number
  headline: Bi;
  products: string[]; // feature ids
};

const c = (x: Case) => x;

export const CASES: Case[] = [
  c({ slug: "threadly", brand: "Threadly", industries: ["fashion"], pains: ["rto","wismo"], stat: "−41% RTO",
    headline: { en: "Cut return-to-origin by 41% with smarter carrier picks and clearer order updates.", hi: "बेहतर कैरियर चुनाव और साफ़ ऑर्डर अपडेट से RTO 41% घटाया।" }, products: ["reco-adv","tracking-page"] }),
  c({ slug: "curewell", brand: "CureWell", industries: ["health"], pains: ["rto","speed"], stat: "−29% RTO",
    headline: { en: "An online pharmacy shipping 90,000 orders a month cut RTO by 29% with performance-based carrier allocation.", hi: "महीने में 90,000 ऑर्डर वाली ऑनलाइन फ़ार्मेसी ने परफ़ॉर्मेंस-आधारित कैरियर आवंटन से RTO 29% घटाया।" }, products: ["reco-adv"] }),
  c({ slug: "glowmint", brand: "Glowmint", industries: ["beauty"], pains: ["rto"], stat: "−4% RTO",
    headline: { en: "A fast-growing beauty brand lowered RTO by 4% with AI carrier picks across 15,000 pin codes.", hi: "तेज़ी से बढ़ती ब्यूटी ब्रांड ने 15,000 पिन कोड पर AI कैरियर चुनाव से RTO 4% घटाया।" }, products: ["reco-adv"] }),
  c({ slug: "vitalo", brand: "Vitalo", industries: ["health"], pains: ["speed","cx"], stat: "12% faster",
    headline: { en: "Delivery time improved by 12% (about 9 hours) with AI carrier allocation.", hi: "AI कैरियर आवंटन से डिलीवरी समय 12% (लगभग 9 घंटे) बेहतर हुआ।" }, products: ["reco-adv"] }),
  c({ slug: "lumera", brand: "Lumera", industries: ["beauty","health"], pains: ["ndr","rto"], stat: "75% same day",
    headline: { en: "Veer AI now handles every failed delivery and solves 75% of them the same day.", hi: "वीर AI अब हर फेल डिलीवरी संभालता है और 75% उसी दिन सुलझा देता है।" }, products: ["veer","ndr"] }),
  c({ slug: "pantrybox", brand: "PantryBox", industries: ["food","health"], pains: ["wismo","cx","rto"], stat: "93% arrival-date accuracy",
    headline: { en: "Lower RTO, 35% fewer complaints and 93% delivery-date accuracy.", hi: "कम RTO, 35% कम शिकायतें और 93% डिलीवरी-डेट सटीकता।" }, products: ["edd-adv","tracking-page"] }),
  c({ slug: "willowleaf", brand: "Willow & Leaf", industries: ["health","other"], pains: ["wismo"], stat: "−52% status calls",
    headline: { en: "Order-status calls fell by 52%.", hi: "ऑर्डर-स्टेटस वाली कॉल 52% घटीं।" }, products: ["tracking-page","tracking"] }),
  c({ slug: "herbique", brand: "Herbique", industries: ["beauty","health"], pains: ["rto","ndr"], stat: "−6% RTO",
    headline: { en: "Reduced RTO by 6% with automated failed-delivery follow-ups.", hi: "ऑटोमेटेड फेल-डिलीवरी फ़ॉलो-अप से RTO 6% घटाया।" }, products: ["ndr"] }),
  c({ slug: "kidoodle", brand: "Kidoodle", industries: ["fashion"], pains: ["wismo","cx"], stat: "+4% conversion",
    headline: { en: "Product-page conversion rose 4% after showing estimated delivery dates.", hi: "डिलीवरी डेट दिखाने के बाद प्रोडक्ट-पेज कन्वर्ज़न 4% बढ़ा।" }, products: ["edd-basic","edd-adv"] }),
  c({ slug: "urbannest", brand: "UrbanNest", industries: ["fashion"], pains: ["wismo","cx"], stat: "Live in 24 hrs",
    headline: { en: "Went live with the Shopify delivery-date app within 24 hours.", hi: "Shopify डिलीवरी-डेट ऐप 24 घंटे के अंदर लाइव किया।" }, products: ["edd-basic"] }),
  c({ slug: "tinytrend", brand: "TinyTrend", industries: ["fashion"], pains: ["returns","cx"], stat: "92 happiness score",
    headline: { en: "Reached a 92 happiness score score with automated returns and AI delivery predictions.", hi: "ऑटोमेटेड रिटर्न और AI डिलीवरी अनुमान से 92 happiness score स्कोर पाया।" }, products: ["returns-ui","edd-adv"] }),
  c({ slug: "streetloom", brand: "StreetLoom", industries: ["fashion"], pains: ["speed","cx"], stat: "Team of 5",
    headline: { en: "Runs a large online fashion operation with a team of five.", hi: "पाँच लोगों की टीम से बड़ा ऑनलाइन फ़ैशन ऑपरेशन चलाता है।" }, products: ["control-tower","tracking-page"] }),
  c({ slug: "gemora", brand: "Gemora", industries: ["jewellery"], pains: ["speed","cx"], stat: "18× volume",
    headline: { en: "Monthly shipment volume grew 18× on Zenroute.", hi: "Zenroute पर मासिक शिपमेंट वॉल्यूम 18 गुना बढ़ा।" }, products: ["tracking","reco-adv"] }),
  c({ slug: "auric", brand: "Auric", industries: ["jewellery"], b2b: true, pains: ["speed"], stat: "−70% ops time",
    headline: { en: "Cut daily logistics time by 70% by centralising B2B, B2C and quick-commerce shipments.", hi: "B2B, B2C और क्विक-कॉमर्स शिपमेंट एक जगह लाकर रोज़ का लॉजिस्टिक्स समय 70% घटाया।" }, products: ["order-creation","control-tower"] }),
  c({ slug: "opalite", brand: "Opalite", industries: ["jewellery"], b2b: true, pains: ["speed"], stat: "3+ hrs saved daily",
    headline: { en: "One integration for labels and tracking saves 3+ hours every day.", hi: "लेबल और ट्रैकिंग के लिए एक इंटीग्रेशन से रोज़ 3+ घंटे बचे।" }, products: ["order-creation","tracking"] }),
  c({ slug: "northcloth", brand: "Northcloth", industries: ["fashion"], b2b: true, pains: ["speed"], stat: "130% YoY growth",
    headline: { en: "Scaled 130% year on year; a 3-member ops team runs the whole business.", hi: "साल-दर-साल 130% बढ़त; 3 लोगों की ऑप्स टीम पूरा बिज़नेस संभालती है।" }, products: ["control-tower","pod"] }),
  c({ slug: "evermode", brand: "Evermode", industries: ["fashion"], b2b: true, pains: ["speed"], stat: "−75% dispatch time",
    headline: { en: "Cut B2B dispatch processing time by 75% with automation.", hi: "ऑटोमेशन से B2B डिस्पैच प्रोसेसिंग समय 75% घटाया।" }, products: ["order-creation","control-tower"] }),
  c({ slug: "fitfuel", brand: "FitFuel", industries: ["health","food"], b2b: true, pains: ["speed"], stat: "12,000+ B2B/mo",
    headline: { en: "12,000+ monthly B2B shipments moved from manual work to autopilot.", hi: "12,000+ मासिक B2B शिपमेंट मैनुअल काम से ऑटोपायलट पर आए।" }, products: ["order-creation","tracking"] }),
  c({ slug: "pantrybox-b2b", brand: "PantryBox (B2B)", industries: ["food","health"], b2b: true, pains: ["speed"], stat: "60+ hrs/mo saved",
    headline: { en: "Digitised proof of delivery and saved 60+ hours every month.", hi: "प्रूफ़ ऑफ़ डिलीवरी डिजिटल किया और हर महीने 60+ घंटे बचाए।" }, products: ["pod"] }),
  c({ slug: "spicecart", brand: "SpiceCart", industries: ["food"], b2b: true, pains: ["speed"], stat: "98% POD accuracy",
    headline: { en: "50% more shipments with the same team and 98% proof-of-delivery accuracy.", hi: "उसी टीम से 50% ज़्यादा शिपमेंट और 98% प्रूफ़-ऑफ़-डिलीवरी सटीकता।" }, products: ["pod","order-creation"] }),
  c({ slug: "voltix", brand: "Voltix", industries: ["electronics"], b2b: true, pains: ["speed"], stat: "8,000+ orders/mo",
    headline: { en: "Moved from fragmented manual workflows to one logistics layer across 8,000+ monthly orders.", hi: "बिखरे मैनुअल वर्कफ़्लो से 8,000+ मासिक ऑर्डर के लिए एक लॉजिस्टिक्स लेयर पर आए।" }, products: ["control-tower","tracking"] }),
];

export function matchCases(p: { industry: string; pains: Pain[]; generic: boolean; biz?: string }, limit = 3): Case[] {
  const score = (k: Case) => {
    let s = 0;
    if (k.industries.includes(p.industry)) s += 3;
    const wantsB2b = p.biz === "b2b" || p.industry === "b2b";
    if (wantsB2b && k.b2b) s += 4;
    else if (p.biz === "d2c" && k.b2b) s -= 2;
    p.pains.forEach((x, i) => { if (k.pains.includes(x)) s += i === 0 ? 3 : 2; });
    return s;
  };
  return [...CASES].sort((a, b) => score(b) - score(a)).slice(0, limit);
}
