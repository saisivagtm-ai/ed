"use client";
import type { ReactNode } from "react";
import { LangProvider } from "@/lib/i18n";
import { ProfileProvider } from "@/lib/profile";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LangProvider>
      <ProfileProvider>{children}</ProfileProvider>
    </LangProvider>
  );
}
