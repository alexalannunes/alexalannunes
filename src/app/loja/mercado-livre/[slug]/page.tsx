import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/lib/site";
import {
  formatBRL,
  formatDataBR,
  getProduto,
  getUrlCompra,
  products,
} from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduto(slug);
  if (!p) return {};

  const title = `${p.nome}: vale a pena? Review com preço no Mercado Livre`;
  const description = `${p.veredito} Nota ${p.nota.toFixed(1).replace(".", ",")}/10. Preço ${formatBRL(p.precoBRL)} no Mercado Livre (verificado em ${formatDataBR(p.precoVerificadoEm)}).`;

  return {
    title,
    description,
    keywords: p.palavrasChave,
    alternates: {
      canonical: `/loja/mercado-livre/${p.slug}`,
    },
    openGraph: {
      type: "article",
      url: `${SITE_URL}/loja/mercado-livre/${p.slug}`,
      title,
      description,
      images: [
        {
          url: p.imagem,
          alt: p.imagemAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [p.imagem],
    },
  };
}

export default async function ReviewProdutoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProduto(slug);
  if (!p) notFound();

  const urlCompra = getUrlCompra(p);

  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Review",
    itemReviewed: {
      "@type": "Product",
      name: p.nome,
      brand: { "@type": "Brand", name: p.marca },
      image: p.imagem,
      offers: {
        "@type": "Offer",
        url: urlCompra ?? `${SITE_URL}/loja/mercado-livre/${p.slug}`,
        priceCurrency: "BRL",
        price: p.precoBRL,
        availability: "https://schema.org/InStock",
      },
      ...(p.avaliacaoML && p.totalAvaliacoesML
        ? {
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: p.avaliacaoML,
              reviewCount: p.totalAvaliacoesML,
            },
          }
        : {}),
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: p.nota,
      bestRating: 10,
    },
    author: { "@type": "Person", name: "Alex Alan Nunes" },
    datePublished: p.dataPublicacao,
    dateModified: p.atualizadoEm,
    reviewBody: p.veredito,
  };

  return (
    <main
      className="min-h-screen bg-[#f6f3ef] pb-28 text-[#1b1b1f]"
      style={{ colorScheme: "light" }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <p className="text-sm font-medium text-[#0b57d0]">
          <Link href="/loja/mercado-livre" className="hover:underline">
            Reviews
          </Link>
          {" / "}
          {p.categoria}
        </p>

        <h1 className="mt-3 text-3xl font-medium leading-tight sm:text-4xl">
          {p.nome}: vale a pena?
        </h1>
        <p className="mt-3 text-sm text-[#44474e]">
          Publicado em {formatDataBR(p.dataPublicacao)} · Atualizado em{" "}
          {formatDataBR(p.atualizadoEm)} · Nota editorial{" "}
          {p.nota.toFixed(1).replace(".", ",")} / 10
          {p.avaliacaoML ? ` · ${p.avaliacaoML.toFixed(1).replace(".", ",")} ★ no Mercado Livre` : ""}
          {p.totalAvaliacoesML
            ? ` (${p.totalAvaliacoesML.toLocaleString("pt-BR")} avaliações)`
            : ""}
          {p.vendidos ? ` · ${p.vendidos}` : ""}
        </p>

        <div className="mt-6 overflow-hidden rounded-3xl border border-[#e0e3e7] bg-white shadow-sm">
          <img
            src={p.imagem}
            alt={p.imagemAlt}
            className="aspect-[4/3] w-full bg-[#f2f0ed] object-contain p-6"
          />
        </div>

        <div className="mt-6 rounded-3xl border border-[#e0e3e7] bg-white p-6 shadow-sm">
          <p className="text-lg font-medium">
            Veredito: {p.nota.toFixed(1).replace(".", ",")} / 10
          </p>
          <p className="mt-2 leading-relaxed text-[#44474e]">{p.veredito}</p>
          <div className="mt-4 flex flex-wrap items-baseline gap-2">
            {p.precoAntigoBRL && (
              <span className="text-base text-[#74777f] line-through">
                {formatBRL(p.precoAntigoBRL)}
              </span>
            )}
            <span className="text-3xl font-medium">{formatBRL(p.precoBRL)}</span>
            <span className="text-sm text-[#44474e]">no Mercado Livre</span>
          </div>
          <p className="mt-1 text-xs text-[#74777f]">
            Preço verificado em {formatDataBR(p.precoVerificadoEm)} e pode mudar.
            Confira no anúncio antes de comprar.
          </p>
        </div>

        <p className="mt-6 text-sm leading-relaxed text-[#44474e]">
          Este review é baseado em especificações e reviews publicados, não em teste
          prático. Preços verificados em {formatDataBR(p.precoVerificadoEm)} e podem
          mudar. Ao comprar pelo link, o site pode receber comissão, sem custo extra
          para você.
        </p>

        <h2 className="mt-10 text-2xl font-medium">Para quem é — e para quem não é</h2>
        <p className="mt-3 leading-relaxed">
          <strong>Vale a pena se:</strong> {p.paraQuem}
        </p>
        <p className="mt-3 leading-relaxed">
          <strong>Pode não valer se:</strong> {p.paraQuemNao}
        </p>

        <h2 className="mt-10 text-2xl font-medium">Ficha técnica</h2>
        <div className="mt-4 overflow-hidden rounded-3xl border border-[#e0e3e7] bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <tbody>
              {p.specs.map((s) => (
                <tr key={s.rotulo} className="border-b border-[#e0e3e7] last:border-0">
                  <th className="w-40 px-5 py-3 align-top font-medium text-[#44474e]">
                    {s.rotulo}
                  </th>
                  <td className="px-5 py-3">{s.valor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="mt-10 text-2xl font-medium">Prós e contras</h2>
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-[#e0e3e7] bg-white p-6 shadow-sm">
            <h3 className="font-medium text-[#0b57d0]">Prós</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#44474e]">
              {p.pros.map((pro) => (
                <li key={pro}>{pro}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-[#e0e3e7] bg-white p-6 shadow-sm">
            <h3 className="font-medium">Contras</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#44474e]">
              {p.contras.map((con) => (
                <li key={con}>{con}</li>
              ))}
            </ul>
          </div>
        </div>

        {p.comparativo && (
          <>
            <h2 className="mt-10 text-2xl font-medium">{p.comparativo.titulo}</h2>
            <div className="mt-4 overflow-x-auto rounded-3xl border border-[#e0e3e7] bg-white shadow-sm">
              <table className="w-full min-w-[480px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#e0e3e7] bg-[#f2f0ed]">
                    <th className="px-5 py-3 font-medium"></th>
                    <th className="px-5 py-3 font-medium">{p.comparativo.colunas[0]}</th>
                    <th className="px-5 py-3 font-medium">{p.comparativo.colunas[1]}</th>
                  </tr>
                </thead>
                <tbody>
                  {p.comparativo.linhas.map((l) => (
                    <tr key={l.rotulo} className="border-b border-[#e0e3e7] last:border-0">
                      <th className="px-5 py-3 align-top font-medium text-[#44474e]">{l.rotulo}</th>
                      <td className="px-5 py-3 align-top">{l.a}</td>
                      <td className="px-5 py-3 align-top">{l.b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 leading-relaxed">
              <strong>Resumo:</strong> {p.comparativo.resumo}
            </p>
          </>
        )}

        <h2 className="mt-10 text-2xl font-medium">Perguntas frequentes</h2>
        <div className="mt-4 space-y-4">
          {p.faq.map((f) => (
            <div
              key={f.pergunta}
              className="rounded-3xl border border-[#e0e3e7] bg-white p-6 shadow-sm"
            >
              <h3 className="font-medium">{f.pergunta}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#44474e]">{f.resposta}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-10 text-2xl font-medium">Veredito final</h2>
        <p className="mt-3 leading-relaxed">
          <strong>Nota: {p.nota.toFixed(1).replace(".", ",")} / 10.</strong> {p.veredito}
        </p>

        <p className="mt-8">
          <Link href="/loja/mercado-livre" className="font-medium text-[#0b57d0] hover:underline">
            ← Voltar para todos os reviews
          </Link>
        </p>
      </article>

      {/* Barra fixa no rodapé */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#e0e3e7] bg-white/95 shadow-[0_-4px_16px_rgba(0,0,0,0.10)] backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{p.nome}</p>
            <p className="text-lg font-medium leading-tight">
              {formatBRL(p.precoBRL)}
              <span className="ml-2 text-xs font-normal text-[#74777f]">
                verificado em {formatDataBR(p.precoVerificadoEm)}
              </span>
            </p>
          </div>
          {urlCompra ? (
            <a
              href={urlCompra}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="flex h-12 shrink-0 items-center justify-center rounded-full bg-[#0b57d0] px-5 text-sm font-medium text-white shadow-md hover:bg-[#0842a0] sm:px-8"
            >
              Ver no Mercado Livre
            </a>
          ) : (
            <span
              title="O link de afiliado deste produto ainda está sendo gerado"
              className="flex h-12 shrink-0 cursor-not-allowed items-center justify-center rounded-full bg-[#e0e3e7] px-5 text-sm font-medium text-[#74777f] sm:px-8"
            >
              Link em breve
            </span>
          )}
        </div>
      </div>
    </main>
  );
}
