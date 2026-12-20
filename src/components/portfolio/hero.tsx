"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { WhatsAppCta } from "@/components/portfolio/links";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PATHS = [
  { label: "Criar meu site", href: "#servicos", hint: "Presença digital que passa confiança" },
  { label: "Desenvolver uma solução digital", href: "#servicos", hint: "Sistemas e ferramentas sob medida" },
  { label: "Atrair mais clientes", href: "#servicos", hint: "SEO e campanhas para gerar demanda" },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out", clearProps: "transform" } });

      tl.from(".hero-eyebrow", { y: 18, duration: 0.8 })
        .from(".hero-line", { yPercent: 100, duration: 1, stagger: 0.12 }, "-=0.4")
        .from(".hero-sub", { y: 20, duration: 0.8 }, "-=0.55")
        .from(".hero-cta", { y: 16, duration: 0.7, stagger: 0.1 }, "-=0.5")
        .from(".hero-proof", { y: 14, duration: 0.6, stagger: 0.08 }, "-=0.45")
        .from(".hero-visual", { y: 24, scale: 0.985, duration: 1.1, ease: "power2.out" }, 0.15)
        .from(".hero-path", { y: 18, duration: 0.7, stagger: 0.08 }, "-=0.6");

      gsap.to(".hero-photo", {
        yPercent: -10,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-parallax-slow", {
        yPercent: 14,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-content-parallax", {
        yPercent: 5,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="inicio" className="relative min-h-[100svh] overflow-hidden border-b border-pf-line px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:pb-20 lg:pt-36">
      {/* background grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_30%,black,transparent)]" />
      <div aria-hidden="true" className="hero-parallax-slow pointer-events-none absolute -top-24 right-[-10%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(75,107,255,0.28),transparent_68%)] blur-3xl" />
      <div aria-hidden="true" className="hero-parallax-slow pointer-events-none absolute bottom-0 left-[-8%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(75,107,255,0.14),transparent_70%)] blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-end gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <div className="hero-content-parallax">
          <p className="hero-eyebrow mb-7 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-pf-muted">
            <span className="inline-block h-px w-8 bg-pf-accent" />
            Alex Alan Nunes · Soluções digitais
          </p>

          <h1 className="font-display text-[2.6rem] font-semibold leading-[0.96] tracking-[-0.035em] text-pf-content sm:text-6xl lg:text-[5.1rem]">
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="hero-line block">Seu próximo</span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="hero-line block">
                passo digital{" "}
                <span className="bg-gradient-to-r from-pf-accent via-[#8ea5ff] to-[#c7d2ff] bg-clip-text text-transparent">
                  começa aqui.
                </span>
              </span>
            </span>
          </h1>

          <p className="hero-sub mt-7 max-w-xl text-lg leading-relaxed text-pf-muted sm:text-[1.2rem]">
            Sites, sistemas e estratégias digitais para empresas que querem
            crescer, conquistar clientes e aproveitar melhor as oportunidades da
            internet.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="hero-cta">
              <WhatsAppCta location="hero" label="Vamos conversar" />
            </div>
            <a
              href="#servicos"
              className="hero-cta group inline-flex items-center justify-center gap-2 rounded-full border border-pf-line px-6 py-3 text-sm font-medium text-pf-content transition-all duration-300 hover:border-pf-accent hover:text-pf-accent"
            >
              Conheça meus serviços
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </div>

          <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-pf-line pt-7">
            {[
              { value: "9+", label: "Anos de experiência" },
              { value: "Direto", label: "Atendimento comigo" },
              { value: "Foco", label: "Em performance e resultado" },
            ].map((item) => (
              <div key={item.label} className="hero-proof">
                <dt className="font-display text-xl font-semibold text-pf-content sm:text-2xl">{item.value}</dt>
                <dd className="mt-1.5 text-[11px] leading-snug tracking-wide text-pf-muted sm:text-xs">{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-visual relative">
          <div className="hero-visual-inner relative mx-auto aspect-[4/5] w-full max-w-[520px]">
            {/* frame */}
            <div aria-hidden="true" className="absolute inset-0 rounded-[2rem] border border-pf-line/70 bg-gradient-to-b from-pf-surface/60 to-pf-bg/40" />
            <div aria-hidden="true" className="absolute -inset-px rounded-[2rem] bg-[radial-gradient(ellipse_at_top,rgba(75,107,255,0.18),transparent_55%)]" />

            {/* orbital rings behind photo */}
            <div aria-hidden="true" className="absolute left-1/2 top-[46%] h-[82%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-pf-line/60" />
            <div aria-hidden="true" className="absolute left-1/2 top-[46%] h-[58%] w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-pf-accent/20" />
            <div aria-hidden="true" className="absolute left-1/2 top-[46%] h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(75,107,255,0.28),transparent_72%)]" />

            {/* connection lines */}
            <svg aria-hidden="true" className="absolute inset-0 h-full w-full" viewBox="0 0 400 500" fill="none">
              <path d="M70 140 C 140 150, 170 210, 200 245" stroke="rgba(75,107,255,0.28)" strokeWidth="1" />
              <path d="M330 165 C 280 185, 240 215, 205 245" stroke="rgba(75,107,255,0.28)" strokeWidth="1" />
              <path d="M105 390 C 140 340, 170 295, 200 255" stroke="rgba(75,107,255,0.2)" strokeWidth="1" />
              <path d="M305 400 C 270 340, 235 295, 205 255" stroke="rgba(75,107,255,0.2)" strokeWidth="1" />
              <circle cx="70" cy="140" r="3" fill="rgba(75,107,255,0.7)" />
              <circle cx="330" cy="165" r="2.5" fill="rgba(155,176,255,0.9)" />
              <circle cx="105" cy="390" r="2.5" fill="rgba(155,176,255,0.9)" />
              <circle cx="305" cy="400" r="3" fill="rgba(75,107,255,0.7)" />
            </svg>

            {/* photo */}
            <div className="hero-photo absolute inset-x-0 bottom-0 top-6 flex items-end justify-center px-4 sm:px-6">
              <Image
                src="/alexalannunes-bg-transparent.png"
                alt="Alex Alan Nunes, profissional de soluções digitais"
                width={640}
                height={640}
                priority
                sizes="(max-width: 640px) 86vw, (max-width: 1024px) 420px, 480px"
                className="h-full w-auto max-w-full select-none object-contain object-bottom drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)]"
              />
            </div>

            {/* top label */}
            <div className="absolute right-5 top-5 flex items-center gap-2 rounded-full border border-pf-line/80 bg-pf-bg/70 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-pf-muted backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Disponível para projetos
            </div>

            {/* floating label cards */}
            <div className="absolute left-4 top-[20%] rounded-xl border border-pf-line bg-pf-bg/80 px-4 py-3 backdrop-blur-md sm:left-5">
              <p className="text-[10px] uppercase tracking-[0.16em] text-pf-muted">Entrega</p>
              <p className="mt-1 font-display text-sm font-semibold text-pf-content">Site + estratégia</p>
            </div>
            <div className="absolute bottom-[16%] right-4 rounded-xl border border-pf-line bg-pf-bg/80 px-4 py-3 backdrop-blur-md sm:right-5">
              <p className="text-[10px] uppercase tracking-[0.16em] text-pf-muted">Objetivo</p>
              <p className="mt-1 font-display text-sm font-semibold text-pf-content">Mais clientes</p>
            </div>
          </div>

          {/* name caption under photo */}
          <div className="mx-auto mt-5 flex max-w-[520px] items-center justify-between gap-4 border-t border-pf-line pt-4">
            <div>
              <p className="font-display text-sm font-semibold text-pf-content">Alex Alan Nunes</p>
              <p className="mt-0.5 text-xs text-pf-muted">Desenvolvedor & estrategista digital</p>
            </div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-pf-muted">Brasil</span>
          </div>
        </div>
      </div>

      {/* paths */}
      <div className="relative mx-auto mt-14 max-w-6xl border-t border-pf-line pt-6">
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-pf-muted">Por onde você quer começar?</p>
        <div className="grid gap-3 md:grid-cols-3">
          {PATHS.map((path) => (
            <a
              key={path.label}
              href={path.href}
              className="hero-path group flex items-start justify-between gap-4 rounded-xl border border-pf-line/70 bg-pf-surface/20 px-5 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-pf-accent/60 hover:bg-pf-surface/50"
            >
              <div>
                <p className="font-display text-base font-semibold text-pf-content">{path.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-pf-muted">{path.hint}</p>
              </div>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-pf-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-pf-accent" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
