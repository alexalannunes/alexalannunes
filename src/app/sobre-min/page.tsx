import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sobre mim | Alex Alan Nunes",
  description:
    "Desenvolvedor Front-end especializado em React, performance e escalabilidade.",
};

const EXPERIENCE = [
  {
    role: "Desenvolvedor Front-end PL",
    company: "Avantsoft",
    period: "Jan 2025 - Atual",
    startDate: "2025-01",
    location: "Pereiro, CE",
    items: [
      "Otimização de dashboards React orientados a dados com code splitting e lazy loading, reduzindo o tempo de carregamento inicial de 4,2s para 2,1s (50%) e o bundle de 3,8 MB para 1,7 MB (55%), elevando o Lighthouse de 62 para 91",
      "Data grids dinâmicos baseados em schema, capable de lidar com mais de 10.000 registros, com virtualização e renderização otimizada (850ms para 180ms) e ganho de ~20% em produtividade",
      "Debounce na sincronização de tabelas editáveis, permitindo edição contínua via teclado sem perda de dados",
      "Otimização do consumo de dados no frontend com React Query e estratégias de cache, reduzindo requisições à API de 120 para 72 (40%) e o tempo de resposta de 480ms para 260ms (46%)",
      "Dashboards interativos para análise de dados de alto volume com carregamento sob demanda via polling assíncrono",
      "Gerenciamento de estado baseado em URL com persistência de filtros e tabelas dinâmicas com navegação via teclado",
      "Base frontend modernizada com padrões reutilizáveis de autenticação, testes unitários e E2E com Cypress, além de suporte offline",
    ],
  },
  {
    role: "Desenvolvedor Front-end PL",
    company: "Venturus",
    period: "Mar 2023 - Jun 2024",
    startDate: "2023-03",
    endDate: "2024-06",
    location: "Campinas, SP",
    items: [
      "Componentes reutilizáveis em React e telas para plataforma de manufatura de eletrônicos, sustentando arquitetura frontend escalável e modular",
      "Virtualização de dados com TanStack Virtual, permitindo renderização eficiente de grandes volumes de dados e interfaces mais fluidas e responsivas",
      "Otimização de performance com code splitting e estratégias de renderização eficiente, melhorando o comportamento de carregamento em telas complexas",
      "Testes automatizados com Jest e React Testing Library, alcançando mais de 80% de cobertura geral",
      "Identificação e correção de problemas de layout no Safari, melhorando a consistência entre navegadores",
      "Otimização de consumo de dados com React Query e gerenciamento de cache, code splitting e renderização com TanStack Table e TanStack Virtual",
      "Code reviews, boas práticas de engenharia frontend e mentoria de desenvolvedores juniores",
    ],
  },
  {
    role: "Desenvolvedor Full Stack",
    company: "Brisanet Telecomunicações S.A.",
    period: "Jan 2017 - Fev 2023",
    startDate: "2017-01",
    endDate: "2023-02",
    location: "Pereiro, CE",
    items: [
      "Sistemas internos para operações de call center, substituindo planilhas e ferramentas terceirizadas por soluções centralizadas",
      "Arquiteturas de comunicação em tempo real com Socket.io, PABX, URA e Asterisk, sincronizando mais de 10 mil chamadas diárias",
      "APIs e serviços backend para comunicação corporativa, atendendo operações de alto volume",
      "Refatoração de bases legadas em AngularJS e PHP para React, TypeScript e Node.js, com migração de dados entre bancos distintos",
      "Interfaces operacionais e dashboards dinâmicos acompanhados por mais de 7 mil usuários internos",
      "Sistemas de gestão de vendas e comissionamento com rastreabilidade das operações do call center",
    ],
  },
] as const;

const EDUCATION = [
  {
    course: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    institution: "Estácio",
    period: "2018 - 2021",
  },
  {
    course: "Ensino Técnico em Redes de Computadores",
    institution: "EEEP Maria Célia Pinheiro Falcão",
    period: "2014 - 2016",
  },
] as const;

