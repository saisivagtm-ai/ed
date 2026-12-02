import type { Bi } from "@/lib/i18n";

const b = (en: string, hi: string): Bi => ({ en, hi });

// DEMO DATA: invented FAQ for the Zenroute portfolio demo.
export const FAQ: { q: Bi; a: Bi }[] = [
  {
    q: b("I already use an aggregator. How is Zenroute different?", "मैं पहले से एग्रीगेटर इस्तेमाल करता हूँ। Zenroute कैसे अलग है?"),
    a: b("An aggregator resells you shipping. Zenroute doesn't sell shipping or carry parcels. It is software that sits on top of the carriers you use, choosing the best one per route, tracking everything in one place, fixing failed deliveries and running returns.", "एग्रीगेटर आपको शिपिंग बेचता है। Zenroute न शिपिंग बेचता है, न पार्सल ले जाता है। यह आपके कैरियर्स के ऊपर चलने वाला सॉफ़्टवेयर है: हर रूट पर सबसे अच्छा कैरियर चुनना, सब कुछ एक जगह ट्रैक करना, फेल डिलीवरी सुलझाना और रिटर्न चलाना।"),
  },
  {
    q: b("Do I have to change my carriers?", "क्या मुझे अपने कैरियर्स बदलने होंगे?"),
    a: b("No. Zenroute connects to 300+ carriers, so you can keep the ones you have and add more later without engineering work.", "नहीं। Zenroute 300+ कैरियर्स से जुड़ता है, इसलिए आप अपने मौजूदा कैरियर्स रख सकते हैं और बाद में बिना इंजीनियरिंग के और जोड़ सकते हैं।"),
  },
  {
    q: b("What does it cost?", "इसकी कीमत क्या है?"),
    a: b("It depends on which products you pick and your volumes, so there is no one number. Ask for a quote for just the products in your plan on a demo call.", "यह इस पर निर्भर है कि आप कौन से प्रोडक्ट चुनते हैं और आपका वॉल्यूम कितना है, इसलिए कोई एक संख्या नहीं है। डेमो कॉल पर सिर्फ़ अपने प्लान के प्रोडक्ट्स का कोटेशन माँगें।"),
  },
  {
    q: b("We handle failed deliveries by phone today. Why automate?", "हम अभी फेल डिलीवरी फ़ोन से संभालते हैं। ऑटोमेट क्यों करें?"),
    a: b("In our demo data, 25–30% of COD orders fail and about 30% of failed-delivery reports are fake carrier attempts. The automated flow spots each case live, reaches the customer on WhatsApp, SMS, calls or email, and asks the carrier to retry, so your team stops chasing one by one.", "हमारे डेमो डेटा में 25–30% COD ऑर्डर फेल होते हैं और लगभग 30% फेल-डिलीवरी रिपोर्ट नकली कैरियर कोशिशें होती हैं। ऑटोमेटेड फ़्लो हर केस लाइव पकड़ता है, WhatsApp, SMS, कॉल या ईमेल पर ग्राहक तक पहुँचता है और कैरियर से दोबारा कोशिश करवाता है, ताकि आपकी टीम एक-एक के पीछे न भागे।"),
  },
  {
    q: b("Does the AI voice agent speak Hindi and English?", "क्या AI वॉइस एजेंट हिंदी और अंग्रेज़ी बोलता है?"),
    a: b("Yes. Veer switches between English and Hindi when the customer does, and you choose the default. Call logs are available in your dashboard. Ask us about recordings for your account.", "हाँ। ग्राहक जिस भाषा में बोले, वीर अंग्रेज़ी और हिंदी के बीच बदल जाता है, और डिफ़ॉल्ट भाषा आप तय करते हैं। कॉल लॉग आपके डैशबोर्ड में मिलते हैं। रिकॉर्डिंग के बारे में अपने अकाउंट के लिए हमसे पूछें।"),
  },
  {
    q: b("We already send delivery notifications. What more do we get?", "हम पहले से डिलीवरी नोटिफ़िकेशन भेजते हैं। और क्या मिलेगा?"),
    a: b("A notification tells the customer something. A two-way flow fixes it: the customer replies, the carrier is told, and a failed delivery becomes a delivered one. You can keep your own message vendor too; Zenroute just triggers the messages.", "नोटिफ़िकेशन ग्राहक को कुछ बताता है। दोतरफ़ा फ़्लो उसे ठीक करता है: ग्राहक जवाब देता है, कैरियर को बताया जाता है, और फेल डिलीवरी डिलीवर हो जाती है। आप अपना मैसेज वेंडर भी रख सकते हैं; Zenroute सिर्फ़ संदेश ट्रिगर करता है।"),
  },
  {
    q: b("Will it work with my order or warehouse system?", "क्या यह मेरे ऑर्डर या वेयरहाउस सिस्टम के साथ चलेगा?"),
    a: b("Shopify and several popular order and warehouse systems are supported. Others, like SAP or your own system, connect through APIs or are checked with you first. Open the Your setup tab to see your exact case.", "Shopify और कई लोकप्रिय ऑर्डर व वेयरहाउस सिस्टम सपोर्टेड हैं। SAP या आपका अपना सिस्टम API से जुड़ते हैं या पहले आपके साथ जाँचे जाते हैं। अपना सटीक केस देखने के लिए 'आपका सेटअप' टैब खोलें।"),
  },
  {
    q: b("How long to go live?", "लाइव होने में कितना समय लगता है?"),
    a: b("Some pieces are quick: the Shopify delivery-date app can go live in 24 hours, SwapKit sets up in under 30 minutes, a failed-delivery journey can be live in under a day and Sia within a day. Deeper integrations depend on your systems, and we confirm the timeline with you.", "कुछ चीज़ें तेज़ हैं: Shopify डिलीवरी-डेट ऐप 24 घंटे में लाइव हो सकता है, SwapKit 30 मिनट से कम में सेट होता है, फेल-डिलीवरी जर्नी एक दिन से कम में और Sia एक दिन में। गहरे इंटीग्रेशन आपके सिस्टम पर निर्भर हैं, और समय हम आपके साथ तय करते हैं।"),
  },
  {
    q: b("Can I see proof from other brands?", "क्या मैं दूसरे ब्रांड्स के नतीजे देख सकता हूँ?"),
    a: b("Yes. The Case studies tab lists fictional demo stories with each brand's result. All numbers are invented for this demo.", "हाँ। 'केस स्टडी' टैब में काल्पनिक डेमो कहानियाँ हैं, हर ब्रांड के नतीजे के साथ। सभी आँकड़े इस डेमो के लिए गढ़े गए हैं।"),
  },
];
