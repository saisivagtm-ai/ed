"use client";
import { useLang, type Bi } from "@/lib/i18n";
import { FAQ } from "@/content/faq";

const title: Bi = { en: "Questions brands ask us", hi: "ब्रांड्स हमसे ये पूछते हैं" };

export function Faq() {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-5xl px-4 pb-10">
      <h2 className="mb-4 text-2xl font-semibold">{t(title)}</h2>
      <div className="divide-y divide-black/5 rounded-2xl border border-black/5 bg-white">
        {FAQ.map((x, i) => (
          <details key={i} className="group p-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
              <span>{t(x.q)}</span>
              <span aria-hidden className="text-xl text-blue transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-ink/80">{t(x.a)}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
