import { SITE_DESCRIPTION, SITE_URL, SOCIAL_LINKS } from "@/lib/site";

/**
 * Reuses the canonical Person @id from /sobre-min so search engines merge
 * both pages into a single entity instead of treating them as two people.
 */
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}#website`,
        url: SITE_URL,
        name: "Alex Alan Nunes",
        inLanguage: "pt-BR",
        publisher: { "@id": `${SITE_URL}/sobre-min#person` },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/sobre-min#person`,
        name: "Alex Alan Nunes de Lima",
        alternateName: "Alex Alan Nunes",
        url: `${SITE_URL}/`,
        jobTitle: "Desenvolvedor Front-end",
        description: SITE_DESCRIPTION,
        email: "mailto:alexalannunes@gmail.com",
        telephone: "+55-88-98113-1510",
        image: `${SITE_URL}/alexalannunes.jpg`,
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
          "TypeScript",
          "Node.js",
          "Performance",
          "SEO técnico",
          "Acessibilidade",
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
