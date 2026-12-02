"use client";
import { useMemo, useState } from "react";
import { useLang, type Bi } from "@/lib/i18n";
import { STAGES, type Stage } from "@/content/features";
import { useProfile, GENERIC } from "@/lib/profile";
import { recommend } from "@/lib/recommend";

const b = (en: string, hi: string): Bi => ({ en, hi });
type JStage = Exclude<Stage, "ai" | "apps" | "b2b">;
const ORDER: JStage[] = ["pre", "track", "notify", "ndr", "returns", "insight"];

const STORY: Record<JStage, { moment: Bi; pain: Bi; fix: Bi }> = {
  pre: {
    moment: b("The customer clicks Buy. Which carrier takes this order, and when will it arrive?", "ग्राहक Buy दबाता है। यह ऑर्डर कौन सा कैरियर लेगा, और कब पहुँचेगा?"),
    pain: b("Wrong carrier for a lane means late or failed deliveries.", "किसी रूट के लिए गलत कैरियर का मतलब देर या फेल डिलीवरी।"),
    fix: b("Zenroute checks the pin code, picks the best carrier and shows a delivery date before the customer pays.", "Zenroute पिन कोड जाँचता है, सबसे अच्छा कैरियर चुनता है और ग्राहक के पैसे देने से पहले डिलीवरी डेट दिखाता है।"),
  },
  track: {
    moment: b("The parcel is on the road, with a different carrier's status language each time.", "पार्सल रास्ते में है, और हर कैरियर की स्टेटस भाषा अलग है।"),
    pain: b("Customers call and message 'where is my order?'.", "ग्राहक फ़ोन और मैसेज करते हैं 'मेरा ऑर्डर कहाँ है?'"),
    fix: b("One standard view for you and a branded page for them, with alerts when a shipment gets stuck.", "आपके लिए एक स्टैंडर्ड व्यू और उनके लिए ब्रांडेड पेज, शिपमेंट अटकने पर अलर्ट के साथ।"),
  },
  notify: {
    moment: b("Something changes: dispatched, delayed, out for delivery.", "कुछ बदलता है: डिस्पैच हुआ, देरी हुई, डिलीवरी के लिए निकला।"),
    pain: b("Silence makes customers anxious, and one-way messages go unread.", "चुप्पी से ग्राहक घबराते हैं, और एकतरफ़ा संदेश अनपढ़े रह जाते हैं।"),
    fix: b("The right message on SMS, WhatsApp, email or a call, at the right moment, in their language.", "सही समय पर, उनकी भाषा में, SMS, WhatsApp, ईमेल या कॉल पर सही संदेश।"),
  },
  ndr: {
    moment: b("The rider can't deliver. The customer wasn't home, or the address was wrong.", "राइडर डिलीवर नहीं कर पाया। ग्राहक घर पर नहीं था, या पता गलत था।"),
    pain: b("Failed COD orders go back as RTO, and your team chases them one by one.", "फेल COD ऑर्डर RTO बनकर लौटते हैं, और आपकी टीम एक-एक के पीछे भागती है।"),
    fix: b("The failure is caught live, the customer is reached (even by an AI voice call) and the carrier retries.", "फेल होना तुरंत पकड़ा जाता है, ग्राहक तक पहुँचा जाता है (AI वॉइस कॉल से भी) और कैरियर दोबारा कोशिश करता है।"),
  },
  returns: {
    moment: b("The customer wants to return or exchange.", "ग्राहक रिटर्न या एक्सचेंज चाहता है।"),
    pain: b("Manual approvals, pickup chasing and slow refunds.", "मैनुअल अप्रूवल, पिकअप के पीछे भागना और धीमे रिफंड।"),
    fix: b("A branded portal applies your policy, books the pickup, nudges exchanges and refunds after quality check.", "ब्रांडेड पोर्टल आपकी पॉलिसी लगाता है, पिकअप बुक करता है, एक्सचेंज को बढ़ावा देता है और क्वालिटी चेक के बाद रिफंड करता है।"),
  },
  insight: {
    moment: b("The month ends and you want to know what really happened.", "महीना खत्म हुआ और आप जानना चाहते हैं कि असल में क्या हुआ।"),
    pain: b("Carrier problems hide in spreadsheets until customers complain.", "कैरियर की समस्याएँ ग्राहक के शिकायत करने तक स्प्रेडशीट में छिपी रहती हैं।"),
    fix: b("Live dashboards, proof of delivery and benchmarks show which carriers slip and where you stand.", "लाइव डैशबोर्ड, प्रूफ़ ऑफ़ डिलीवरी और बेंचमार्क दिखाते हैं कि कौन सा कैरियर पिछड़ रहा है और आप कहाँ खड़े हैं।"),
  },
};

