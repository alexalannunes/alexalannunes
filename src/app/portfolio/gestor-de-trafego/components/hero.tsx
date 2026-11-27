import { ArrowDown, ArrowUpRight } from "lucide-react";
import { FadeUp, Stagger, StaggerItem } from "@/components/animations";
import { HERO_STATS } from "../content";
import { Eyebrow } from "./section";
import { SmoothLink } from "./smooth-link";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,102,204,0.07),transparent_65%)]"
      />

      <div className="relative mx-auto max-w-6xl">
        <FadeUp>
          <Eyebrow>Portfólio Profissional · Performance Marketing</Eyebrow>
        </FadeUp>

        <FadeUp delay={0.06}>
          <h1 className="mt-8 font-display text-[clamp(3.25rem,9vw,7.5rem)] font-semibold leading-[0.94] text-[#1d1d1f]">
            Alex Alan Nunes
          </h1>
        </FadeUp>

        <FadeUp delay={0.12}>
          <p className="mt-8 max-w-4xl font-display text-[clamp(1.5rem,3.4vw,2.75rem)] font-medium leading-[1.15] text-[#1d1d1f] text-balance">
            Aquisição de clientes, performance e tecnologia aplicadas a
            operações digitais.
          </p>
        </FadeUp>

        <FadeUp delay={0.18}>
          <p className="mt-7 max-w-2xl text-base leading-[1.75] text-[#6e6e73] sm:text-lg">
            Atuação prática em Meta Ads e Google Ads, com foco em aquisição,
            análise de métricas, estruturação de funis, rastreamento de
            conversões e automação comercial. Minha experiência em desenvolvimento
            web complementa essa atuação, permitindo analisar a jornada entre o
            anúncio e a conversão.
          </p>
        </FadeUp>

        <Stagger className="mt-14 grid grid-cols-1 gap-y-9 border-y border-[#d2d2d7] py-10 sm:grid-cols-3 sm:gap-y-0">
          {HERO_STATS.map((stat) => (
            <StaggerItem
              key={stat.label}
              className="sm:border-l sm:border-[#d2d2d7] sm:pl-8 sm:first:border-l-0 sm:first:pl-0"
            >
              <p className="font-display text-[clamp(2.75rem,5vw,4rem)] font-semibold leading-none text-[#1d1d1f]">
                {stat.value}
              </p>
              <p className="mt-4 text-sm font-medium text-[#1d1d1f]">
                {stat.label}
              </p>
              <p className="mt-1 text-sm leading-snug text-[#6e6e73]">
                {stat.detail}
              </p>
            </StaggerItem>
          ))}
        </Stagger>

        <FadeUp delay={0.3}>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <SmoothLink
              href="#resultados"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#0066cc] px-7 py-3.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#0055aa] hover:shadow-[0_12px_28px_-14px_rgba(0,102,204,0.9)]"
            >
              Ver resultados
              <ArrowDown
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </SmoothLink>
            <SmoothLink
              href="#experiencia"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#d2d2d7] px-7 py-3.5 text-sm font-medium text-[#1d1d1f] transition-all duration-200 hover:border-[#0066cc] hover:text-[#0066cc]"
            >
              Conhecer minha experiência
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </SmoothLink>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