const SKILLS = {
  "Front-end": "React, Next.js, Angular, Svelte, TypeScript, HTML5, CSS3, SASS/SCSS",
  "Gerenciamento de Estado & Dados":
    "Zustand, React Query, Context API, APIs REST, otimização de cache",
  "Performance & Escalabilidade":
    "Code Splitting, Lazy Loading, Virtualização de listas (React Virtual)",
  "Backend & Integrações": "Node.js, PHP, APIs RESTful, WebSockets (Socket.io)",
  "Banco de Dados": "PostgreSQL, MySQL, NoSQL",
  "Ferramentas & Ecossistema": "Docker, Vite, Webpack, Git, Figma, Firebase, Supabase",
  Testes: "Jest, React Testing Library, Cypress",
} as const;

export default function SobreMin() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <Link
        href="/"
        className="mb-10 inline-block text-sm text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
      >
        &larr; Voltar
      </Link>

      <header className="mb-14">
        <h1 className="mb-2 text-3xl font-bold tracking-tight">Alex Alan Nunes de Lima</h1>
        <p className="mb-4 text-gray-500 dark:text-gray-400">
          Pereiro, Ceará &bull; (88) 9 8113-1510 &bull;{" "}
          <a
            href="mailto:alexalannunes@gmail.com"
            className="underline underline-offset-2 hover:text-gray-900 dark:hover:text-gray-100"
          >
            alexalannunes@gmail.com
          </a>
        </p>
        <div className="flex gap-4 text-sm">
          <a
            href="https://github.com/alexalannunes"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 underline-offset-2 hover:underline hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/alexalannunes"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 underline-offset-2 hover:underline hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
          >
            LinkedIn
          </a>
        </div>
      </header>

      <section className="mb-14">
        <p className="leading-relaxed text-gray-700 dark:text-gray-300">
          Desenvolvedor Front-end com experiência na construção de aplicações orientadas a dados,
          com foco em performance, escalabilidade e produtividade do usuário. Especializado em
          React e gerenciamento de estado, atuo na implementação de dashboards complexos,
          otimização de requisições e manipulação eficiente de grandes volumes de dados. Experiência
          em integrações com APIs e sistemas em tempo real, além de forte atuação na melhoria de UX
          em fluxos operacionais críticos.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="mb-6 text-xl font-semibold">Experiência Profissional</h2>
        <div className="space-y-10">
          {EXPERIENCE.map((job) => (
            <article key={job.company + job.role}>
              <div className="mb-3">
                <h3 className="font-semibold">{job.role}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {job.company} &bull; {job.period} &bull; {job.location}
                </p>
              </div>
              <ul className="list-inside list-disc space-y-1 text-sm text-gray-700 dark:text-gray-300">
                {job.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="mb-6 text-xl font-semibold">Habilidades Técnicas</h2>
        <dl className="grid gap-4 text-sm sm:grid-cols-[10rem_1fr]">
          {Object.entries(SKILLS).map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="font-medium text-gray-900 dark:text-gray-100">{label}</dt>
              <dd className="text-gray-600 dark:text-gray-400">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mb-14">
        <h2 className="mb-6 text-xl font-semibold">Formação Acadêmica</h2>
        <div className="space-y-6">
          {EDUCATION.map((edu) => (
            <article key={edu.course}>
              <div className="mb-1">
                <h3 className="font-semibold">{edu.course}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {edu.institution} &bull; {edu.period}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="mb-6 text-xl font-semibold">Cursos e Certificações</h2>
        <ul className="list-inside list-disc space-y-1 text-sm text-gray-700 dark:text-gray-300">
          <li>Docker e containers aplicados ao desenvolvimento</li>
          <li>Fundamentos e arquitetura com React e Redux</li>
          <li>Design de interfaces e experiência do usuário</li>
        </ul>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">Idiomas</h2>
        <ul className="list-inside list-disc space-y-1 text-sm text-gray-700 dark:text-gray-300">
          <li>Inglês: Intermediário (leitura técnica e documentação)</li>
          <li>Espanhol: Básico</li>
        </ul>
      </section>
    </main>
  );
}