const T = {
  title: b("Follow one order from click to cash", "एक ऑर्डर को क्लिक से पैसे तक देखें"),
  sub: b("Tap a stage to see what goes wrong there and what Zenroute does about it.", "किसी स्टेज पर टैप करें और देखें वहाँ क्या गड़बड़ होती है और Zenroute क्या करता है।"),
  moment: b("What's happening", "क्या हो रहा है"),
  pain: b("What goes wrong", "क्या गड़बड़ होती है"),
  fix: b("What Zenroute does", "Zenroute क्या करता है"),
  products: b("Products at this stage", "इस स्टेज के प्रोडक्ट"),
  start: b("Start here", "यहाँ से शुरू"),
  next: b("Next", "अगला"),
  later: b("Later", "बाद में"),
};

export function Journey() {
  const { t } = useLang();
  const { profile } = useProfile();
  const [s, setS] = useState<JStage>("pre");
  const ranked = useMemo(() => recommend(profile ?? GENERIC), [profile]);
  const idx = ORDER.indexOf(s);
  const story = STORY[s];
  const items = ranked.filter((r) => r.f.stage === s);
  const personal = !!profile && !profile.generic;

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-2xl font-bold sm:text-3xl">{t(T.title)}</h1>
      <p className="mt-1 text-muted">{t(T.sub)}</p>

      {/* the path */}
      <div className="relative mt-6" role="tablist" aria-label="Journey stages">
        <div className="absolute left-0 right-0 top-5 mx-6 h-1 rounded bg-black/10" aria-hidden />
        <div className="absolute left-0 top-5 mx-6 h-1 rounded bg-blue transition-all duration-500" style={{ width: `calc((100% - 3rem) * ${idx / (ORDER.length - 1)})` }} aria-hidden />
        <ol className="relative grid grid-cols-6">
          {ORDER.map((id, i) => {
            const st = STAGES.find((x) => x.id === id)!;
            return (
              <li key={id} className="flex justify-center">
                <button
                  role="tab"
                  aria-selected={s === id}
                  onClick={() => setS(id)}
                  className="group flex w-full flex-col items-center gap-1.5 text-center"
                >
                  <span className={`grid h-10 w-10 place-items-center rounded-full border-2 text-lg transition ${s === id ? "scale-110 border-blue bg-blue shadow-lg shadow-blue/30" : i < idx ? "border-blue bg-white" : "border-black/15 bg-white group-hover:border-blue/50"}`}>
                    <span aria-hidden>{st.emoji}</span>
                  </span>
                  <span className={`hidden text-[11px] font-semibold leading-tight sm:block ${s === id ? "text-blue" : "text-muted"}`}>{t(st.name)}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="mt-3 text-center text-sm font-semibold text-blue sm:hidden">{t(STAGES.find((x) => x.id === s)!.name)}</p>

      <section key={s} className="rise mt-6 grid gap-3 md:grid-cols-3">
        <Box tone="ink" label={t(T.moment)} text={t(story.moment)} />
        <Box tone="warn" label={t(T.pain)} text={t(story.pain)} />
        <Box tone="blue" label={t(T.fix)} text={t(story.fix)} />
      </section>

      <h2 className="mt-8 text-lg font-semibold">{t(T.products)}</h2>
      <div key={`p-${s}`} className="rise mt-3 grid gap-2 sm:grid-cols-2">
        {items.map(({ f, tier }) => (
          <div key={f.id} className="flex items-start justify-between gap-3 rounded-xl border border-black/5 bg-white p-3">
            <div>
              <p className="text-sm font-semibold">{t(f.name)}</p>
              <p className="mt-0.5 text-xs text-muted">{t(f.blurb)}</p>
            </div>
            {personal && (
              <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${tier === "must" ? "bg-blue text-white" : tier === "next" ? "bg-tint text-blue-dark" : "bg-surface text-muted"}`}>
                {t(tier === "must" ? T.start : tier === "next" ? T.next : T.later)}
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-between">
        <button disabled={idx === 0} onClick={() => setS(ORDER[idx - 1])} className="rounded-xl px-4 py-2.5 text-sm font-semibold text-blue disabled:opacity-30">← </button>
        <button disabled={idx === ORDER.length - 1} onClick={() => setS(ORDER[idx + 1])} className="rounded-xl bg-blue px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-dark disabled:opacity-30">{t(T.next)} →</button>
      </div>
    </main>
  );
}

function Box({ tone, label, text }: { tone: "ink" | "warn" | "blue"; label: string; text: string }) {
  const bar = tone === "blue" ? "bg-blue" : tone === "warn" ? "bg-accent" : "bg-ink";
  return (
    <div className="rounded-2xl border border-black/5 bg-white p-4 shadow-sm">
      <div className={`mb-3 h-1 w-10 rounded-full ${bar}`} />
      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
      <p className="text-sm leading-relaxed">{text}</p>
    </div>
  );
}
