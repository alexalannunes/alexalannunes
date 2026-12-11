"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, WHATSAPP_URL } from "@/lib/site";
import { BrandIcon } from "@/components/portfolio/brand-icon";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("#inicio");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.querySelector(link.href)).filter(Boolean) as Element[];
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.2, 0.6] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-pf-line/70 bg-pf-bg/82 backdrop-blur-xl" : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#inicio"
          onClick={() => setOpen(false)}
          className="font-display text-[15px] font-semibold tracking-tight text-pf-content"
        >
          <span className="text-pf-accent">/</span> Alex Alan Nunes
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative text-sm transition-colors duration-200 hover:text-pf-content ${
                active === link.href ? "text-pf-content" : "text-pf-muted"
              }`}
            >
              {link.label}
              <span className={`absolute -bottom-1.5 left-0 h-px bg-pf-accent transition-all duration-300 ${active === link.href ? "w-full" : "w-0"}`} />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => window.gtag?.("event", "click_whatsapp", { location: "header" })}
            className="group inline-flex items-center gap-2 rounded-full bg-pf-accent-strong px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:bg-pf-accent-deep hover:shadow-[0_10px_30px_-10px_rgba(75,107,255,0.8)]"
          >
            <BrandIcon name="whatsapp" className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
            Vamos conversar
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-pf-line text-pf-content transition-colors hover:bg-pf-surface md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={`overflow-hidden border-t border-pf-line bg-pf-bg/95 backdrop-blur-xl transition-all duration-300 md:hidden ${
          open ? "max-h-[28rem]" : "max-h-0 border-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4" aria-label="Menu mobile">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`rounded-lg px-3 py-3 text-base transition-colors hover:bg-pf-surface hover:text-pf-content ${
                active === link.href ? "text-pf-content" : "text-pf-muted"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              setOpen(false);
              window.gtag?.("event", "click_whatsapp", { location: "menu" });
            }}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-pf-accent-strong px-5 py-3 text-sm font-medium text-white"
          >
            <BrandIcon name="whatsapp" className="h-4 w-4" />
            Vamos conversar
          </a>
        </nav>
      </div>
    </header>
  );
}
