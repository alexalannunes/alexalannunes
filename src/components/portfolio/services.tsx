import { Globe, LayoutTemplate, Search } from "lucide-react";
import { WhatsAppCta } from "@/components/portfolio/links";

const SERVICES = [
  {
    icon: LayoutTemplate,
    title: "Sites profissionais",
    description:
      "Site institucional ou portfólio com identidade visual própria, navegação clara e carregamento rápido. Feito para passar confiança em cinco segundos de visita.",
    points: [
      "Design responsivo",
      "Carregamento rápido",
      "Painel de contato",
    ],
  },
  {
    icon: Globe,
    title: "Landing pages",
    description:
      "Páginas de conversão criadas para uma ação só: levar a pessoa até o WhatsApp. Copy afiada, hierarquia visual precisa e nada de atrito entre a dúvida e o clique.",
    points: ["Foco em conversão", "Call-to-action direto", "Sem cadastro"],
  },
  {
    icon: Search,
    title: "Presença digital e Google",
    description:
      "Otimização on-page, dados estruturados e conteúdo que ajudam o Google a entender e exibir seu negócio para quem já procura o que você oferece.",
    points: ["SEO técnico", "Google Business Profile", "Dados estruturados"],
  },
] as const;

export function Services() {
  return (
    <section
      id="servicos"
      className="relative border-t border-pf-line px-5 py-20 sm:px-8 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-pf-accent/40 to-transparent"
      />

      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl" data-reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-pf-accent">
            Serviços
          </p>
          <h2 className="font-display text-balance text-3xl font-semibold leading-tight tracking-tight text-pf-content sm:text-4xl">
            Seu negócio merece uma presença digital profissional.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-pf-muted sm:text-lg">
            Escolha o ponto de partida. Cada projeto já nasce com performance,
            acessibilidade e SEO técnico como prioridade.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                data-reveal
                style={
                  { "--reveal-delay": `${index * 90}ms` } as React.CSSProperties
                }
                className="group relative flex flex-col rounded-2xl border border-pf-line bg-pf-surface/40 p-7 transition-colors duration-300 hover:border-pf-accent/60 hover:bg-pf-surface/70"
              >
                <span className="mb-6 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-pf-line bg-pf-bg text-pf-accent transition-colors group-hover:border-pf-accent/50">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>

                <h3 className="font-display text-lg font-semibold text-pf-content">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-pf-muted">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2 border-t border-pf-line pt-5">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2 text-xs text-pf-muted"
                    >
                      <span className="h-1 w-1 rounded-full bg-pf-accent" />
                      {point}
                    </li>
                  ))}
                </ul>

                <WhatsAppCta
                  location={`servicos-${service.title.toLowerCase().replace(/\s+/g, "-")}`}
                  label="Falar sobre este serviço"
                  variant="outline"
                  className="mt-6 w-full px-4 py-2.5 text-xs"
                />
              </article>
            );
          })}
        </div>

        <div
          data-reveal
          className="mt-6 overflow-hidden rounded-2xl border border-pf-line bg-gradient-to-br from-pf-surface to-transparent p-8 sm:p-10"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h3 className="font-display text-xl font-semibold text-pf-content sm:text-2xl">
                Ser encontrado no Google deixou de ser um diferencial para
                muitos negócios. É parte essencial de uma presença digital
                competitiva.
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-pf-muted sm:text-base">
                Posicionamento não é sorte: é estrutura, conteúdo e consistência.
                Cuido do que é técnico para o seu negócio aparecer nas buscas
                certas e para a primeira impressão ser a certa.
              </p>
            </div>
            <WhatsAppCta
              location="servicos-google"
              label="Quero aparecer no Google"
              className="shrink-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
