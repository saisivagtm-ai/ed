"use client";
import { useMemo, useState } from "react";
import { useLang, type Bi } from "@/lib/i18n";
import { CASES, matchCases, type Case } from "@/content/cases";
import { FEATURES } from "@/content/features";
import { INDUSTRIES } from "@/content/ui";
import { useProfile } from "@/lib/profile";

const b = (en: string, hi: string): Bi => ({ en, hi });
const T = {
  title: b("Brands like yours", "आप जैसे ब्रांड्स"),
  forYou: b("Closest to your answers", "आपके जवाबों से सबसे मिलते"),
  generic: b("Popular stories. Fill your details to see the closest matches.", "लोकप्रिय कहानियाँ। सबसे मिलती-जुलती देखने के लिए अपनी जानकारी भरें।"),
  all: b("All stories", "सभी कहानियाँ"),
  filterAll: b("All", "सभी"),
  used: b("Products used", "इस्तेमाल हुए प्रोडक्ट"),
  read: b("Read the full story", "पूरी कहानी पढ़ें"),
  note: b("Results are as published by Zenroute on its customer pages.", "नतीजे Zenroute के कस्टमर पेजों पर प्रकाशित जानकारी के अनुसार हैं।"),
};

export function Cases() {
  const { t } = useLang();
  const { profile } = useProfile();
  const [ind, setInd] = useState<string>("all");
  const top = useMemo(() => (profile ? matchCases(profile, 3) : CASES.slice(0, 3)), [profile]);
  const list = CASES.filter((c) => ind === "all" || c.industries.includes(ind) || (ind === "b2b" && c.b2b));

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-2xl font-bold sm:text-3xl">{t(T.title)}</h1>
      <p className="mt-1 text-sm text-muted">{profile && !profile.generic ? t(T.forYou) : t(T.generic)}</p>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {top.map((c) => <CaseCard key={c.slug} c={c} hot />)}
      </div>

      <h2 className="mt-10 text-xl font-semibold">{t(T.all)}</h2>
      <div className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-2" role="group">
        {[{ id: "all", name: T.filterAll }, ...INDUSTRIES.filter((i) => i.id !== "other")].map((i) => (
          <button
            key={i.id}
            aria-pressed={ind === i.id}
            onClick={() => setInd(i.id)}
            className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium ${ind === i.id ? "border-blue bg-blue text-white" : "border-black/15 bg-white hover:border-blue/50"}`}
          >
            {t(i.name)}
          </button>
        ))}
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c) => <CaseCard key={c.slug} c={c} />)}
      </div>
      <p className="mt-6 text-xs text-muted">{t(T.note)}</p>
    </main>
  );
}

function CaseCard({ c, hot }: { c: Case; hot?: boolean }) {
  const { t } = useLang();
  const names = c.products
    .map((id) => FEATURES.find((f) => f.id === id))
    .filter(Boolean)
    .map((f) => t(f!.name));
  return (
    <article className={`flex flex-col rounded-2xl border bg-white p-4 shadow-sm ${hot ? "border-blue/40" : "border-black/5"}`}>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{c.brand}</p>
      <p className="mt-1 font-head text-2xl font-bold text-blue">{c.stat}</p>
      <p className="mt-2 flex-1 text-sm leading-relaxed">{t(c.headline)}</p>
      <p className="mt-3 text-xs text-muted"><span className="font-semibold text-ink">{t(T.used)}:</span> {names.join(", ")}</p>
    </article>
  );
}
