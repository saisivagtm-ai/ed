"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Pain = "rto" | "wismo" | "returns" | "ndr" | "speed" | "cx" | "cost" | "integration" | "pod" | "recon";
export type Biz = "d2c" | "b2b" | "both";
export type Goal = "rto" | "support" | "returns" | "ops" | "growth";
export type Handling = "calls" | "whatsapp" | "carrier" | "none";

export type Profile = {
  brand: string;
  biz: Biz;
  industry: string;
  orders: number; // monthly orders (D2C) or shipments (B2B)
  codPct: number; // 0-100, ignored for pure B2B
  store: string;
  systems: string[]; // OMS / ERP / WMS ids
  carriers: string[]; // carrier names the visitor uses
  pains: Pain[]; // up to 3
  goal: Goal | "";
  handling: Handling | "";
  /** how many wizard questions were really answered (0-11) */
  answered: number;
  /** true when the visitor skipped everything: show the generic view */
  generic: boolean;
};

export const GENERIC: Profile = {
  brand: "", biz: "d2c", industry: "fashion", orders: 20000, codPct: 50, store: "shopify",
  systems: [], carriers: [], pains: [], goal: "", handling: "", answered: 0, generic: true,
};

const KEY = "zened.profile.v1";
const PAINS: Pain[] = ["rto", "wismo", "returns", "ndr", "speed", "cx", "cost", "integration", "pod", "recon"];

/** Accept only well-formed stored data: anything else is ignored, so a corrupted or old save can never crash the app. */
function sanitize(x: unknown): Profile | null {
  if (!x || typeof x !== "object") return null;
  const o = x as Record<string, unknown>;
  const str = (v: unknown, d = "") => (typeof v === "string" ? v.slice(0, 80) : d);
  const num = (v: unknown, d: number, lo: number, hi: number) => (typeof v === "number" && isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d);
  const arr = (v: unknown) => (Array.isArray(v) ? v.filter((i): i is string => typeof i === "string").map((i) => i.slice(0, 60)).slice(0, 40) : []);
  const biz = o.biz === "b2b" || o.biz === "both" ? o.biz : "d2c";
  const goal = ["rto", "support", "returns", "ops", "growth"].includes(String(o.goal)) ? (o.goal as Goal) : "";
  const handling = ["calls", "whatsapp", "carrier", "none"].includes(String(o.handling)) ? (o.handling as Handling) : "";
  return {
    brand: str(o.brand), biz, industry: str(o.industry, "fashion"), orders: num(o.orders, 20000, 0, 1e7),
    codPct: num(o.codPct, 50, 0, 100), store: str(o.store, "shopify"), systems: arr(o.systems), carriers: arr(o.carriers),
    pains: arr(o.pains).filter((p): p is Pain => PAINS.includes(p as Pain)).slice(0, 3), goal, handling,
    answered: num(o.answered, 0, 0, 11), generic: o.generic === true,
  };
}

type Ctx = { profile: Profile | null; save: (p: Profile) => void; reset: () => void };
const C = createContext<Ctx>({ profile: null, save: () => {}, reset: () => {} });

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(null);
  useEffect(() => {
    try {
      const s = localStorage.getItem(KEY);
      if (s) setProfile(sanitize(JSON.parse(s)));
    } catch {}
  }, []);
  const save = (p: Profile) => {
    setProfile(p);
    try { localStorage.setItem(KEY, JSON.stringify(p)); } catch {}
  };
  const reset = () => {
    setProfile(null);
    try { localStorage.removeItem(KEY); } catch {}
  };
  return <C.Provider value={{ profile, save, reset }}>{children}</C.Provider>;
}
export const useProfile = () => useContext(C);
