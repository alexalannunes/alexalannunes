import { Stagger, StaggerItem } from "@/components/animations";
import { STACK_GROUPS } from "../content";
import { Container, Section, SectionHeader } from "./section";

export function StackSection() {
  return (
    <Section id="stack" className="border-t border-[#e5e5e7] bg-white">
      <Container>
        <SectionHeader
          title="Do anúncio ao rastreamento da conversão."
          description="Ferramentas utilizadas para captar demanda, medir eventos, automatizar o atendimento e conectar a operação de vendas ao desenvolvimento web."
        />

        <Stagger className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-[#e5e5e7] bg-[#e5e5e7] sm:grid-cols-2">
          {STACK_GROUPS.map((group, index) => (
            <StaggerItem key={group.title} className="bg-white p-7 sm:p-9">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-xs font-semibold text-[#0066cc]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-lg font-semibold text-[#1d1d1f]">
                  {group.title}
                </h3>
              </div>
              <dl className="mt-7 space-y-5">
                {group.items.map((item) => (
                  <div key={item.name}>
                    <dt className="text-sm font-medium text-[#1d1d1f]">
                      {item.name}
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-[#6e6e73]">
                      {item.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
