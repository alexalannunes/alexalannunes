"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Globe, Megaphone, PanelsTopLeft, Search } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { WhatsAppCta } from "@/components/portfolio/links";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Service = {
  id: string;
  number: string;
  icon: typeof Globe;
  label: string;
  title: string;
  description: string;
  outcome: string;
  cta: string;
  whatsappMessage: string;
};

const SERVICES: Service[] = [
  {
    id: "sites",
    number: "01",
    icon: Globe,
    label: "Sites profissionais",
    title: "Um site que passa confiança e gera contato.",
    description:
      "Crio sites institucionais e comerciais com visual profissional, navegação clara e foco em resultado. Seu cliente entende o que você faz e sabe como falar com você.",
    outcome: "Credibilidade para o seu negócio na internet.",
    cta: "Quero um site profissional",
    whatsappMessage: "Oi Alex, vim pelo site e quero conversar sobre a criação de um site profissional.",
  },
  {
    id: "webapps",
    number: "02",
    icon: PanelsTopLeft,
    label: "Webapps e sistemas",
    title: "Uma solução digital feita para o seu jeito de trabalhar.",
    description:
      "Desenvolvo aplicações web, painéis e ferramentas sob medida para organizar processos, facilitar rotinas e dar mais controle ao seu negócio.",
    outcome: "Mais organização e eficiência no dia a dia.",
    cta: "Quero desenvolver uma solução",
    whatsappMessage: "Oi Alex, vim pelo site e quero conversar sobre o desenvolvimento de um webapp/sistema.",
  },
  {
    id: "campanhas",
    number: "03",
    icon: Megaphone,
    label: "Campanhas de tráfego",
    title: "Suas ofertas na frente de quem pode comprar.",
    description:
      "Estruturo campanhas no Meta Ads e Google Ads com foco em atrair pessoas com potencial real de contato. Do anúncio ao destino, tudo precisa fazer sentido.",
    outcome: "Mais oportunidades chegando até você.",
    cta: "Quero atrair mais clientes",
    whatsappMessage: "Oi Alex, vim pelo site e quero conversar sobre campanhas de tráfego pago.",
  },
  {
    id: "google",
    number: "04",
    icon: Search,
    label: "Posicionamento no Google",
    title: "Seja encontrado quando alguém procurar pelo seu serviço.",
    description:
      "Organizo seu site e sua presença digital para o Google entender seu negócio. Assim você aumenta as chances de aparecer nas buscas certas.",
    outcome: "Mais visibilidade para quem já está procurando.",
    cta: "Quero aparecer no Google",
    whatsappMessage: "Oi Alex, vim pelo site e quero conversar sobre posicionamento no Google/SEO.",
  },
];

function BrowserDots() {
  return (
    <div className="flex items-center gap-1.5">
      <span className="h-2 w-2 rounded-full bg-white/15" />
      <span className="h-2 w-2 rounded-full bg-white/15" />
      <span className="h-2 w-2 rounded-full bg-white/15" />
    </div>
  );
}

function SiteMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[620px] px-2 pb-10 pt-2 sm:px-0 sm:pb-8">
      <div className="relative [perspective:1400px]">
        <div className="mockup-float relative transition-transform duration-500 [transform:rotateY(-12deg)_rotateX(6deg)] sm:[transform:rotateY(-14deg)_rotateX(7deg)_rotateZ(-1deg)] sm:hover:[transform:rotateY(-10deg)_rotateX(5deg)_rotateZ(-0.5deg)_translateY(-6px)]">
          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#121316] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.75)] sm:rounded-2xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#17181c] px-3 py-2.5 sm:px-4 sm:py-3">
              <BrowserDots />
              <div className="rounded-md bg-white/[0.05] px-2.5 py-1 text-[9px] text-pf-muted sm:px-3 sm:text-[10px]">seunegocio.com.br</div>
              <div className="hidden w-10 sm:block" />
            </div>
            <div className="grid grid-cols-[1.1fr_0.9fr] gap-3 p-4 sm:gap-4 sm:p-6">
              <div>
                <div className="mb-2 inline-flex rounded-full bg-pf-accent/15 px-2 py-1 text-[8px] font-semibold uppercase tracking-[0.16em] text-pf-accent sm:mb-3 sm:px-2.5 sm:text-[9px]">Seu negócio</div>
                <div className="space-y-1.5 sm:space-y-2">
                  <div className="h-2.5 w-[92%] rounded-full bg-white/85 sm:h-3" />
                  <div className="h-2.5 w-[72%] rounded-full bg-white/85 sm:h-3" />
                  <div className="h-2.5 w-[55%] rounded-full bg-pf-accent/70 sm:h-3" />
                </div>
                <div className="mt-3 space-y-1.5 sm:mt-4">
                  <div className="h-1.5 w-full rounded-full bg-white/10" />
                  <div className="h-1.5 w-[88%] rounded-full bg-white/10" />
                  <div className="hidden h-1.5 w-[76%] rounded-full bg-white/10 sm:block" />
                </div>
                <div className="mt-4 inline-flex rounded-full bg-pf-accent px-3 py-2 text-[9px] font-semibold text-white sm:mt-5 sm:px-4 sm:text-[10px]">Falar no WhatsApp</div>
              </div>
              <div className="relative min-h-[120px] overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-pf-accent/25 via-[#1a1d2a] to-[#111216] sm:min-h-[160px] sm:rounded-xl">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(75,107,255,0.35),transparent_60%)]" />
                <div className="absolute bottom-2 left-2 right-2 space-y-2 sm:bottom-3 sm:left-3 sm:right-3">
                  <div className="rounded-lg border border-white/10 bg-black/25 p-2 backdrop-blur-sm sm:p-2.5">
                    <div className="h-1.5 w-8 rounded-full bg-pf-accent/60 sm:w-10" />
                    <div className="mt-2 h-1.5 w-16 rounded-full bg-white/70 sm:h-2 sm:w-20" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* mobile */}
        <div className="absolute -bottom-6 right-0 w-[30%] min-w-[92px] max-w-[150px] [transform:rotateY(-14deg)_rotateX(8deg)_translateZ(30px)] transition-transform duration-500 sm:-right-4 sm:-bottom-8 sm:w-[30%] sm:min-w-0 sm:hover:[transform:rotateY(-10deg)_rotateX(5deg)_translateZ(50px)_translateY(-6px)]">
          <div className="overflow-hidden rounded-[1.2rem] border border-white/15 bg-[#121316] p-1.5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] sm:rounded-[1.6rem] sm:p-2">
            <div className="mx-auto mb-1.5 h-1 w-8 rounded-full bg-white/15 sm:mb-2 sm:w-10" />
            <div className="overflow-hidden rounded-[0.9rem] border border-white/10 bg-[#0f1013] sm:rounded-[1.1rem]">
              <div className="bg-gradient-to-b from-pf-accent/25 to-transparent p-2.5 pb-3 sm:p-3 sm:pb-4">
                <div className="h-1.5 w-8 rounded-full bg-pf-accent/70 sm:w-10" />
                <div className="mt-2.5 h-1.5 w-[90%] rounded-full bg-white/80 sm:mt-3 sm:h-2" />
                <div className="mt-1.5 h-1.5 w-[65%] rounded-full bg-white/80 sm:h-2" />
                <div className="mt-3 rounded-full bg-pf-accent px-2 py-1.5 text-center text-[7px] font-semibold text-white sm:mt-4 sm:py-2 sm:text-[8px]">WhatsApp</div>
              </div>
              <div className="space-y-1.5 p-2 sm:space-y-2 sm:p-3">
                <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] p-1.5 sm:p-2">
                  <div className="h-5 w-5 rounded-md bg-pf-accent/20 sm:h-6 sm:w-6" />
                  <div className="flex-1 space-y-1">
                    <div className="h-1.5 w-10 rounded-full bg-white/40 sm:w-14" />
                    <div className="h-1 w-8 rounded-full bg-white/10 sm:w-10" />
                  </div>
                </div>
                <div className="hidden items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] p-2 sm:flex">
                  <div className="h-6 w-6 rounded-md bg-pf-accent/20" />
                  <div className="flex-1 space-y-1">
                    <div className="h-1.5 w-12 rounded-full bg-white/40" />
                    <div className="h-1 w-8 rounded-full bg-white/10" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function WebappMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[620px] px-2 pb-8 pt-2 sm:px-0 sm:pb-6">
      <div className="relative mx-auto flex items-end justify-center gap-3 [perspective:1400px] sm:gap-6">
        <div className="w-[46%] max-w-[210px] [transform:rotateY(14deg)_rotateX(6deg)_rotateZ(1deg)] transition-transform duration-500 sm:w-[42%] sm:[transform:rotateY(16deg)_rotateX(6deg)_rotateZ(2deg)] sm:hover:[transform:rotateY(10deg)_rotateX(4deg)_rotateZ(1deg)_translateY(-8px)]">
          <div className="overflow-hidden rounded-[1.6rem] border border-white/15 bg-[#121316] p-2 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.8)] sm:rounded-[2rem] sm:p-2.5">
            <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-white/15 sm:w-12" />
            <div className="overflow-hidden rounded-[1.2rem] border border-white/10 bg-[#0d0e12] sm:rounded-[1.4rem]">
              <div className="border-b border-white/10 px-3 py-3 sm:px-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="h-1.5 w-8 rounded-full bg-white/20 sm:w-10" />
                    <div className="mt-2 h-2.5 w-16 rounded-full bg-white/75 sm:w-20" />
                  </div>
                  <div className="h-7 w-7 rounded-full bg-pf-accent/25 sm:h-8 sm:w-8" />
                </div>
              </div>
              <div className="space-y-2 p-2.5 sm:space-y-2.5 sm:p-3">
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5 sm:p-3">
                    <div className="h-1.5 w-8 rounded-full bg-pf-muted/40" />
                    <div className="mt-2 h-3.5 w-10 rounded-full bg-white/80 sm:h-4 sm:w-12" />
                    <div className="mt-2 h-1 w-full rounded-full bg-pf-accent/30"><div className="h-1 w-2/3 rounded-full bg-pf-accent" /></div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5 sm:p-3">
                    <div className="h-1.5 w-8 rounded-full bg-pf-muted/40" />
                    <div className="mt-2 h-3.5 w-9 rounded-full bg-white/80 sm:h-4 sm:w-10" />
                    <div className="mt-2 h-1 w-full rounded-full bg-emerald-500/20"><div className="h-1 w-4/5 rounded-full bg-emerald-400" /></div>
                  </div>
                </div>
                {[
                  { w: "w-14 sm:w-16", c: "bg-pf-accent/30" },
                  { w: "w-16 sm:w-20", c: "bg-amber-400/25" },
                  { w: "w-12 sm:w-14", c: "bg-emerald-400/25" },
                ].map((row, i) => (
                  <div key={i} className={`flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] p-2.5 sm:gap-3 sm:p-3 ${i === 2 ? "hidden sm:flex" : ""}`}>
                    <div className={`h-7 w-7 rounded-lg ${row.c} sm:h-8 sm:w-8`} />
                    <div className="flex-1">
                      <div className={`h-1.5 ${row.w} rounded-full bg-white/55`} />
                      <div className="mt-1.5 h-1 w-10 rounded-full bg-white/10 sm:w-12" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6 w-[40%] max-w-[185px] [transform:rotateY(-12deg)_rotateX(7deg)_rotateZ(-1deg)] transition-transform duration-500 sm:mb-10 sm:w-[38%] sm:[transform:rotateY(-14deg)_rotateX(8deg)_rotateZ(-2deg)_translateZ(30px)] sm:hover:[transform:rotateY(-8deg)_rotateX(5deg)_rotateZ(-1deg)_translateZ(40px)_translateY(-8px)]">
          <div className="overflow-hidden rounded-[1.4rem] border border-white/15 bg-[#121316] p-2 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.8)] sm:rounded-[1.8rem]">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-white/15 sm:w-10" />
            <div className="overflow-hidden rounded-[1rem] border border-white/10 bg-[#0d0e12] p-3 sm:rounded-[1.2rem]">
              <div className="flex items-center justify-between">
                <div className="h-2 w-14 rounded-full bg-white/70 sm:w-16" />
                <div className="h-6 w-6 rounded-lg bg-pf-accent/25" />
              </div>
              <div className="mt-3 rounded-xl border border-pf-accent/25 bg-pf-accent/10 p-3 sm:mt-4">
                <div className="text-[8px] uppercase tracking-[0.14em] text-pf-accent sm:text-[9px]">Novo pedido</div>
                <div className="mt-2 h-2.5 w-16 rounded-full bg-white/75 sm:w-20" />
                <div className="mt-2 h-1.5 w-full rounded-full bg-white/10" />
              </div>
              <div className="mt-3 space-y-2">
                {["w-full", "w-[85%]", "w-[70%]"].map((w, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-pf-accent/60" />
                    <div className={`h-1.5 ${w} rounded-full bg-white/10`} />
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-full bg-pf-accent py-2 text-center text-[8px] font-semibold text-white">Abrir painel</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute left-[2%] top-[4%] hidden rounded-xl border border-pf-line bg-pf-bg/85 px-4 py-3 backdrop-blur-md sm:block">
        <p className="text-[10px] uppercase tracking-[0.16em] text-pf-muted">Feito sob medida</p>
        <p className="mt-1 font-display text-sm font-semibold text-pf-content">Para o seu processo</p>
      </div>
    </div>
  );
}

function CampaignMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[620px] px-2 pb-10 pt-2 sm:px-0 sm:pb-8">
      <div className="relative [perspective:1400px]">
        <div className="relative [transform:rotateY(-10deg)_rotateX(6deg)] transition-transform duration-500 sm:[transform:rotateY(-12deg)_rotateX(7deg)] sm:hover:[transform:rotateY(-8deg)_rotateX(5deg)_translateY(-6px)]">
          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#121316] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.75)] sm:rounded-2xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#17181c] px-3 py-2.5 sm:px-4 sm:py-3">
              <BrowserDots />
              <div className="text-[9px] font-medium tracking-wide text-pf-muted sm:text-[10px]">Painel de campanhas</div>
              <div className="h-2 w-2 rounded-full bg-emerald-400" />
            </div>
            <div className="p-4 sm:p-6">
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {[
                  { label: "Alcance", value: "12,4 mil", bar: "w-[72%]", color: "bg-pf-accent" },
                  { label: "Cliques", value: "1.280", bar: "w-[58%]", color: "bg-[#8ea5ff]" },
                  { label: "Mensagens", value: "86", bar: "w-[66%]", color: "bg-emerald-400" },
                ].map((m) => (
                  <div key={m.label} className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5 sm:rounded-xl sm:p-3">
                    <p className="text-[8px] uppercase tracking-[0.12em] text-pf-muted sm:text-[9px] sm:tracking-[0.14em]">{m.label}</p>
                    <p className="mt-1.5 font-display text-sm font-semibold text-pf-content sm:mt-2 sm:text-lg">{m.value}</p>
                    <div className="mt-2 h-1 w-full rounded-full bg-white/10">
                      <div className={`h-1 ${m.bar} rounded-full ${m.color}`} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 grid grid-cols-[1fr_0.9fr] gap-2 sm:mt-4 sm:gap-3">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 sm:p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-[9px] font-medium text-pf-content sm:text-[10px]">Desempenho</p>
                    <p className="text-[8px] text-emerald-400 sm:text-[9px]">+32%</p>
                  </div>
                  <div className="mt-3 flex h-16 items-end gap-1.5 sm:mt-4 sm:h-24 sm:gap-2">
                    {[28, 42, 36, 58, 46, 72, 64].map((h, i) => (
                      <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-pf-accent/25 to-pf-accent/80" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5 sm:p-3">
                  <p className="text-[8px] uppercase tracking-[0.14em] text-pf-muted sm:text-[9px]">Campanha ativa</p>
                  <div className="mt-2.5 rounded-lg border border-pf-accent/20 bg-pf-accent/10 p-2.5 sm:mt-3 sm:p-3">
                    <div className="flex items-center gap-2">
                      <div className="h-6 w-6 rounded-lg bg-pf-accent/30 sm:h-7 sm:w-7" />
                      <div>
                        <div className="h-1.5 w-12 rounded-full bg-white/70 sm:w-16" />
                        <div className="mt-1 h-1 w-8 rounded-full bg-white/20 sm:w-10" />
                      </div>
                    </div>
                    <div className="mt-2.5 h-1.5 w-full rounded-full bg-white/10 sm:mt-3" />
                    <div className="mt-1 h-1.5 w-[75%] rounded-full bg-white/10" />
                    <div className="mt-2.5 rounded-md bg-pf-accent py-1.5 text-center text-[7px] font-semibold text-white sm:mt-3 sm:text-[8px]">Saiba mais</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute -bottom-5 left-0 w-[28%] min-w-[86px] max-w-[140px] [transform:rotateY(14deg)_rotateX(8deg)_translateZ(30px)] transition-transform duration-500 sm:-left-4 sm:-bottom-6 sm:w-[30%] sm:min-w-0 sm:hover:[transform:rotateY(10deg)_rotateX(5deg)_translateZ(50px)_translateY(-6px)]">
          <div className="overflow-hidden rounded-[1.2rem] border border-white/15 bg-[#121316] p-1.5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] sm:rounded-[1.5rem] sm:p-2">
            <div className="mx-auto mb-1.5 h-1 w-8 rounded-full bg-white/15 sm:mb-2" />
            <div className="overflow-hidden rounded-[0.9rem] border border-white/10 bg-[#0f1013] sm:rounded-[1rem]">
              <div className="flex items-center gap-2 border-b border-white/10 p-2 sm:p-2.5">
                <div className="h-5 w-5 rounded-full bg-gradient-to-br from-pf-accent to-[#8ea5ff] sm:h-6 sm:w-6" />
                <div>
                  <div className="h-1.5 w-10 rounded-full bg-white/60 sm:w-12" />
                  <div className="mt-1 h-1 w-7 rounded-full bg-white/15 sm:w-8" />
                </div>
              </div>
              <div className="aspect-[4/3] bg-gradient-to-br from-pf-accent/30 via-[#1a1d2a] to-[#111216] p-2.5 sm:p-3">
                <div className="flex h-full flex-col justify-end">
                  <div className="h-1.5 w-[80%] rounded-full bg-white/70 sm:h-2" />
                  <div className="mt-1.5 h-1.5 w-[55%] rounded-full bg-white/25" />
                </div>
              </div>
              <div className="p-2 sm:p-2.5">
                <div className="rounded-md bg-pf-accent py-1.5 text-center text-[7px] font-semibold text-white sm:text-[8px]">Chamar no WhatsApp</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function GoogleMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[620px] px-2 pb-10 pt-2 sm:px-0 sm:pb-8">
      <div className="relative [perspective:1400px]">
        <div className="relative [transform:rotateY(-10deg)_rotateX(6deg)] transition-transform duration-500 sm:[transform:rotateY(-12deg)_rotateX(7deg)] sm:hover:[transform:rotateY(-8deg)_rotateX(5deg)_translateY(-6px)]">
          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#121316] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.75)] sm:rounded-2xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#17181c] px-3 py-2.5 sm:px-4 sm:py-3">
              <BrowserDots />
              <div className="flex items-center gap-2 rounded-md bg-white/[0.05] px-2.5 py-1.5 text-[9px] text-pf-muted sm:px-3 sm:text-[10px]">
                <Search className="h-3 w-3" />
                <span>serviço perto de mim</span>
              </div>
              <div className="hidden w-10 sm:block" />
            </div>
            <div className="grid grid-cols-[1.15fr_0.85fr] gap-3 p-4 sm:gap-4 sm:p-6">
              <div className="space-y-2.5 sm:space-y-3">
                <p className="text-[9px] text-pf-muted">Resultados da busca</p>
                <div className="rounded-xl border border-pf-accent/30 bg-pf-accent/[0.07] p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 rounded-full bg-pf-accent/30 sm:h-5 sm:w-5" />
                    <div className="h-1.5 w-20 rounded-full bg-white/20 sm:w-24" />
                  </div>
                  <div className="mt-2.5 h-2 w-[85%] rounded-full bg-[#8ea5ff] sm:mt-3 sm:h-2.5" />
                  <div className="mt-2 space-y-1.5">
                    <div className="h-1.5 w-full rounded-full bg-white/10" />
                    <div className="h-1.5 w-[78%] rounded-full bg-white/10" />
                  </div>
                  <div className="mt-2.5 flex items-center gap-1 sm:mt-3">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <svg key={s} className="h-2.5 w-2.5 fill-amber-400 text-amber-400" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
                    ))}
                    <span className="ml-1 text-[8px] text-pf-muted">5.0</span>
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3 opacity-60 sm:p-4">
                  <div className="h-1.5 w-16 rounded-full bg-white/15 sm:w-20" />
                  <div className="mt-2.5 h-2 w-[70%] rounded-full bg-white/20 sm:mt-3" />
                  <div className="mt-2 h-1.5 w-full rounded-full bg-white/10" />
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5 sm:p-3">
                <div className="aspect-[4/3] overflow-hidden rounded-lg bg-gradient-to-br from-pf-accent/25 via-[#1a1d2a] to-[#111216]">
                  <div className="flex h-full items-center justify-center">
                    <div className="rounded-full border border-pf-accent/30 bg-pf-accent/10 p-2.5 sm:p-3">
                      <Globe className="h-4 w-4 text-pf-accent sm:h-5 sm:w-5" />
                    </div>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="h-2 w-20 rounded-full bg-white/70 sm:w-24" />
                  <div className="mt-2 h-1.5 w-14 rounded-full bg-pf-muted/30 sm:w-16" />
                  <div className="mt-3 flex items-center gap-2">
                    <span className="inline-flex rounded-full bg-emerald-400/15 px-2 py-1 text-[7px] font-medium text-emerald-400 sm:text-[8px]">Aberto</span>
                    <span className="text-[7px] text-pf-muted sm:text-[8px]">no Google</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute -bottom-4 right-0 rounded-xl border border-pf-line bg-pf-bg/85 px-3 py-2.5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.7)] backdrop-blur-md sm:-right-4 sm:-bottom-5 sm:px-4 sm:py-3">
          <p className="text-[9px] uppercase tracking-[0.16em] text-pf-muted sm:text-[10px]">Seu negócio</p>
          <p className="mt-1 font-display text-xs font-semibold text-pf-content sm:text-sm">No topo das buscas</p>
          <div className="mt-2 flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="text-[8px] text-emerald-400 sm:text-[9px]">Visível para clientes</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const MOCKUPS: Record<string, () => JSX.Element> = {
  sites: SiteMockup,
  webapps: WebappMockup,
  campanhas: CampaignMockup,
  google: GoogleMockup,
};

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 70 : -70,
    opacity: 0,
    filter: "blur(8px)",
    scale: 0.985,
  }),
  center: {
    x: 0,
    opacity: 1,
    filter: "blur(0px)",
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -70 : 70,
    opacity: 0,
    filter: "blur(8px)",
    scale: 0.985,
  }),
};

