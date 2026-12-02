import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Bricolage_Grotesque, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { site } from "@/data/site";
import { siteUrl } from "@/lib/site-url";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Preloader from "@/components/Preloader";
import Nav from "@/components/Nav";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

const description = `Portfolio of ${site.name}: full-stack and mobile developer and medical AI researcher based in ${site.location}.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${site.name} — Developer & AI Researcher`,
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: `${site.name} — Developer & AI Researcher`,
    description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        <Preloader />
        <Cursor />
        <SmoothScroll />
        <Nav />
        {children}
      </body>
    </html>
  );
}
