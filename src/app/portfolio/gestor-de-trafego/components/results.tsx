import { cn } from "@/lib/utils";
import { FadeUp, Stagger, StaggerItem } from "@/components/animations";
import {
  META_TOTALS,
  SITE_CAMPAIGNS,
  VIDEO_METRICS,
  WHATSAPP_CAMPAIGNS,
  X1_OPERATION_STEPS,
  X1_RESULTS,
} from "../content";
import { EvidenceCard } from "./evidence-card";
import { Notice } from "./notice";
import { Container, Section, SectionHeader } from "./section";

type Campaign = {
  name: string;
  investment: string;
  purchases: string;
  cpa: string;
  ctr: string;
};

export function Results() {
  return (
    <Section id="resultados" className="bg-white">
      <Container>
        <SectionHeader
          title="Resultados de campanhas em diferentes objetivos de aquisição."
          description="Experiência prática com campanhas de aquisição em diferentes destinos: sites, com foco em conversões, e WhatsApp, com foco em geração de conversas e oportunidades comerciais."
        />

        <div className="mt-16 space-y-20 lg:mt-20 lg:space-y-28">
          <MetaAdsGroup />
          <X1Group />
        </div>
      </Container>
    </Section>
  );
}

function CampaignTable({
  campaigns,
  caption,
}: {
  campaigns: readonly Campaign[];
  caption: string;
}) {
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-[#d2d2d7] text-xs uppercase text-[#6e6e73]">
            <th scope="col" className="pb-4 font-medium">
              Campanha
            </th>
            <th scope="col" className="pb-4 text-right font-medium">
              Investimento
            </th>
            <th scope="col" className="pb-4 text-right font-medium">
              Compras reportadas
            </th>
            <th scope="col" className="pb-4 text-right font-medium">
              CPA
            </th>
            <th scope="col" className="pb-4 text-right font-medium">
              CTR
            </th>
          </tr>
        </thead>
        <tbody>
          {campaigns.map((campaign) => (
            <tr
              key={campaign.name}
              className="border-b border-[#e5e5e7] text-[#1d1d1f]"
            >
              <th scope="row" className="py-5 pr-6 font-medium">
                {campaign.name}
              </th>
              <td className="py-5 text-right tabular-nums text-[#6e6e73]">
                {campaign.investment}
              </td>
              <td className="py-5 text-right tabular-nums text-[#6e6e73]">
                {campaign.purchases}
              </td>
              <td className="py-5 text-right tabular-nums text-[#6e6e73]">
                {campaign.cpa}
              </td>
              <td className="py-5 text-right tabular-nums text-[#6e6e73]">
                {campaign.ctr}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MetaAdsGroup() {
  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-[#e5e5e7] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="font-display text-2xl font-semibold text-[#1d1d1f] sm:text-3xl">
            Campanhas Meta Ads
          </h3>
        </div>
        <p className="text-sm text-[#6e6e73]">
          Período: 27/08/2026 a 27/11/2026
        </p>
      </div>

      <Stagger className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#e5e5e7] bg-[#e5e5e7] lg:grid-cols-4">
        {META_TOTALS.map((total) => (
          <StaggerItem key={total.label} className="bg-white p-6 sm:p-8">
            <p className="text-xs font-medium uppercase text-[#6e6e73]">
              {total.label}
            </p>
            <p className="mt-4 font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-none text-[#1d1d1f]">
              {total.value}
            </p>
          </StaggerItem>
        ))}
      </Stagger>

      <h4 className="mt-12 font-display text-lg font-semibold text-[#1d1d1f]">
        Resultados individuais das campanhas
      </h4>

      <div className="mt-6 space-y-12">
        <div>
          <h5 className="font-display text-base font-semibold text-[#1d1d1f]">
            Campanhas para sites
          </h5>
          <p className="mt-2 text-sm leading-relaxed text-[#6e6e73]">
            Campanhas de aquisição direcionadas a sites, com foco em conversões.
          </p>
          <CampaignTable
            campaigns={SITE_CAMPAIGNS}
            caption="Resultados das campanhas direcionadas a sites"
          />
        </div>

        <div>
          <h5 className="font-display text-base font-semibold text-[#1d1d1f]">
            Campanhas para WhatsApp
          </h5>
          <p className="mt-2 text-sm leading-relaxed text-[#6e6e73]">
            Campanhas direcionadas ao WhatsApp, voltadas à geração de conversas
            e oportunidades de venda.
          </p>
          <CampaignTable
            campaigns={WHATSAPP_CAMPAIGNS}
            caption="Resultados das campanhas direcionadas ao WhatsApp"
          />

          <FadeUp className="mt-6">
            <div className="rounded-2xl border border-[#e5e5e7] bg-[#fbfbfc] p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h6 className="font-display text-lg font-semibold text-[#1d1d1f]">
                  COZINHA SAUDÁVEL VIDEO 9
                </h6>
                <p className="text-xs uppercase text-[#6e6e73]">
                  Métricas adicionais de conversa e vídeo
                </p>
              </div>
              <dl className="mt-7 grid gap-6 sm:grid-cols-3">
                {VIDEO_METRICS.map((metric) => (
                  <div key={metric.label}>
                    <dt className="text-xs leading-snug text-[#6e6e73]">
                      {metric.label}
                    </dt>
                    <dd className="mt-2 font-display text-2xl font-semibold text-[#1d1d1f]">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <Notice
                variant="info"
                size="compact"
                icon="message"
                title="Importante sobre as conversões"
                className="mt-6 max-w-2xl"
              >
                Conversas iniciadas são eventos de conversa, não compras ou
                vendas confirmadas.
              </Notice>
            </div>
          </FadeUp>
        </div>
      </div>

      <FadeUp className="mt-10">
        <div className="rounded-xl border border-[#e5e5e7] bg-[#fbfbfc] p-5 sm:p-6">
          <p className="text-xs font-semibold text-[#1d1d1f]">
            Menor CPA entre as campanhas analisadas
          </p>
          <p className="mt-3 font-display text-3xl font-semibold text-[#1d1d1f] sm:text-4xl">
            R$ 5,22 — PACK 05.
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#6e6e73]">
            A campanha registrou 43 compras reportadas pelo Meta, com
            investimento de R$ 224,41.
          </p>
        </div>
      </FadeUp>

      <FadeUp className="mt-10">
        <Notice
          variant="info"
          icon="info"
          title="Sobre a mensuração das compras"
          className="max-w-4xl"
        >
          Os números de compras representam eventos reportados pelo Meta conforme
          sua atribuição e configuração de mensuração. Não representam
          necessariamente vendas individualmente confirmadas no caixa.
        </Notice>
      </FadeUp>
    </div>
  );
}

function X1Group() {
  return (
    <div className="border-t border-[#e5e5e7] pt-16 lg:pt-24">
      <div>
        <h3 className="font-display text-2xl font-semibold text-[#1d1d1f] sm:text-3xl">
          Operação X1 — Macarrão no pote
        </h3>
        <p className="mt-3 max-w-2xl text-sm text-[#6e6e73] sm:text-base">
          Operação própria de aquisição e conversão de clientes pelo WhatsApp,
          utilizando campanhas de Meta Ads, automação de atendimento e uma oferta
          estruturada com produto principal e upsells.
        </p>
      </div>

      <Stagger className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#e5e5e7] bg-[#e5e5e7] sm:grid-cols-3 lg:grid-cols-5">
        {X1_RESULTS.map((result, index) => (
          <StaggerItem
            key={result.label}
            className={cn(
              "bg-white p-5 sm:p-6",
              index === X1_RESULTS.length - 1 && "col-span-2 sm:col-span-1"
            )}
          >
            <p className="text-xs font-medium uppercase leading-snug text-[#6e6e73]">
              {result.label}
            </p>
            <p className="mt-4 font-display text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-none tabular-nums text-[#1d1d1f]">
              {result.value}
            </p>
          </StaggerItem>
        ))}
      </Stagger>

      <div id="metodo" className="scroll-mt-24">
        <FadeUp className="mt-12">
          <h4 className="font-display text-xl font-semibold text-[#1d1d1f]">
            Estratégia e operação
          </h4>

          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {X1_OPERATION_STEPS.map((step) => (
              <li
                key={step.number}
                className="rounded-xl border border-[#e5e5e7] bg-white p-5 sm:p-6"
              >
                <span className="font-display text-xs font-semibold text-[#0066cc]">
                  {step.number}
                </span>
                <h5 className="mt-3 font-display text-base font-semibold text-[#1d1d1f]">
                  {step.title}
                </h5>
                <p className="mt-2 text-sm leading-relaxed text-[#6e6e73]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </FadeUp>
      </div>

      <FadeUp className="mt-12">
        <h4 className="font-display text-xl font-semibold text-[#1d1d1f]">
          Evidências da operação
        </h4>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#6e6e73]">
          Registro da plataforma de anúncios apresentado para contextualizar a
          mensuração dos resultados.
        </p>

        <div className="mt-8 max-w-xl">
          <EvidenceCard
            index="01"
            title="Gerenciador de Anúncios"
            caption="Registro histórico do Meta Ads com investimento, valor de conversão e custo por compra."
            image={{
              src: "/print-mostrando-as-colunas-valor-gasto-valor-conversao-e-custo-por-compra.png",
              alt: "Registro histórico do Gerenciador de Anúncios com as colunas de valor gasto, valor de conversão e custo por compra.",
              width: 449,
              height: 317,
            }}
          />
        </div>
      </FadeUp>

      <FadeUp className="mt-6">
        <Notice
          variant="info"
          icon="info"
          title="Nota sobre os resultados"
          className="max-w-4xl"
        >
          Os resultados comerciais foram reconstruídos a partir do controle
          operacional da operação. As 536 vendas correspondem a pagamentos
          marcados como pagos no WhatsApp Business. A receita é uma estimativa
          calculada com base no ticket médio informado, incluindo produto
          principal e upsells. Os dados de desempenho do Meta Ads representam a
          mensuração registrada pela plataforma e não constituem atribuição
          individual de cada venda.
        </Notice>
      </FadeUp>
    </div>
  );
}
