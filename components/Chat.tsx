"use client";
import { useEffect, useRef, useState } from "react";
import { useLang, type Bi } from "@/lib/i18n";
import { demoAnswer } from "@/lib/demoBot";

const b = (en: string, hi: string): Bi => ({ en, hi });
const T = {
  open: b("Ask the demo assistant", "डेमो असिस्टेंट से पूछें"),
  title: b("Demo assistant", "डेमो असिस्टेंट"),
  hello: b("Hi! I'm a demo assistant. I answer from the sample material in this app, with no AI behind me. All data here is fictional.", "नमस्ते! मैं डेमो असिस्टेंट हूँ। मैं इस ऐप के सैंपल कंटेंट से जवाब देता हूँ, पीछे कोई AI नहीं है। यहाँ सारा डेटा काल्पनिक है।"),
  placeholder: b("Type your question", "अपना सवाल लिखिए"),
  send: b("Send", "भेजें"),
  close: b("Close", "बंद करें"),
};
const SUGGEST: Bi[] = [
  b("Are you a courier or an aggregator?", "क्या आप कूरियर या एग्रीगेटर हैं?"),
  b("Which product should I start with?", "मुझे किस प्रोडक्ट से शुरू करना चाहिए?"),
  b("How does Veer reduce RTO?", "वीर RTO कैसे कम करता है?"),
];

type Msg = { role: "user" | "assistant"; content: string };

export default function Chat() {
  const { t, lang } = useLang();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [msgs, busy, open]);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  async function send(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content: q }];
    setMsgs(next);
    setInput("");
    setBusy(true);
    await new Promise((r) => setTimeout(r, 450));
    setMsgs([...next, { role: "assistant", content: demoAnswer(q, lang) }]);
    setBusy(false);
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full bg-blue px-5 py-3.5 text-sm font-semibold text-white shadow-xl shadow-blue/30 hover:bg-blue-dark active:scale-95"
      >
        <span aria-hidden>💬</span> {t(T.open)}
      </button>
    );
  }

  return (
    <div role="dialog" aria-label={t(T.title)} className="pop fixed inset-x-0 bottom-0 z-50 flex max-h-[85dvh] flex-col rounded-t-3xl bg-white shadow-2xl sm:inset-x-auto sm:bottom-4 sm:right-4 sm:w-[24rem] sm:rounded-3xl">
      <div className="flex items-center justify-between border-b border-black/5 px-4 py-3">
        <h2 className="font-head text-base font-semibold">{t(T.title)}</h2>
        <button onClick={() => setOpen(false)} aria-label={t(T.close)} className="rounded-full px-3 py-1 text-xl leading-none text-muted hover:bg-surface">×</button>
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
        <Bubble who="bot">{t(T.hello)}</Bubble>
        {msgs.length === 0 && (
          <div className="flex flex-wrap gap-2">
            {SUGGEST.map((s, i) => (
              <button key={i} onClick={() => send(t(s))} className="rounded-full border border-blue/30 px-3 py-1.5 text-left text-xs font-medium text-blue hover:bg-tint">{t(s)}</button>
            ))}
          </div>
        )}
        {msgs.map((m, i) => <Bubble key={i} who={m.role === "user" ? "me" : "bot"}>{m.content}</Bubble>)}
        {busy && <Bubble who="bot"><span className="animate-pulse">…</span></Bubble>}
        <div ref={end} />
      </div>
      <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2 border-t border-black/5 p-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={800}
          placeholder={t(T.placeholder)}
          aria-label={t(T.placeholder)}
          className="min-w-0 flex-1 rounded-xl border border-black/15 px-3 py-2.5 text-base outline-none focus:border-blue"
        />
        <button disabled={busy || !input.trim()} className="rounded-xl bg-blue px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-40">{t(T.send)}</button>
      </form>
    </div>
  );
}

function Bubble({ who, children }: { who: "me" | "bot"; children: React.ReactNode }) {
  return (
    <div className={`flex ${who === "me" ? "justify-end" : ""}`}>
      <div className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${who === "me" ? "bg-blue text-white" : "bg-surface text-ink"}`}>{children}</div>
    </div>
  );
}
