"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { SubNav, type Tab } from "@/components/SubNav";
import { BusyDialog } from "@/components/BusyDialog";
import { GENERIC, useProfile } from "@/lib/profile";

const Wizard = dynamic(() => import("@/components/Wizard").then((m) => m.Wizard));
const Brief = dynamic(() => import("@/components/Brief").then((m) => m.Brief));
const AiSpotlight = dynamic(() => import("@/components/AiSpotlight").then((m) => m.AiSpotlight));
const Cases = dynamic(() => import("@/components/Cases").then((m) => m.Cases));
const Setup = dynamic(() => import("@/components/Setup").then((m) => m.Setup));
const Journey = dynamic(() => import("@/components/Journey").then((m) => m.Journey));
const Chat = dynamic(() => import("@/components/Chat"), { ssr: false });

type View = "intro" | "form" | Tab;

export default function Home() {
  const { profile, save } = useProfile();
  const [view, setView] = useState<View>("intro");
  const [busy, setBusy] = useState(false);

  const go = (v: View) => {
    setView(v);
    window.scrollTo({ top: 0 });
  };
  const fill = () => {
    setBusy(false);
    go("form");
  };
  const skip = () => {
    if (!profile || profile.generic) save(GENERIC);
    setBusy(false);
    go("plan");
  };
  const inApp = view === "plan" || view === "ai" || view === "cases" || view === "setup" || view === "journey";

  return (
    <>
      <Header onFill={() => go("form")} onHome={() => go("intro")} />
      {inApp && <SubNav tab={view} onTab={go} />}
      {view === "intro" && (
        <Hero onStart={() => go(profile && !profile.generic ? "plan" : "form")} onBusy={() => setBusy(true)} />
      )}
      {view === "form" && <Wizard onDone={() => go("plan")} />}
      {view === "plan" && <Brief onFill={() => go("form")} />}
      {view === "journey" && <Journey />}
      {view === "ai" && <AiSpotlight />}
      {view === "cases" && <Cases />}
      {view === "setup" && <Setup onFill={() => go("form")} />}
      {view !== "form" && <Chat />}
      {busy && <BusyDialog onFill={fill} onSkip={skip} onClose={() => setBusy(false)} />}
    </>
  );
}
