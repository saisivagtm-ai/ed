"use client";
import { useEffect, useRef, useState } from "react";
import { useLang, type Bi } from "@/lib/i18n";

const T = {
  listen: { en: "Listen", hi: "सुनें" } as Bi,
  pause: { en: "Pause", hi: "रोकें" } as Bi,
  note: { en: "Demo voice from a free tool, please don't judge it", hi: "फ़्री टूल से बनी डेमो आवाज़, कृपया इसे परखें नहीं" } as Bi,
  unavailable: { en: "Audio not available", hi: "ऑडियो उपलब्ध नहीं" } as Bi,
};

/** Plays a pre-recorded narration (public/audio/<id>-<lang>.mp3). Loads nothing until tapped. */
export function AudioButton({ id, label }: { id: string; label?: Bi }) {
  const { lang, t } = useLang();
  const el = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [pct, setPct] = useState(0);
  const [failed, setFailed] = useState(false);
  const [exists, setExists] = useState(true);

  useEffect(() => {
    let live = true;
    fetch(`/audio/${id}-${lang}.mp3`, { method: "HEAD" }).then((r) => live && setExists(r.ok)).catch(() => live && setExists(true));
    return () => { live = false; };
  }, [id, lang]);

  // stop and reset when the language or the clip changes
  useEffect(() => {
    return () => {
      el.current?.pause();
      el.current = null;
      setPlaying(false);
      setPct(0);
      setFailed(false);
    };
  }, [id, lang]);

  const toggle = () => {
    if (!el.current) {
      const a = new Audio(`/audio/${id}-${lang}.mp3`);
      a.preload = "auto";
      a.addEventListener("timeupdate", () => setPct(a.duration ? (a.currentTime / a.duration) * 100 : 0));
      a.addEventListener("ended", () => { setPlaying(false); setPct(0); });
      a.addEventListener("error", () => { setFailed(true); setPlaying(false); });
      el.current = a;
    }
    const a = el.current;
    if (a.paused) a.play().then(() => setPlaying(true)).catch(() => setFailed(true));
    else { a.pause(); setPlaying(false); }
  };

  if (!exists) return null;
  return (
    <span className="inline-flex flex-col items-start gap-1">
    <button
      onClick={toggle}
      aria-pressed={playing}
      className="relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-blue/30 bg-white px-4 py-2 text-sm font-semibold text-blue hover:bg-tint active:scale-95"
    >
      <span aria-hidden>{playing ? "⏸" : "🔊"}</span>
      {failed ? t(T.unavailable) : `${playing ? t(T.pause) : t(T.listen)}${label ? ` · ${t(label)}` : ""}`}
      <span className="absolute inset-x-0 bottom-0 h-0.5 bg-blue/60 transition-all" style={{ width: `${pct}%` }} aria-hidden />
    </button>
    <span className="text-[11px] text-muted">{t(T.note)}</span>
    </span>
  );
}
