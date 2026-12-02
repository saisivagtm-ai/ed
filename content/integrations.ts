import type { Bi } from "@/lib/i18n";

const b = (en: string, hi: string): Bi => ({ en, hi });

// DEMO DATA. "confirmed" = listed integration; "partial" = via APIs or plugins; "ask" = to be checked.
export type Status = "confirmed" | "partial" | "ask";
export type Fit = {
  status: Status;
  summary: Bi;
  need: Bi[]; // what Zenroute needs from the customer
  watch?: Bi; // the thing that most often goes wrong
};

export const STORE_FIT: Record<string, Fit> = {
  shopify: {
    status: "confirmed",
    summary: b("Connect your Shopify store to the Zenroute dashboard. Delivery-date and returns apps install natively.", "अपना Shopify स्टोर Zenroute डैशबोर्ड से जोड़ें। डिलीवरी-डेट और रिटर्न ऐप सीधे इंस्टॉल होते हैं।"),
    need: [
      b("Admin access to connect your store", "स्टोर जोड़ने के लिए एडमिन एक्सेस"),
      b("For abandoned-checkout calls: phone number captured at checkout", "छोड़े हुए चेकआउट कॉल के लिए: चेकआउट पर फ़ोन नंबर लिया जाए"),
    ],
    watch: b("Without a connected store, no checkout data reaches Zenroute and abandoned-checkout flows will not run.", "स्टोर जुड़ा न हो तो Zenroute तक चेकआउट डेटा नहीं पहुँचता और छोड़े हुए चेकआउट वाले फ़्लो नहीं चलेंगे।"),
  },
  woocommerce: {
    status: "partial",
    summary: b("Order creation plugs into WooCommerce. Tracking and notifications work through Zenroute's APIs.", "ऑर्डर क्रिएशन WooCommerce से जुड़ता है। ट्रैकिंग और नोटिफ़िकेशन Zenroute की API से चलते हैं।"),
    need: [b("Store admin access or a developer for the API setup", "स्टोर एडमिन एक्सेस या API सेटअप के लिए डेवलपर")],
  },
  magento: {
    status: "partial",
    summary: b("Order creation plugs into Magento. Tracking and notifications work through Zenroute's APIs.", "ऑर्डर क्रिएशन Magento से जुड़ता है। ट्रैकिंग और नोटिफ़िकेशन Zenroute की API से चलते हैं।"),
    need: [b("Store admin access or a developer for the API setup", "स्टोर एडमिन एक्सेस या API सेटअप के लिए डेवलपर")],
  },
  custom: {
    status: "partial",
    summary: b("One unified API covers order creation, tracking and returns, so any website or app can connect.", "एक यूनिफ़ाइड API से ऑर्डर क्रिएशन, ट्रैकिंग और रिटर्न होते हैं, इसलिए कोई भी वेबसाइट या ऐप जुड़ सकता है।"),
    need: [b("A developer on your side to call the API", "API कॉल करने के लिए आपकी तरफ़ एक डेवलपर")],
  },
  erp: {
    status: "partial",
    summary: b("B2B orders flow from your ERP through Zenroute's dispatch API or a connector.", "B2B ऑर्डर आपके ERP से Zenroute की डिस्पैच API या कनेक्टर से आते हैं।"),
    need: [b("An ERP contact who can share invoice and box details", "इनवॉइस और बॉक्स विवरण देने वाला ERP संपर्क")],
    watch: b("Invoice details are needed before a shipment can be booked.", "शिपमेंट बुक करने से पहले इनवॉइस विवरण चाहिए।"),
  },
  marketplace: {
    status: "ask",
    summary: b("Marketplace-only brands need a short call to see which products apply, since the marketplace controls the customer contact.", "सिर्फ़ मार्केटप्लेस वाले ब्रांड्स को छोटी कॉल चाहिए, क्योंकि ग्राहक से संपर्क मार्केटप्लेस के हाथ में है।"),
    need: [b("Which marketplaces you sell on", "आप किन मार्केटप्लेस पर बेचते हैं")],
  },
};

