import { FadeUp, Stagger, StaggerItem } from "@/components/animations";
import { EXPERIENCE } from "../content";
import { Container, Section, SectionHeader } from "./section";

export function Experience() {
  return (
    <Section id="experiencia" className="bg-[#f5f5f7]">
      <Container>
        <SectionHeader title="Marketing com visão de tecnologia." />

        <FadeUp className="mt-10 grid max-w-4xl gap-6 text-base leading-[1.8] text-[#6e6e73] sm:text-lg">
          <p>
            Minha trajetória profissional começou no desenvolvimento de
            software, com experiência em empresas de tecnologia.
          </p>
          <p>
            Essa base técnica complementa minha atuação em marketing de
            performance: permite compreender não apenas a campanha, mas também
            as páginas de destino, o rastreamento, a experiência do usuário e os
            aspectos técnicos que podem influenciar a conversão.
          </p>
        </FadeUp>

        <Stagger className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-[#e5e5e7] bg-[#e5e5e7] md:grid-cols-2">
          {EXPERIENCE.map((job) => (
            <StaggerItem key={job.company} className="bg-white p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase text-[#0066cc]">
                {job.company}
              </p>
              <h3 className="mt-3 font-display text-xl font-semibold text-[#1d1d1f]">
                {job.role}
              </h3>
              <ul className="mt-7 space-y-3">
                {job.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-relaxed text-[#6e6e73]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#0066cc]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
