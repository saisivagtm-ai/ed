import type { Metadata, Viewport } from "next";
import { Inter, Poppins, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["500", "600", "700"], display: "swap" });
const deva = Noto_Sans_Devanagari({ variable: "--font-deva", subsets: ["devanagari"], display: "swap" });

export const metadata: Metadata = {
  title: "ZenEd – Understand Zenroute in 3 minutes (demo)",
  description: "Portfolio demo: an interactive guide with fictional brand, data, video and audio. Not a real company.",
};
export const viewport: Viewport = { themeColor: "#155fff", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} ${deva.variable}`}>
      <body>
        <Providers>{children}</Providers>
        <p className="pb-2 text-center text-xs text-muted">Demo project with fictional data. Zenroute is not a real company. Voices and video were made with a free tool for this demo, so please don't judge the audio quality.</p>
      </body>
    </html>
  );
}
