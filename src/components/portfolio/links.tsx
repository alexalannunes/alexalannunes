"use client";

import type { ReactNode } from "react";
import { WHATSAPP_URL } from "@/lib/site";
import { BrandIcon } from "@/components/portfolio/brand-icon";

type Props = {
  location: string;
  label?: ReactNode;
  className?: string;
  variant?: "solid" | "outline";
  href?: string;
};

export function WhatsAppCta({
  location,
  label = "Vamos conversar",
  className = "",
  variant = "solid",
  href = WHATSAPP_URL,
}: Props) {
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300";

  const styles =
    variant === "solid"
      ? "bg-pf-accent-strong text-white hover:bg-pf-accent-deep hover:shadow-[0_10px_30px_-10px_rgba(75,107,255,0.8)]"
      : "border border-pf-line bg-transparent text-pf-content hover:border-pf-accent hover:text-pf-accent";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        window.gtag?.("event", "click_whatsapp", { location })
      }
      className={`${base} ${styles} ${className}`}
    >
      <BrandIcon name="whatsapp" className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
      {label}
    </a>
  );
}
