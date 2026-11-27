"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { CONTACT, NAV_ITEMS } from "../content";
import { SmoothLink } from "./smooth-link";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.querySelector(item.href)
    ).filter((section): section is Element => section !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "border-[#e5e5e7] bg-[#f5f5f7]/90 backdrop-blur-xl"
          : "border-[#f5f5f7] bg-[#f5f5f7]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <SmoothLink
          href="#inicio"
          onClick={() => setOpen(false)}
          className="font-display text-[15px] font-semibold text-[#1d1d1f]"
        >
          A<span className="text-[#0066cc]">.</span> Alex Alan Nunes
        </SmoothLink>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Seções da página">
          {NAV_ITEMS.map((item) => (
            <SmoothLink
              key={item.href}
              href={item.href}
              className={`text-[13px] transition-colors duration-200 hover:text-[#1d1d1f] ${
                active === item.href ? "text-[#1d1d1f]" : "text-[#6e6e73]"
              }`}
              aria-current={active === item.href ? "location" : undefined}
            >
              {item.label}
            </SmoothLink>
          ))}
        </nav>

        <a
          href={`mailto:${CONTACT.email}`}
          className="hidden items-center gap-1.5 text-[13px] font-medium text-[#0066cc] transition-colors hover:text-[#004f9e] lg:inline-flex"
        >
          Contato
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="navegacao-mobile"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d2d2d7] text-[#1d1d1f] transition-colors hover:bg-white lg:hidden"
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {open ? (
        <nav
          id="navegacao-mobile"
          aria-label="Seções da página no menu mobile"
          className="border-t border-[#e5e5e7] bg-[#f5f5f7] px-5 py-4 lg:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col">
            {NAV_ITEMS.map((item) => (
              <SmoothLink
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-3 text-sm text-[#1d1d1f] transition-colors hover:bg-white"
              >
                {item.label}
              </SmoothLink>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
