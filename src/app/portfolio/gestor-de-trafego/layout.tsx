import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import banner from "../../../../public/banner.png";
import { cn } from "@/lib/utils";
import { SITE_URL } from "@/lib/site";

const display = localFont({
  src: [
    { path: "../../fonts/SpaceGrotesk-Regular.ttf", weight: "400", style: "normal" },
    { path: "../../fonts/SpaceGrotesk-Medium.ttf", weight: "500", style: "normal" },
    { path: "../../fonts/SpaceGrotesk-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-display",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const description =
  "Portfólio profissional de Alex Alan Nunes em performance marketing: campanhas de Meta Ads, mensuração, automação de vendas e resultados.";

export const metadata: Metadata = {
  title: {
    absolute: "Gestor de Tráfego Pago | Alex Alan Nunes",
  },
  description,
  alternates: {
    canonical: "/portfolio/gestor-de-trafego",
  },
  openGraph: {
    type: "profile",
    locale: "pt_BR",
    url: `${SITE_URL}/portfolio/gestor-de-trafego`,
    title: "Alex Alan Nunes | Gestor de Tráfego Pago",
    description,
    images: [
      {
        url: banner.src,
        width: banner.width,
        height: banner.height,
        alt: "Alex Alan Nunes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Alan Nunes | Gestor de Tráfego Pago",
    description,
  },
};

export default function GestorDeTrafegoLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "min-h-screen bg-[#f5f5f7] text-[#1d1d1f] antialiased",
        display.variable
      )}
    >
      {children}
    </div>
  );
}
