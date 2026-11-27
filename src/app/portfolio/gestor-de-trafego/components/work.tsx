import { FadeUp, Stagger, StaggerItem } from "@/components/animations";
import { ACQUISITION_JOURNEYS, WORK_POINTS } from "../content";
import { Notice } from "./notice";
import { Container, Section, SectionHeader } from "./section";

export function WorkApproach() {
  return (
    <Section id="como-trabalho" className="bg-white">
      <Container>
        <SectionHeader title="Performance exige análise, execução e acompanhamento." />

        <Stagger className="mt-12 grid gap-x-10 gap-y-5 sm:grid-cols-2">
          {WORK_POINTS.map((point, index) => (
            <StaggerItem
              key={point}
              className="flex gap-4 border-b border-[#e5e5e7] pb-5"
            >
              <span className="font-display text-xs font-semibold text-[#0066cc]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-sm leading-relaxed text-[#1d1d1f]">{point}</p>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-12 grid gap-8 border-t border-[#e5e5e7] pt-10 sm:grid-cols-2">
          {ACQUISITION_JOURNEYS.map((journey) => (
            <FadeUp key={journey.title}>
              <h3 className="font-display text-base font-semibold text-[#1d1d1f]">
                {journey.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#6e6e73]">
                {journey.steps}
              </p>
            </FadeUp>
          ))}
        </div>

        <FadeUp className="mt-8">
          <Notice
            variant="info"
            icon="chart"
            title="Diferenças de mensuração"
            className="max-w-3xl"
          >
            Essas jornadas descrevem a execução operacional. A capacidade de
            atribuição variou conforme o destino e a configuração de mensuração
            de cada campanha.
          </Notice>
        </FadeUp>
      </Container>
    </Section>
  );
}
