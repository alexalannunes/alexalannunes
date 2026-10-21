import type { Metadata } from "next";
import banner from "../../../public/banner.png";
import { SOCIAL_LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sobre mim | Alex Alan Nunes",
  description:
    "Desenvolvedor Front-end especializado em React, performance e escalabilidade.",
  alternates: {
    canonical: "/sobre-min",
  },
  openGraph: {
    type: "profile",
    locale: "pt_BR",
    title: "Alex Alan Nunes",
    description:
      "Desenvolvedor Front-end especializado em React, performance e escalabilidade.",
    url: "https://alexalannunes.com/sobre-min",
    images: [
      {
        url: banner.src,
        width: banner.width,
        height: banner.height,
        alt: "Alex Alan Nunes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Alan Nunes",
    description:
      "Desenvolvedor Front-end especializado em React, performance e escalabilidade.",
  },
};

const person = {
  "@type": "Person",
  "@id": "https://alexalannunes.com/sobre-min#person",
  name: "Alex Alan Nunes de Lima",
  alternateName: "Alex Alan Nunes",
  url: "https://alexalannunes.com",
  jobTitle: "Desenvolvedor Front-end",
  description:
    "Software Engineer especializado em desenvolvimento Frontend, com mais de 9 anos de experiência construindo aplicações web escaláveis e de alta performance utilizando React, Next.js e TypeScript. Foco em interfaces orientadas a dados, dashboards interativos, performance, escalabilidade e experiência do usuário.",
  email: "alexalannunes@gmail.com",
  telephone: "+55-88-98113-1510",
  image: "https://alexalannunes.com/alexalannunes.jpg",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pereiro",
    addressRegion: "CE",
    addressCountry: "BR",
  },
  sameAs: SOCIAL_LINKS.map((social) => social.href),
  knowsAbout: [
    "React",
    "Next.js",
    "Angular",
    "Svelte",
    "TypeScript",
    "JavaScript",
    "HTML5",
    "CSS3",
    "SASS/SCSS",
    "Zustand",
    "React Query",
    "TanStack Table",
    "TanStack Virtual",
    "Context API",
    "Node.js",
    "PHP",
    "REST API",
    "WebSockets",
    "Socket.io",
    "PostgreSQL",
    "MySQL",
    "NoSQL",
    "Docker",
    "Vite",
    "Webpack",
    "Git",
    "Figma",
    "Firebase",
    "Supabase",
    "Jest",
    "React Testing Library",
    "Cypress",
    "Code Splitting",
    "Lazy Loading",
    "Virtualização de listas",
    "Data Grid",
    "Otimização de performance",
  ],
  hasOccupation: [
    {
      "@type": "Occupation",
      roleName: "Desenvolvedor Front-end PL",
      occupationalCategory: "Desenvolvimento de Software",
      startDate: "2025-01",
      skills:
        "React, Next.js, TypeScript, React Query, TanStack Table, TanStack Virtual, Context API, Jest, Cypress",
      description:
        "Otimização de dashboards React orientados a dados com code splitting e lazy loading, reduzindo o tempo de carregamento inicial de 4,2s para 2,1s e o bundle de 3,8 MB para 1,7 MB. Data grids dinâmicos baseados em schema capazes de lidar com mais de 10.000 registros, com virtualização e renderização otimizada. Otimização de consumo de dados com React Query e estratégias de cache, reduzindo requisições à API em 40%.",
      worksFor: {
        "@type": "Organization",
        name: "Avantsoft",
      },
    },
    {
      "@type": "Occupation",
      roleName: "Desenvolvedor Front-end PL",
      occupationalCategory: "Desenvolvimento de Software",
      startDate: "2023-03",
      endDate: "2024-06",
      skills:
        "React, TypeScript, React Query, TanStack Table, TanStack Virtual, Context API, Jest, React Testing Library",
      description:
        "Componentes reutilizáveis em React e telas para plataforma de manufatura de eletrônicos, com arquitetura frontend escalável e modular. Virtualização de dados com TanStack Virtual, testes automatizados com Jest e React Testing Library com mais de 80% de cobertura, code reviews e mentoria de desenvolvedores juniores.",
      worksFor: {
        "@type": "Organization",
        name: "Venturus",
      },
    },
    {
      "@type": "Occupation",
      roleName: "Desenvolvedor Full Stack",
      occupationalCategory: "Desenvolvimento de Software",
      startDate: "2017-01",
      endDate: "2023-02",
      skills: "Node.js, Socket.io, PHP, AngularJS, MySQL, PABX, URA, Asterisk",
      description:
        "Desenvolvimento e modernização de sistemas internos para operações de call center, substituindo planilhas e ferramentas terceirizadas. Arquiteturas de comunicação em tempo real com Socket.io, PABX, URA e Asterisk, com mais de 10 mil chamadas diárias. Refatoração de bases legadas em AngularJS e PHP. Interfaces operacionais acompanhadas por mais de 7 mil usuários internos.",
      worksFor: {
        "@type": "Organization",
        name: "Brisanet Telecomunicações S.A.",
      },
    },
  ],
  alumniOf: [
    {
      "@type": "EducationalOrganization",
      name: "Estácio",
    },
    {
      "@type": "EducationalOrganization",
      name: "EEEP Maria Célia Pinheiro Falcão",
    },
  ],
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      name: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
      credentialCategory: "degree",
      recognizedBy: {
        "@type": "EducationalOrganization",
        name: "Estácio",
      },
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "Ensino Técnico em Redes de Computadores",
      credentialCategory: "degree",
      recognizedBy: {
        "@type": "EducationalOrganization",
        name: "EEEP Maria Célia Pinheiro Falcão",
      },
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "Curso React + Redux: Fundamentos",
      credentialCategory: "certification",
      recognizedBy: {
        "@type": "EducationalOrganization",
        name: "Udemy",
      },
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "Recriando o famoso jogo do dinossauro sem internet",
      credentialCategory: "certification",
      recognizedBy: {
        "@type": "EducationalOrganization",
        name: "Digital Innovation One Inc.",
      },
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "Manipulação de Imagens com GIMP do Básico ao Intermediário",
      credentialCategory: "certification",
      recognizedBy: {
        "@type": "EducationalOrganization",
        name: "Learncafe - Cursos online",
      },
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "Sistema de comentários com PHP",
      credentialCategory: "certification",
      recognizedBy: {
        "@type": "EducationalOrganization",
        name: "Learncafe - Cursos online",
      },
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "Hospedagem de Sites",
      credentialCategory: "certification",
      recognizedBy: {
        "@type": "EducationalOrganization",
        name: "Learncafe - Cursos online",
      },
    },
  ],
  knowsLanguage: [
    {
      "@type": "Language",
      name: "Português",
    },
    {
      "@type": "Language",
      name: "Inglês",
    },
    {
      "@type": "Language",
      name: "Espanhol",
    },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": "https://alexalannunes.com/sobre-min#webpage",
      url: "https://alexalannunes.com/sobre-min",
      name: "Sobre mim | Alex Alan Nunes",
      description:
        "Experiência profissional, formação acadêmica, skills e certificações de Alex Alan Nunes, Desenvolvedor Front-end.",
      inLanguage: "pt-BR",
      isPartOf: {
        "@type": "WebSite",
        "@id": "https://alexalannunes.com#website",
        url: "https://alexalannunes.com",
        name: "Alex Alan Nunes",
        inLanguage: "pt-BR",
      },
      mainEntity: person,
    },
    person,
  ],
};

export default function SobreMinLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
