import type { Metadata } from "next";
import localFont from "next/font/local";
import { About } from "@/components/portfolio/about";
import { Contact } from "@/components/portfolio/contact";
import { Hero } from "@/components/portfolio/hero";
import { RevealObserver } from "@/components/portfolio/reveal-observer";
import { Services } from "@/components/portfolio/services";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { SiteHeader } from "@/components/portfolio/site-header";
import { StructuredData } from "@/components/portfolio/structured-data";
import { cn } from "@/lib/utils";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/site";

const spaceGrotesk = localFont({
  src: [
    { path: "./fonts/SpaceGrotesk-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/SpaceGrotesk-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/SpaceGrotesk-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-display",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  title: "Alex Alan Nunes | Desenvolvedor Web",
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: `${SITE_URL}/`,
    title: "Alex Alan Nunes | Desenvolvedor Web",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Alan Nunes | Desenvolvedor Web",
    description: SITE_DESCRIPTION,
  },
};

export default function HomePage() {
  return (
    <div
      data-theme="dark"
      className={cn(
        "min-h-screen bg-pf-bg font-sans text-pf-content",
        spaceGrotesk.variable
      )}
    >
      <RevealObserver />
      <StructuredData />
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Services />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
