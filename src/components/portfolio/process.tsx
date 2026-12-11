"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STEPS = [
  {
    number: "01",
    title: "Conversa inicial",
    description:
      "Entendo o negócio, o objetivo e o que precisa ser resolvido. Sem compromisso, sem enrolação.",
  },
  {
    number: "02",
    title: "Planejamento",
    description:
      "Defino a melhor abordagem e apresento uma proposta clara: o que será feito, como e em quanto tempo.",
  },
  {
    number: "03",
    title: "Desenvolvimento",
    description:
      "Executo a solução com acompanhamento e comunicação direta. Você sabe o que está acontecendo em cada etapa.",
  },
  {
    number: "04",
    title: "Entrega e evolução",
    description:
      "Entrego o projeto pronto para funcionar e, quando necessário, continuo acompanhando sua evolução.",
  },
] as const;

export function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;
      gsap.from(".process-step", {
        immediateRender: false,
        y: 36, autoAlpha: 0, duration: 0.75, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: ".process-grid", start: "top 78%", once: true },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="processo" className="relative overflow-hidden border-b border-pf-line px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="process-label mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-pf-accent">
            Como funciona
          </p>
          <h2 className="process-heading font-display text-balance text-3xl font-semibold leading-[1.08] tracking-tight text-pf-content sm:text-4xl lg:text-[3.1rem]">
            Do primeiro contato à solução no ar.
          </h2>
          <p className="process-lead mt-5 text-base leading-relaxed text-pf-muted sm:text-lg">
            Um processo simples, com comunicação direta e sem surpresas no caminho.
          </p>
        </div>

        <div className="process-grid relative mt-14">
          <div aria-hidden="true" className="absolute left-0 right-0 top-[2.1rem] hidden h-px bg-pf-line lg:block">
            <div className="process-line-fill h-full w-full bg-gradient-to-r from-pf-accent/70 via-pf-accent/30 to-transparent" />
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((step) => (
              <div key={step.number} className="process-step group relative">
                <div className="relative mb-6 flex items-center gap-4 lg:mb-8">
                  <span className="relative z-10 inline-flex h-[4.2rem] w-[4.2rem] items-center justify-center rounded-full border border-pf-line bg-pf-bg font-display text-sm font-semibold tracking-[0.12em] text-pf-accent transition-all duration-300 group-hover:border-pf-accent/60 group-hover:bg-pf-accent/10">
                    {step.number}
                  </span>
                  <span aria-hidden="true" className="h-px flex-1 bg-pf-line lg:hidden" />
                </div>
                <h3 className="font-display text-xl font-semibold tracking-tight text-pf-content">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-pf-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