export const SYSTEM_FIT: Record<string, Fit> = {
  none: {
    status: "partial",
    summary: b("No OMS or WMS is fine. Start with order creation and tracking, and add systems later.", "OMS या WMS न हो तो भी ठीक है। ऑर्डर क्रिएशन और ट्रैकिंग से शुरू करें, सिस्टम बाद में जोड़ें।"),
    need: [b("Your carriers' account details, if you already have contracts", "आपके कैरियर्स के अकाउंट विवरण, अगर पहले से कॉन्ट्रैक्ट हैं")],
  },
  orderhub: {
    status: "confirmed",
    summary: b("Demo setup: Zenroute reads your orders and stock from this system on a schedule and shows them next to shipment tracking.", "डेमो सेटअप: Zenroute इस सिस्टम से आपके ऑर्डर और स्टॉक तय समय पर पढ़कर शिपमेंट ट्रैकिंग के साथ दिखाता है।"),
    need: [
      b("Your account name in the system", "सिस्टम में आपका अकाउंट नाम"),
      b("A dedicated API user with access to every warehouse", "हर वेयरहाउस के एक्सेस वाला अलग API यूज़र"),
      b("Read access to orders, inventory and products", "ऑर्डर, इन्वेंटरी और प्रोडक्ट का रीड एक्सेस"),
    ],
    watch: b("Missing warehouse access is the top cause of wrong data.", "वेयरहाउस एक्सेस न होना गलत डेटा की सबसे बड़ी वजह है।"),
  },
  stocksync: {
    status: "confirmed",
    summary: b("Demo setup: at pack time your B2B order goes to Zenroute, which picks the carrier by your rules and sends back the label.", "डेमो सेटअप: पैक के समय आपका B2B ऑर्डर Zenroute को जाता है, जो आपके नियमों से कैरियर चुनकर लेबल लौटाता है।"),
    need: [
      b("A Zenroute account and your carrier contracts", "Zenroute अकाउंट और आपके कैरियर कॉन्ट्रैक्ट"),
      b("Pickup locations that match exactly", "पिकअप लोकेशन जो बिल्कुल मेल खाएँ"),
      b("A tax ID on every B2B customer", "हर B2B ग्राहक का टैक्स ID"),
    ],
    watch: b("A B2B customer without a tax ID skips the carrier rules. Start with one warehouse, test, then expand.", "बिना टैक्स ID वाला B2B ग्राहक कैरियर नियमों से बाहर रह जाता है। एक वेयरहाउस से शुरू करें, टेस्ट करें, फिर बढ़ाएँ।"),
  },
  wareflow: {
    status: "confirmed",
    summary: b("Demo setup: listed integration. Exact steps are confirmed with you during onboarding.", "डेमो सेटअप: सूचीबद्ध इंटीग्रेशन। सटीक स्टेप ऑनबोर्डिंग में आपके साथ तय होते हैं।"),
    need: [
      b("Admin access to your account", "आपके अकाउंट का एडमिन एक्सेस"),
    ],
  },
  ecomdesk: {
    status: "confirmed",
    summary: b("Demo setup: listed tracking integration. Other modules are confirmed during onboarding.", "डेमो सेटअप: सूचीबद्ध ट्रैकिंग इंटीग्रेशन। बाकी मॉड्यूल ऑनबोर्डिंग में तय होते हैं।"),
    need: [
      b("Admin access to your account", "आपके अकाउंट का एडमिन एक्सेस"),
    ],
  },
  sap: {
    status: "partial",
    summary: b("Order creation plugs into SAP. Other connections are scoped with your IT team.", "ऑर्डर क्रिएशन SAP से जुड़ता है। बाकी कनेक्शन आपकी IT टीम के साथ तय होते हैं।"),
    need: [b("A SAP contact from your IT team", "आपकी IT टीम से एक SAP संपर्क")],
  },
  inhouse: {
    status: "partial",
    summary: b("In-house systems connect through Zenroute's APIs. Your developer calls them, we provide the documentation.", "इन-हाउस सिस्टम Zenroute की API से जुड़ते हैं। आपका डेवलपर उन्हें कॉल करता है, डॉक्यूमेंटेशन हम देते हैं।"),
    need: [b("A developer on your side", "आपकी तरफ़ एक डेवलपर")],
  },
  dynamics: { status: "ask", summary: b("Connects through APIs. We confirm the exact setup with your IT team first.", "API से जुड़ता है। सटीक सेटअप पहले आपकी IT टीम के साथ तय होता है।"), need: [b("A technical contact on your side", "आपकी तरफ़ एक तकनीकी संपर्क")] },
  erpnext: { status: "ask", summary: b("Connects through APIs. We confirm the exact setup with you first.", "API से जुड़ता है। सटीक सेटअप पहले आपके साथ तय होता है।"), need: [b("A technical contact on your side", "आपकी तरफ़ एक तकनीकी संपर्क")] },
  tally: { status: "ask", summary: b("Invoices can feed orders via file or API. We check your flow with you first.", "इनवॉइस फ़ाइल या API से ऑर्डर बना सकते हैं। पहले आपके फ़्लो की जाँच होती है।"), need: [b("A sample invoice export", "एक सैंपल इनवॉइस एक्सपोर्ट")] },
  odoo: { status: "ask", summary: b("Connects through APIs. We confirm the exact setup with you first.", "API से जुड़ता है। सटीक सेटअप पहले आपके साथ तय होता है।"), need: [b("A technical contact on your side", "आपकी तरफ़ एक तकनीकी संपर्क")] },
  other: {
    status: "ask",
    summary: b("We have not confirmed this one here. Tell your Zenroute contact the system name and they will check.", "यह सिस्टम हमने यहाँ कन्फ़र्म नहीं किया है। अपने Zenroute संपर्क को सिस्टम का नाम बताएँ, वे जाँच लेंगे।"),
    need: [b("The name of the system", "सिस्टम का नाम")],
  },
};

