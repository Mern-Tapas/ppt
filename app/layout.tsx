import type { Metadata, Viewport } from "next";
import { Anek_Devanagari, Hind } from "next/font/google";
import type { ReactNode } from "react";
import { meta } from "@/lib/content";
import "@/styles/globals.css";

const anek = Anek_Devanagari({ subsets: ["devanagari", "latin"], weight: "variable", variable: "--font-anek" });
const hind = Hind({ subsets: ["devanagari", "latin"], weight: ["400", "500", "600"], variable: "--font-hind" });

export const metadata: Metadata = { title: meta.title.hi, description: meta.description.hi };
export const viewport: Viewport = { themeColor: "#0C0815", viewportFit: "cover" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="hi" className={`${anek.variable} ${hind.variable}`}>
      <body>{children}</body>
    </html>
  );
}
