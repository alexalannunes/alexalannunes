"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Mail } from "lucide-react";
import { WhatsAppCta } from "@/components/portfolio/links";
import { SOCIAL_LINKS } from "@/lib/site";
import { BrandIcon } from "@/components/portfolio/brand-icon";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PROJECT_TYPES = [
  { id: "site", label: "Site profissional", message: "Oi Alex, vim pelo site e quero conversar sobre a criação de um site profissional." },
  { id: "landing", label: "Landing page", message: "Oi Alex, vim pelo site e quero conversar sobre uma landing page." },
  { id: "sistema", label: "Sistema / aplicação", message: "Oi Alex, vim pelo site e quero conversar sobre o desenvolvimento de um sistema/aplicação." },
  { id: "trafego", label: "Tráfego pago", message: "Oi Alex, vim pelo site e quero conversar sobre tráfego pago para o meu negócio." },
  { id: "outro", label: "Outro projeto", message: "Oi Alex, vim pelo site e quero conversar sobre um projeto digital." },
] as const;

export function Contact() {
  const root = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<string | null>(null);

  const selectedType = PROJECT_TYPES.find((t) => t.id === selected);
  const waHref = selectedType
    ? `https://wa.me/5588982217760?text=${encodeURIComponent(selectedType.message)}`
    : undefined;

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;
      gsap.from(".contact-chip", {
        immediateRender: false,
        y: 18, autoAlpha: 0, duration: 0.55, stagger: 0.05, ease: "power3.out",
        scrollTrigger: { trigger: ".contact-chips", start: "top 85%", once: true },
      });
      gsap.to(".contact-glow", {
        yPercent: -18, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="contato" className="relative overflow-hidden px-5 py-24 sm:px-8 lg:py-32">
      <div aria-hidden="true" className="contact-glow pointer-events-none absolute left-1/2 top-0 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(75,107,255,0.2),transparent_66%)] blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-16">
          <div>
            <p className="contact-label mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-pf-accent">
              Contato
            </p>
            <h2 className="contact-heading font-display max-w-2xl text-balance text-3xl font-semibold leading-[1.08] tracking-tight text-pf-content sm:text-4xl lg:text-[3.4rem]">
              Tem um projeto em mente?
              <span className="block text-pf-muted">Vamos tirar do papel.</span>
            </h2>
            <p className="contact-lead mt-6 max-w-xl text-base leading-relaxed text-pf-muted sm:text-lg">
              Me conte o que você precisa. Seja um site, um sistema, uma landing
              page ou uma estratégia para atrair clientes, vamos conversar sobre
              a melhor solução para o seu negócio.
            </p>

            <div className="contact-actions mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="contact-cta">
                <WhatsAppCta
                  location="contato"
                  label="Conversar pelo WhatsApp"
                  href={waHref}
                  className="w-full sm:w-auto"
                />
              </div>
              <a
                href="mailto:alexalannunes@gmail.com"
                onClick={() =>
                  window.gtag?.("event", "click_email", { location: "contato" })
                }
                className="contact-cta group inline-flex w-full items-center justify-center gap-2 rounded-full border border-pf-line px-6 py-3 text-sm font-medium text-pf-content transition-all duration-300 hover:border-pf-accent hover:text-pf-accent sm:w-auto"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Enviar um e-mail
              </a>
            </div>

            <ul className="mt-12 flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.icon}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    onClick={() =>
                      window.gtag?.("event", "click_social", { network: social.icon })
                    }
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-pf-line text-pf-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-pf-accent hover:text-pf-accent"
                  >
                    <BrandIcon name={social.icon} className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-pf-line bg-pf-surface/25 p-7 sm:p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-pf-muted">
              O que você precisa?
            </p>
            <p className="mt-3 text-sm leading-relaxed text-pf-muted">
              Selecione uma opção para começar a conversa com o contexto certo.
            </p>

            <div className="contact-chips mt-6 flex flex-wrap gap-2.5">
              {PROJECT_TYPES.map((type) => {
                const active = selected === type.id;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setSelected(active ? null : type.id)}
                    aria-pressed={active}
                    className={`contact-chip rounded-full border px-4 py-2.5 text-sm transition-all duration-300 ${
                      active
                        ? "border-pf-accent bg-pf-accent/15 text-pf-content shadow-[0_0_0_1px_rgba(75,107,255,0.25)]"
                        : "border-pf-line bg-transparent text-pf-muted hover:border-pf-accent/50 hover:text-pf-content"
                    }`}
                  >
                    {type.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 border-t border-pf-line pt-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-pf-content">
                    {selectedType ? selectedType.label : "Ainda não decidiu?"}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-pf-muted">
                    {selectedType
                      ? "Clique no botão ao lado e a mensagem já vai pronta no WhatsApp."
                      : "Sem problema. Me chama e a gente descobre juntos o melhor caminho."}
                  </p>
                </div>
                <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-pf-line text-pf-muted">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