export const VEER_READY: { item: Bi }[] = [
  { item: b("A business-verified phone number for the calls. A virtual number or a SIP-capable PBX can be reused.", "कॉल के लिए बिज़नेस-वेरिफ़ाइड फ़ोन नंबर। वर्चुअल नंबर या SIP-सक्षम PBX दोबारा इस्तेमाल हो सकता है।") },
  { item: b("Two documents for number compliance: company registration and tax certificate.", "नंबर कम्प्लायंस के लिए दो दस्तावेज़: कंपनी रजिस्ट्रेशन और टैक्स सर्टिफ़िकेट।") },
  { item: b("An active failed-delivery journey in Zenroute, since Veer joins it as one more channel next to SMS, email, WhatsApp and auto-call.", "Zenroute में चालू फेल-डिलीवरी जर्नी, क्योंकि वीर SMS, ईमेल, WhatsApp और auto-call के साथ एक और चैनल बनकर जुड़ता है।") },
  { item: b("Calls go out between 9 am and 9 pm by default. Tell us if you want a different window.", "कॉल डिफ़ॉल्ट रूप से सुबह 9 से रात 9 बजे के बीच जाती हैं। अलग समय चाहिए तो बताएँ।") },
  { item: b("After go-live we watch the first 1–2 days to check calls trigger and carriers receive the feedback.", "गो-लाइव के बाद हम पहले 1–2 दिन देखते हैं कि कॉल ठीक से लग रही हैं और कैरियर्स को फ़ीडबैक मिल रहा है।") },
];

export const FACTS = {
  carriers: "300+ carriers",
  scale: "Demo figures only: sample data, fictional brands",
  demo: "#",
};