export function Services() {
  const root = useRef<HTMLElement>(null);
  const [[selected, direction], setSelected] = useState<[number, number]>([0, 0]);
  const reduceMotion = useReducedMotion();

  const paginate = (nextDirection: number) => {
    setSelected(([prev]) => {
      const next = (prev + nextDirection + SERVICES.length) % SERVICES.length;
      return [next, nextDirection];
    });
  };

  const goTo = (index: number) => {
    setSelected(([prev]) => [index, index > prev ? 1 : -1]);
  };

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;
      gsap.to(".services-bg-glow", {
        yPercent: -18,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.to(".services-bg-mark", {
        xPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    { scope: root }
  );

  const service = SERVICES[selected];
  const Mockup = MOCKUPS[service.id];
  const Icon = service.icon;

  return (
    <section ref={root} id="servicos" className="relative overflow-hidden border-b border-pf-line px-5 py-24 sm:px-8 lg:py-32">
      <div aria-hidden="true" className="services-bg-glow pointer-events-none absolute -right-16 top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(75,107,255,0.16),transparent_68%)] blur-3xl" />
      <div aria-hidden="true" className="services-bg-mark pointer-events-none absolute -left-10 bottom-10 font-display text-[16vw] font-semibold leading-none tracking-tighter text-white/[0.018]">
        serviços
      </div>

      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-pf-accent">
              Serviços
            </p>
            <h2 className="font-display text-balance text-3xl font-semibold leading-[1.08] tracking-tight text-pf-content sm:text-4xl lg:text-[3.1rem]">
              Do primeiro site ao próximo nível do seu negócio.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-pf-muted sm:text-lg">
              Cada negócio precisa de uma solução diferente. Escolha o caminho e
              veja como eu posso ajudar.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => paginate(-1)}
              aria-label="Serviço anterior"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-pf-line text-pf-content transition-all duration-300 hover:border-pf-accent hover:bg-pf-accent/10 hover:text-pf-accent"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => paginate(1)}
              aria-label="Próximo serviço"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-pf-line text-pf-content transition-all duration-300 hover:border-pf-accent hover:bg-pf-accent/10 hover:text-pf-accent"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* tabs */}
        <div className="mt-10 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {SERVICES.map((item, i) => {
            const ItemIcon = item.icon;
            const active = i === selected;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => goTo(i)}
                aria-pressed={active}
                className={`inline-flex shrink-0 items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm transition-all duration-300 ${
                  active
                    ? "border-pf-accent bg-pf-accent/12 text-pf-content shadow-[0_0_0_1px_rgba(75,107,255,0.18)]"
                    : "border-pf-line bg-transparent text-pf-muted hover:border-pf-accent/40 hover:text-pf-content"
                }`}
              >
                <ItemIcon className="h-4 w-4" aria-hidden="true" />
                <span className="whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* stage */}
        <div className="relative mt-8">
          <div className="overflow-hidden rounded-3xl border border-pf-line bg-gradient-to-br from-pf-surface/55 to-pf-bg/40">
            <AnimatePresence initial={false} mode="wait" custom={direction}>
              <motion.div
                key={service.id}
                custom={direction}
                variants={slideVariants}
                initial={reduceMotion ? false : "enter"}
                animate="center"
                exit={reduceMotion ? { opacity: 0 } : "exit"}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="grid items-center gap-8 p-5 sm:p-8 lg:min-h-[560px] lg:grid-cols-[0.88fr_1.12fr] lg:gap-8 lg:p-10"
              >
                {/* copy */}
                <div className="order-2 lg:order-1">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-pf-line bg-pf-bg/70 text-pf-accent">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-display text-xs font-semibold tracking-[0.18em] text-pf-muted">{service.number} / 04</span>
                  </div>

                  <p className="mt-7 text-xs font-semibold uppercase tracking-[0.18em] text-pf-accent sm:mt-8">
                    {service.label}
                  </p>
                  <h3 className="mt-3 font-display text-balance text-2xl font-semibold leading-tight tracking-tight text-pf-content sm:text-3xl lg:text-[2.2rem]">
                    {service.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-pf-muted sm:mt-5 sm:text-base">
                    {service.description}
                  </p>

                  <div className="mt-6 flex items-start gap-2 border-t border-pf-line pt-5 text-sm text-pf-content sm:mt-7">
                    <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-pf-accent" aria-hidden="true" />
                    <span>{service.outcome}</span>
                  </div>

                  <div className="mt-7">
                    <WhatsAppCta
                      location={`servicos-${service.id}`}
                      label={service.cta}
                      href={`https://wa.me/5588982217760?text=${encodeURIComponent(service.whatsappMessage)}`}
                      className="w-full px-6 sm:w-auto"
                    />
                  </div>
                </div>

                {/* mockup */}
                <div className="order-1 flex items-center justify-center lg:order-2">
                  <motion.div
                    initial={reduceMotion ? false : { y: 18, opacity: 0, scale: 0.98 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full"
                  >
                    <Mockup />
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* progress / counter */}
        <div className="mt-8 flex items-center gap-5">
          <div className="flex items-center gap-2 font-display text-sm text-pf-muted">
            <span className="min-w-[1.4rem] text-pf-content">0{selected + 1}</span>
            <span className="h-px w-4 bg-pf-line" />
            <span>0{SERVICES.length}</span>
          </div>
          <div className="relative h-px flex-1 overflow-hidden bg-pf-line">
            <motion.div
              className="absolute inset-y-0 left-0 bg-pf-accent"
              initial={false}
              animate={{ width: `${((selected + 1) / SERVICES.length) * 100}%` }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <p className="hidden text-xs text-pf-muted sm:block">{service.label}</p>
        </div>
      </div>
    </section>
  );
}
