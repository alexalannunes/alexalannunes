"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PILLARS = [
  "Desenvolvimento web",
  "Sistemas e aplicações",
  "Performance e experiência",
  "SEO e presença digital",
  "Tráfego pago",
];

export function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;
      gsap.from(".about-heading-line", {
        immediateRender: false,
        yPercent: 110, autoAlpha: 0, duration: 1, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
      });
      gsap.from(".about-pillar", {
        immediateRender: false,
        y: 20, autoAlpha: 0, duration: 0.6, stagger: 0.06, ease: "power3.out",
        scrollTrigger: { trigger: ".about-pillars", start: "top 85%", once: true },
      });
      gsap.to(".about-parallax", {
        yPercent: -14, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="sobre" className="relative overflow-hidden border-b border-pf-line px-5 py-24 sm:px-8 lg:py-32">
      <div aria-hidden="true" className="about-parallax pointer-events-none absolute right-[8%] top-16 font-display text-[18vw] font-semibold leading-none tracking-tighter text-white/[0.018]">
        9+
      </div>

      <div className="mx-auto max-w-6xl">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="about-label mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-pf-accent">
              Sobre mim
            </p>
            <h2 className="font-display text-balance text-3xl font-semibold leading-[1.08] tracking-tight text-pf-content sm:text-4xl lg:text-[3.2rem]">
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="about-heading-line block">Experiência técnica.</span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="about-heading-line block text-pf-muted">Visão de negócio.</span>
              </span>
            </h2>

            <div className="about-body-wrap mt-8 space-y-5">
              <p className="about-body text-base leading-relaxed text-pf-muted sm:text-lg">
                Sou Alex Alan Nunes, desenvolvedor web com mais de 9 anos de
                experiência. Já construí interfaces, aplicações e sistemas que
                precisam funcionar bem de verdade — com desempenho, clareza e
                espaço para crescer.
              </p>
              <p className="about-body text-base leading-relaxed text-pf-muted sm:text-lg">
                Além do desenvolvimento, também atuo com marketing digital e
                tráfego pago. Isso me permite conectar a parte técnica com o que
                realmente importa para o negócio: ser encontrado, gerar confiança
                e trazer oportunidades.
              </p>
              <p className="about-body text-base font-medium leading-relaxed text-pf-content sm:text-lg">
                Não entrego apenas uma página ou uma ferramenta. Entendo o
                problema, identifico o que precisa ser feito e construo a solução.
              </p>
            </div>

            <ul className="about-pillars mt-9 flex flex-wrap gap-2.5">
              {PILLARS.map((pillar) => (
                <li
                  key={pillar}
                  className="about-pillar rounded-full border border-pf-line bg-pf-surface/40 px-4 py-2 text-xs font-medium tracking-wide text-pf-muted"
                >
                  {pillar}
                </li>
              ))}
            </ul>
          </div>

          <div className="about-aside relative">
            <div className="relative overflow-hidden rounded-3xl border border-pf-line bg-gradient-to-b from-pf-surface/70 to-pf-bg p-8 sm:p-10">
              <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(75,107,255,0.25),transparent_70%)] blur-2xl" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-pf-muted">Como eu trabalho</p>

              <div className="mt-8 space-y-8">
                {[
                  {
                    title: "Clareza antes de código",
                    text: "Antes de construir, entendo o objetivo do negócio e o que realmente precisa ser resolvido.",
                  },
                  {
                    title: "Execução com padrão alto",
                    text: "Desenvolvimento cuidadoso, com atenção a desempenho, experiência e manutenção.",
                  },
                  {
                    title: "Visão de ponta a ponta",
                    text: "Do site à captação de clientes, as peças precisam trabalhar juntas.",
                  },
                ].map((item, i) => (
                  <div key={item.title} className="flex gap-5">
                    <span className="font-display text-sm font-semibold text-pf-accent">0{i + 1}</span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-pf-content">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-pf-muted">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 border-t border-pf-line pt-6">
                <p className="font-display text-2xl font-semibold tracking-tight text-pf-content">
                  Um parceiro técnico
                  <span className="text-pf-muted"> para o seu negócio.</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
