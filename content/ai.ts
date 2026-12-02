import type { Bi } from "@/lib/i18n";

const b = (en: string, hi: string): Bi => ({ en, hi });

export type Agent = {
  id: "veer" | "nova" | "sia";
  emoji: string;
  name: string;
  role: Bi;
  pitch: Bi;
  forWho: Bi;
  steps: { title: Bi; text: Bi }[]; // click-through "see it work"
  proof: Bi;
  url: string;
};

export const AGENTS: Agent[] = [
  {
    id: "veer", emoji: "📞", name: "Veer",
    role: b("AI voice agent", "AI वॉइस एजेंट"),
    pitch: b("Phones your customers in their language to rescue failed deliveries, confirm COD orders and win back abandoned checkouts.", "ग्राहकों को उनकी भाषा में फ़ोन करके फेल डिलीवरी बचाता है, COD ऑर्डर कन्फ़र्म करता है और छोड़े हुए चेकआउट वापस लाता है।"),
    forWho: b("Best for brands with many COD orders or lots of failed deliveries.", "COD ऑर्डर या फेल डिलीवरी ज़्यादा वाले ब्रांड्स के लिए सबसे अच्छा।"),
    steps: [
      { title: b("Delivery fails", "डिलीवरी फेल"), text: b("The carrier reports 'customer not available'. Zenroute spots it live and finds the real reason.", "कैरियर 'ग्राहक उपलब्ध नहीं' बताता है। Zenroute इसे लाइव पकड़कर असली कारण ढूँढता है।") },
      { title: b("Veer calls", "वीर कॉल करता है"), text: b("A natural voice calls the customer, asks when to deliver and confirms the address.", "प्राकृतिक आवाज़ में ग्राहक को कॉल, डिलीवरी का समय पूछता है और पता कन्फ़र्म करता है।") },
      { title: b("Carrier is told", "कैरियर को बताया जाता है"), text: b("The new slot or corrected address goes to the carrier for a reattempt.", "नया समय या सही पता रीअटेम्प्ट के लिए कैरियर को भेजा जाता है।") },
      { title: b("Order delivered", "ऑर्डर डिलीवर"), text: b("Your team did nothing. The order ships instead of going back as RTO.", "आपकी टीम ने कुछ नहीं किया। ऑर्डर RTO बनकर लौटने के बजाय डिलीवर हुआ।") },
    ],
    proof: b("Lumera (demo): Veer handles every failed delivery and solves 75% the same day. Demo figure: up to 35% lower RTO.", "Lumera (डेमो): वीर हर फेल डिलीवरी संभालता है और 75% उसी दिन सुलझाता है। डेमो आँकड़ा: RTO 35% तक कम।"),
    url: "#",
  },
  {
    id: "nova", emoji: "🛰️", name: "Nova",
    role: b("AI operations agents", "AI ऑपरेशंस एजेंट"),
    pitch: b("No-code agents that follow your own process on every shipment, chasing carriers, informing customers and claiming money owed until each case is closed.", "बिना कोड के एजेंट जो हर शिपमेंट पर आपकी अपनी प्रक्रिया चलाते हैं: कैरियर के पीछे लगना, ग्राहक को बताना और बकाया पैसा क्लेम करना, जब तक केस बंद न हो।"),
    forWho: b("Best for teams managing many carriers and a long list of exceptions.", "कई कैरियर्स और ढेर सारे एक्सेप्शन संभालने वाली टीमों के लिए सबसे अच्छा।"),
    steps: [
      { title: b("Pick a situation", "स्थिति चुनें"), text: b("Start from a template like 'stuck in transit: no update in 36 hours', or set your own conditions.", "'ट्रांज़िट में अटका: 36 घंटे से अपडेट नहीं' जैसे टेम्पलेट से शुरू करें, या अपनी शर्तें लगाएँ।") },
      { title: b("Test it first", "पहले टेस्ट करें"), text: b("Preview which shipments match today and exactly what the agent would do.", "देखें आज कौन से शिपमेंट मैच होते हैं और एजेंट ठीक क्या करेगा।") },
      { title: b("Agents act", "एजेंट काम करते हैं"), text: b("Daily follow-ups to carriers, calls to late customers, failed pickups re-created with the next carrier.", "कैरियर्स को रोज़ फ़ॉलो-अप, देरी वाले ग्राहकों को कॉल, फेल पिकअप अगले कैरियर के साथ दोबारा बुक।") },
      { title: b("You stay in control", "कंट्रोल आपके हाथ"), text: b("Approve each action, or let agents act alone once you trust them. Lost-shipment claims go to finance with the carrier's confirmation.", "हर काम खुद मंज़ूर करें, या भरोसा होने पर एजेंट्स को अपने-आप करने दें। खोए शिपमेंट के क्लेम कैरियर की पुष्टि के साथ फ़ाइनेंस को जाते हैं।") },
    ],
    proof: b("Demo figures: built on sample data from millions of fictional shipments.", "डेमो आँकड़े: लाखों काल्पनिक शिपमेंट के सैंपल डेटा पर बना।"),
    url: "#",
  },
  {
    id: "sia", emoji: "💬", name: "Sia",
    role: b("AI shopping & support agent", "AI शॉपिंग और सपोर्ट एजेंट"),
    pitch: b("A support agent for Shopify brands that reads the live carrier feed, knows each customer's history and answers on chat, WhatsApp, email and voice.", "Shopify ब्रांड्स के लिए सपोर्ट एजेंट जो लाइव कैरियर फ़ीड पढ़ता है, हर ग्राहक का इतिहास जानता है और चैट, WhatsApp, ईमेल और वॉइस पर जवाब देता है।"),
    forWho: b("Best for Shopify D2C brands drowning in 'where is my order' questions.", "'मेरा ऑर्डर कहाँ है' सवालों से परेशान Shopify D2C ब्रांड्स के लिए सबसे अच्छा।"),
    steps: [
      { title: b("Customer asks", "ग्राहक पूछता है"), text: b("'Where is my order?' on WhatsApp. Sia already knows who they are and what they bought.", "WhatsApp पर 'मेरा ऑर्डर कहाँ है?' Sia पहले से जानता है कि वे कौन हैं और क्या खरीदा।") },
      { title: b("Reads the truth", "सच्चाई पढ़ता है"), text: b("It checks the live carrier event and delivery attempts, not a cached summary.", "यह लाइव कैरियर इवेंट और डिलीवरी कोशिशें देखता है, पुरानी समरी नहीं।") },
      { title: b("Answers or acts", "जवाब देता या काम करता"), text: b("Gives the ETA, fixes an address, starts a return, and quotes your policy. It never invents an exception.", "ETA बताता है, पता ठीक करता है, रिटर्न शुरू करता है और आपकी पॉलिसी का हवाला देता है। कभी कोई एक्सेप्शन गढ़ता नहीं।") },
      { title: b("Hands off cleanly", "सही तरह से सौंपता है"), text: b("Outside its authority? A human gets the full thread, so the customer never repeats themselves.", "अधिकार से बाहर? इंसान को पूरी बातचीत मिलती है, ग्राहक को दोहराना नहीं पड़ता।") },
    ],
    proof: b("Demo figures: live within a day, 20+ languages, built on sample data.", "डेमो आँकड़े: एक दिन में लाइव, 20+ भाषाएँ, सैंपल डेटा पर बना।"),
    url: "#",
  },
];
