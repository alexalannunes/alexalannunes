"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;
      gsap.from(".manifesto-aside", {
        immediateRender: false,
        y: 24,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".manifesto-aside-wrap", start: "top 82%", once: true },
      });
      gsap.to(".manifesto-glow", {
        yPercent: -20,
        xPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative overflow-hidden border-b border-pf-line px-5 py-24 sm:px-8 lg:py-36">
      <div aria-hidden="true" className="manifesto-glow pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(75,107,255,0.18),transparent_68%)] blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-pf-accent/40 to-transparent" />

      <div className="relative mx-auto max-w-6xl">
        <p className="manifesto-aside mb-8 text-xs font-semibold uppercase tracking-[0.2em] text-pf-accent">
          Posicionamento
        </p>

        <h2 className="max-w-5xl font-display text-[2rem] font-semibold leading-[1.06] tracking-[-0.03em] text-pf-content sm:text-5xl lg:text-[4.2rem]">
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="manifesto-line block">A tecnologia precisa</span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="manifesto-line block">trabalhar para o seu negócio.</span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="manifesto-line block text-pf-muted">Não o contrário.</span>
          </span>
        </h2>

        <div className="manifesto-aside-wrap mt-12 grid gap-8 border-t border-pf-line pt-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <p className="manifesto-aside max-w-md text-base leading-relaxed text-pf-muted sm:text-lg">
            Uma presença digital eficiente envolve mais do que simplesmente
            colocar uma empresa na internet.
          </p>
          <p className="manifesto-aside max-w-md text-base leading-relaxed text-pf-muted sm:text-lg">
            Site, experiência, posicionamento, aquisição de clientes e
            ferramentas precisam trabalhar em conjunto. Quando isso acontece, o
            digital deixa de ser custo e passa a abrir portas.
          </p>
        </div>
      </div>
    </section>
  );
}
