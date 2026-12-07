import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import { getCategorias, products } from "@/lib/products";
import LojaReviews from "@/components/reviews/loja-reviews";

export const metadata: Metadata = {
  title: "Reviews de produtos: os mais vendidos do Mercado Livre",
  description:
    "Reviews em português dos produtos tech mais vendidos do Mercado Livre — fones, mouse, monitores e notebooks. Preço verificado, prós e contras, comparativo e veredito direto, sem enrolação.",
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

  return (
    <main
      className="min-h-screen bg-[#f6f3ef] text-[#1b1b1f]"
      style={{ colorScheme: "light" }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }}
      />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <header className="max-w-3xl">
          <p className="text-sm font-medium text-[#0b57d0]">
            <Link href="/" className="hover:underline">
              Alex Alan Nunes
            </Link>
            {" / Reviews"}
          </p>
          <h1 className="mt-2 text-3xl font-medium leading-tight sm:text-4xl">
            Reviews: o que vale comprar no Mercado Livre
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#44474e]">
            Só produto tech que vende de verdade — e que eu compraria ou indicaria para
            alguém montar o setup de trabalho. Cada review tem preço verificado no
            Mercado Livre, prós e contras de verdade, comparativo e um veredito curto.
            Nada de teste inventado: quando não testei o produto, está escrito.
          </p>
          <p className="mt-3 text-sm text-[#44474e]">
            Os preços mudam todo dia. A data da verificação está em cada produto — confira
            no anúncio antes de fechar a compra.
          </p>
        </header>

        <div className="mt-8">
          <LojaReviews produtos={products} categorias={categorias} />
        </div>

        <footer className="mt-12 rounded-3xl border border-[#e0e3e7] bg-white p-6 text-sm leading-relaxed text-[#44474e] shadow-sm">
          <h2 className="text-base font-medium text-[#1b1b1f]">Como funciona esta página</h2>
          <p className="mt-2">
            Os reviews são baseados em especificações do fabricante e em avaliações de
            quem comprou no Mercado Livre — não em teste prático deste site. A nota de
            0 a 10 é editorial, minha. A avaliação com estrelas é a média do Mercado
            Livre, quando o anúncio informa.
          </p>
          <p className="mt-2">
            Ao comprar pelo botão “Ver no Mercado Livre”, o site pode receber uma
            comissão, sem custo extra para você. Isso não muda a nota nem o veredito.
          </p>
          <p className="mt-2">
            Quer a lista para usar em outro lugar?{" "}
            <a href="/produtos.json" className="font-medium text-[#0b57d0] hover:underline">
              Baixar em JSON
            </a>{" "}
            ·{" "}
            <a href="/produtos.csv" className="font-medium text-[#0b57d0] hover:underline">
              Baixar em CSV
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}
