import { ExternalLink, Mail } from "lucide-react";
import { FadeUp } from "@/components/animations";
import { CONTACT } from "../content";
import { Container, Section } from "./section";

export function About() {
  return (
    <Section id="contato" className="bg-[#f5f5f7]">
      <Container>
        <FadeUp>
          <h2 className="max-w-4xl font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[1.02] text-[#1d1d1f] text-balance">
            Vamos conversar sobre oportunidades?
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#6e6e73] sm:text-lg">
            Estou aberto a oportunidades em tráfego pago e marketing de
            performance, onde possa contribuir com execução de campanhas, análise
            de resultados e visão técnica da operação digital.
          </p>
        </FadeUp>

        <FadeUp delay={0.08}>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={`mailto:${CONTACT.email}`}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#0066cc] px-7 py-3.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#0055aa] hover:shadow-[0_12px_28px_-14px_rgba(0,102,204,0.9)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Enviar e-mail
            </a>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#d2d2d7] px-7 py-3.5 text-sm font-medium text-[#1d1d1f] transition-all duration-200 hover:border-[#0066cc] hover:text-[#0066cc]"
            >
              <ExternalLink
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              LinkedIn
            </a>
          </div>
        </FadeUp>

        <div className="mt-16 grid gap-10 border-t border-[#d2d2d7] pt-10 sm:grid-cols-3 sm:gap-8">
          <FadeUp>
            <h3 className="font-display text-lg font-semibold text-[#1d1d1f]">
              Alex Alan Nunes
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#6e6e73]">
              Pereiro, Ceará, Brasil
            </p>
          </FadeUp>

          <FadeUp delay={0.06}>
            <h3 className="font-display text-lg font-semibold text-[#1d1d1f]">
              Formação
            </h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#6e6e73]">
              <li>Análise e Desenvolvimento de Sistemas</li>
              <li>Técnico em Redes de Computadores</li>
            </ul>
          </FadeUp>

          <FadeUp delay={0.12}>
            <h3 className="font-display text-lg font-semibold text-[#1d1d1f]">
              Contato
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#6e6e73]">
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="transition-colors hover:text-[#0066cc]"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#0066cc]"
                >
                  linkedin.com/in/alexalannunes
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#0066cc]"
                >
                  alexalannunes.com
                </a>
              </li>
            </ul>
          </FadeUp>
        </div>
      </Container>
    </Section>
  );
}
