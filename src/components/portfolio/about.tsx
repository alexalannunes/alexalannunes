export function About() {
  return (
    <section
      id="sobre"
      className="relative border-t border-pf-line px-5 py-20 sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div data-reveal>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-pf-accent">
              Sobre mim
            </p>
            <h2 className="font-display text-balance text-3xl font-semibold leading-tight tracking-tight text-pf-content sm:text-4xl">
              Tecnologia com propósito. Presença digital com estratégia.
            </h2>
          </div>

          <div className="space-y-6" data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
            <p className="text-base leading-relaxed text-pf-muted sm:text-lg">
              Sou desenvolvedor front-end com mais de nove anos de experiência
              construindo aplicações web escaláveis. Ao longo da carreira,
              otimizei dashboards que processam grandes volumes de dados,
              migrei sistemas legados para React e TypeScript e entreguei
              interfaces que precisam sustentar carga real de uso.
            </p>
            <p className="text-base leading-relaxed text-pf-muted sm:text-lg">
              Trabalho com React, Next.js e TypeScript, sempre pensando em
              performance, acessibilidade e manutenibilidade. Gosto de
              entender o problema antes de escolher a tecnologia, e de medir o
              resultado depois de entregar.
            </p>
            <p className="text-base leading-relaxed text-pf-muted sm:text-lg">
              Hoje aplico essa mesma bagagem técnica em projetos próprios,
              onde cada detalhe do site — do carregamento ao posicionamento no
              Google — existe para apoiar um objetivo de negócio.
            </p>

            <ul className="flex flex-wrap gap-2 pt-2">
              {[
                "React",
                "Next.js",
                "TypeScript",
                "Node.js",
                "Performance",
                "SEO técnico",
                "Acessibilidade",
              ].map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-pf-line bg-pf-surface/50 px-3 py-1.5 text-xs font-medium text-pf-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
