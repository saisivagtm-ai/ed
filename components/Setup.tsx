"use client";
import { useLang, type Bi } from "@/lib/i18n";
import { useProfile } from "@/lib/profile";
import { STORE_FIT, SYSTEM_FIT, VEER_READY, type Fit, type Status } from "@/content/integrations";
import { STOREFRONTS, SYSTEMS } from "@/content/ui";

const b = (en: string, hi: string): Bi => ({ en, hi });
const T = {
  title: b("Will it work with your setup?", "क्या यह आपके सेटअप के साथ चलेगा?"),
  generic: b("Fill your details and this page will check your store, OMS and WMS.", "अपनी जानकारी भरें, यह पेज आपका स्टोर, OMS और WMS जाँचेगा।"),
  need: b("What we need from you", "हमें आपसे क्या चाहिए"),
  watch: b("Watch out for", "इस पर ध्यान दें"),
  store: b("Your store", "आपका स्टोर"),
  oms: b("Your order system", "आपका ऑर्डर सिस्टम"),
  wms: b("Your warehouse system", "आपका वेयरहाउस सिस्टम"),
  veerTitle: b("Before Veer can call your customers", "वीर आपके ग्राहकों को कॉल करे, इससे पहले"),
  veerSub: b("You have a high COD share, so this is worth preparing early.", "आपका COD हिस्सा ज़्यादा है, इसलिए पहले से तैयारी करना अच्छा रहेगा।"),
  fill: b("Fill my details", "मेरी जानकारी भरें"),
};
const BADGE: Record<Status, { label: Bi; cls: string }> = {
  confirmed: { label: b("Supported", "सपोर्टेड"), cls: "bg-green-100 text-green-800" },
  partial: { label: b("Works via API / plugin", "API / प्लगइन से चलता है"), cls: "bg-tint text-blue-dark" },
  ask: { label: b("Needs a quick check", "जल्दी जाँच चाहिए"), cls: "bg-accent/30 text-ink" },
};

export function Setup({ onFill }: { onFill: () => void }) {
  const { t } = useLang();
  const { profile } = useProfile();
  if (!profile) return null;

  if (profile.generic) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-8">
        <h1 className="text-2xl font-bold sm:text-3xl">{t(T.title)}</h1>
        <p className="mt-2 text-muted">{t(T.generic)}</p>
        <button onClick={onFill} className="mt-5 rounded-xl bg-blue px-5 py-3 font-semibold text-white hover:bg-blue-dark">{t(T.fill)}</button>
      </main>
    );
  }

  const name = (list: { id: string; name: Bi }[], id: string) => t(list.find((x) => x.id === id)?.name ?? { en: id, hi: id });
  const systems = profile.systems.filter((s) => s !== "none");

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-bold sm:text-3xl">{t(T.title)}</h1>
      <div className="mt-5 space-y-4">
        {STORE_FIT[profile.store] && <Card label={t(T.store)} title={name(STOREFRONTS, profile.store)} fit={STORE_FIT[profile.store]} />}
        {systems.length === 0 && <Card label={t(T.oms)} title={name(SYSTEMS, "none")} fit={SYSTEM_FIT.none} />}
        {systems.map((s) => SYSTEM_FIT[s] && <Card key={s} label={t(T.oms)} title={name(SYSTEMS, s)} fit={SYSTEM_FIT[s]} />)}
      </div>

      {profile.codPct >= 40 && (
        <section className="mt-8 rounded-2xl border-2 border-blue/30 bg-white p-5">
          <h2 className="text-lg font-semibold">📞 {t(T.veerTitle)}</h2>
          <p className="mb-3 text-sm text-muted">{t(T.veerSub)}</p>
          <ul className="space-y-2 text-sm">
            {VEER_READY.map((x, i) => (
              <li key={i} className="flex gap-2"><span className="text-blue" aria-hidden>✓</span><span>{t(x.item)}</span></li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}

function Card({ label, title, fit }: { label: string; title: string; fit: Fit }) {
  const { t } = useLang();
  const s = BADGE[fit.status];
  return (
    <article className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${s.cls}`}>{t(s.label)}</span>
      </div>
      <h2 className="mt-1 text-lg font-semibold">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed">{t(fit.summary)}</p>
      <p className="mt-3 text-xs font-semibold text-muted">{t(T.need)}</p>
      <ul className="mt-1 space-y-1 text-sm">
        {fit.need.map((n, i) => <li key={i} className="flex gap-2"><span className="text-blue" aria-hidden>•</span><span>{t(n)}</span></li>)}
      </ul>
      {fit.watch && (
        <p className="mt-3 rounded-lg bg-accent/15 px-3 py-2 text-xs"><span className="font-semibold">⚠️ {t(T.watch)}:</span> {t(fit.watch)}</p>
      )}
    </article>
  );
}
