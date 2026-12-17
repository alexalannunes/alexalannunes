import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import { getCategorias, products } from "@/lib/products";
import LojaReviews from "@/components/reviews/loja-reviews";
import { guias } from "@/lib/guias";

export const metadata: Metadata = {
  title: "Reviews de produtos: os mais vendidos do Mercado Livre",
  description:
    "Reviews em português dos produtos tech mais vendidos do Mercado Livre, como fones, mouse, monitores e notebooks. Preço verificado, prós e contras, comparativo e veredito direto, sem enrolação.",
  alternates: {
    canonical: "/loja/mercado-livre",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/loja/mercado-livre`,
    title: "Reviews de produtos: os mais vendidos do Mercado Livre",
    description:
      "Reviews em português dos produtos tech mais vendidos do Mercado Livre, com preço verificado, prós e contras e veredito direto.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reviews de produtos: os mais vendidos do Mercado Livre",
    description:
      "Reviews em português dos produtos tech mais vendidos do Mercado Livre, com preço verificado, prós e contras e veredito direto.",
  },
};

export default function ReviewsPage() {
  const categorias = getCategorias();
  const notaMedia =
    products.reduce((soma, p) => soma + p.nota, 0) / Math.max(products.length, 1);

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Reviews de produtos: os mais vendidos do Mercado Livre",
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/loja/mercado-livre/${p.slug}`,
      name: p.nome,
    })),
  };

  const num =
    "[font-family:'IBM_Plex_Sans',Inter,-apple-system,sans-serif] [font-variant-numeric:tabular-nums]";

  return (
    <main
      className="min-h-screen bg-[#0b0e11] text-[#eaecef] [font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif]"
      style={{ colorScheme: "dark" }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }}
      />

      {/* Barra superior */}
      <div className="border-b border-[#2b3139]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <span className="text-base font-bold tracking-wide text-[#fcd535]">
            REVIEWS TECH
          </span>
          <nav className="flex items-center gap-5 text-sm font-medium text-[#929aa5]">
            <span className="text-white">Reviews</span>
            <Link href="/loja/mercado-livre/guias" className="hover:text-[#fcd535]">
              Guias
            </Link>
            <span className="hidden sm:inline">Mercado Livre</span>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20">
        <header className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#707a8a]">
            Reviews tech · Mercado Livre
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-[-0.5px] text-white sm:text-5xl">
            O que vale comprar, <span className="text-[#fcd535]">sem enrolação</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#929aa5]">
            Só produto tech que vende de verdade e que eu compraria ou indicaria para
            alguém montar o setup de trabalho. Cada review tem preço verificado no
            Mercado Livre, prós e contras de verdade, comparativo e um veredito curto.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#707a8a]">
            Os preços mudam todo dia. A data da verificação está em cada produto, então
            confira no anúncio antes de fechar a compra.
          </p>

          {/* Números da lojinha */}
          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-[#2b3139] pt-8">
            <div>
              <dt className="order-2 mt-1 block text-xs font-medium uppercase tracking-wide text-[#707a8a]">
                Reviews publicados
              </dt>
              <dd className={`${num} text-3xl font-bold text-[#fcd535] sm:text-4xl`}>
                {products.length}
              </dd>
            </div>
            <div>
              <dt className="order-2 mt-1 block text-xs font-medium uppercase tracking-wide text-[#707a8a]">
                Categorias
              </dt>
              <dd className={`${num} text-3xl font-bold text-[#fcd535] sm:text-4xl`}>
                {categorias.length}
              </dd>
            </div>
            <div>
              <dt className="order-2 mt-1 block text-xs font-medium uppercase tracking-wide text-[#707a8a]">
                Nota média editorial
              </dt>
              <dd className={`${num} text-3xl font-bold text-[#fcd535] sm:text-4xl`}>
                {notaMedia.toFixed(1).replace(".", ",")}
              </dd>
            </div>
          </dl>
        </header>

        <div className="mt-12">
          <LojaReviews produtos={products} categorias={categorias} />
        </div>

        <section className="mt-20">
          <h2 className="text-2xl font-semibold text-white">
            Guias de compra <span className="text-[#fcd535]">e comparativos</span>
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#929aa5]">
            Não sabe por onde começar? Os guias juntam os produtos da lojinha por
            objetivo e orçamento, com tabela comparativa de preço, nota e vendas.
          </p>
          <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {guias.map((g) => (
              <li key={g.slug} className="rounded-xl bg-[#1e2329] p-6">
                <h3 className="text-lg font-semibold leading-snug text-white">
                  <Link
                    href={`/loja/mercado-livre/guias/${g.slug}`}
                    className="hover:text-[#fcd535]"
                  >
                    {g.titulo}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#929aa5]">{g.descricao}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Rodapé claro, inversão deliberada sobre o corpo escuro */}
      <footer className="bg-[#fafafa] text-[#181a20]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <h2 className="text-base font-semibold">Como funciona esta página</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#707a8a]">
            Os reviews são baseados em especificações do fabricante e em avaliações de
            quem comprou no Mercado Livre. A nota de 0 a 10 é editorial, minha. A
            avaliação com estrelas é a média do Mercado Livre, quando o anúncio
            informa. Novos reviews entram todos os dias, às 8h, 14h e 20h.
          </p>
          <p className="mt-6 text-sm text-[#707a8a]">
            Reviews por{" "}
            <Link href="/" className="font-bold tracking-wide text-[#181a20] hover:underline">
              ALEX ALAN NUNES
            </Link>
          </p>
        </div>
      </footer>
    </main>
  );
}
