import { Stagger, StaggerItem } from "@/components/animations";
import { SKILL_GROUPS } from "../content";
import { Container, Section, SectionHeader } from "./section";

export function Skills() {
  return (
    <Section id="competencias" className="bg-white">
      <Container>
        <SectionHeader
          title="Competências complementares"
          description="Repertório de execução e análise que complementa a operação de mídia."
        />

        <Stagger className="mt-12 grid gap-10 md:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <StaggerItem key={group.title}>
              <h3 className="font-display text-base font-semibold text-[#1d1d1f]">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-start gap-3 border-b border-[#e5e5e7] pb-3 text-sm leading-snug text-[#1d1d1f]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#0066cc]"
                    />
                    {skill}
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
