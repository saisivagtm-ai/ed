"use client";
import { useState } from "react";
import { useLang, type Bi } from "@/lib/i18n";

const T = { watch: { en: "Watch (35 sec)", hi: "देखें (35 सेकंड)" } as Bi, label: { en: "Zenroute explainer video", hi: "Zenroute समझाने वाला वीडियो" } as Bi };

/** Poster only until tapped: no video bytes are downloaded before the visitor presses play. */
export function VideoPlayer() {
  const { lang, t } = useLang();
  const [on, setOn] = useState(false);
  return (
    <div className="relative mt-6 overflow-hidden rounded-3xl bg-ink shadow-xl shadow-blue/15" style={{ aspectRatio: "16 / 9" }}>
      {on ? (
        <video key={lang} className="h-full w-full" controls autoPlay playsInline preload="auto" poster={`/video/poster-${lang}.webp`} aria-label={t(T.label)}>
          <source src={`/video/what-${lang}.mp4`} type="video/mp4" />
        </video>
      ) : (
        <button onClick={() => setOn(true)} className="group relative h-full w-full" aria-label={t(T.watch)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/video/poster-${lang}.webp`} alt="" width={960} height={540} fetchPriority="high" decoding="async" className="h-full w-full object-cover" />
          <span className="absolute inset-0 grid place-items-center bg-black/20 transition group-hover:bg-black/10">
            <span className="flex items-center gap-3 rounded-full bg-blue px-6 py-3.5 font-semibold text-white shadow-xl transition group-active:scale-95">▶ {t(T.watch)}</span>
          </span>
        </button>
      )}
    </div>
  );
}
