import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/lib/site";
import {
  formatBRL,
  formatDataBR,
  getImagens,
  getProduto,
  getUrlCompra,
  products,
} from "@/lib/products";
import { guias } from "@/lib/guias";
import { GaleriaProduto } from "@/components/reviews/galeria-produto";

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
      images: getImagens(p).map((url) => ({
        url,
        alt: p.imagemAlt,
      })),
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
      description: p.veredito,
      category: p.categoria,
      brand: { "@type": "Brand", name: p.marca },
      image: getImagens(p),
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
      className="min-h-screen bg-[#0b0e11] pb-44 text-[#eaecef] [font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif]"
      style={{ colorScheme: "dark" }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="border-b border-[#2b3139]">
        <div className="mx-auto flex h-16 max-w-3xl items-center gap-3 px-4 sm:px-6">
          <Link
            href="/loja/mercado-livre"
            aria-label="Voltar para a loja"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1e2329] text-[#fcd535] hover:bg-[#2b3139]"
          >
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
              <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
            </svg>
          </Link>
          <p className="truncate text-sm font-semibold text-[#707a8a]">
            <Link href="/loja/mercado-livre" className="text-[#fcd535] hover:underline">
              Reviews
            </Link>
            {" / "}
            {p.categoria}
          </p>
        </div>
      </header>
      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">

        <h1 className="mt-3 text-3xl font-bold leading-[1.15] tracking-[-0.3px] text-white sm:text-[40px]">
          {p.nome}: vale a pena?
        </h1>
        <p className="mt-3 text-sm text-[#707a8a]">
          Publicado em {formatDataBR(p.dataPublicacao)} · Atualizado em{" "}
          {formatDataBR(p.atualizadoEm)} · Nota editorial{" "}
          {p.nota.toFixed(1).replace(".", ",")} / 10
          {p.avaliacaoML ? ` · ${p.avaliacaoML.toFixed(1).replace(".", ",")} ★ no Mercado Livre` : ""}
          {p.totalAvaliacoesML
            ? ` (${p.totalAvaliacoesML.toLocaleString("pt-BR")} avaliações)`
            : ""}
          {p.vendidos ? ` · ${p.vendidos}` : ""}
        </p>

        <GaleriaProduto imagens={getImagens(p)} alt={p.imagemAlt} />

        <div className="mt-6 rounded-xl bg-[#1e2329] p-6">
          <p className="text-lg font-semibold text-white">
            Veredito: {p.nota.toFixed(1).replace(".", ",")} / 10
          </p>
          <p className="mt-2 leading-relaxed text-[#929aa5]">{p.veredito}</p>
          <div className="mt-4 flex flex-wrap items-baseline gap-2">
            {p.precoAntigoBRL && (
              <span className="text-base text-[#707a8a] line-through [font-family:'IBM_Plex_Sans',Inter,-apple-system,sans-serif] [font-variant-numeric:tabular-nums]">
                {formatBRL(p.precoAntigoBRL)}
              </span>
            )}
            {p.precoAntigoBRL && p.precoAntigoBRL > p.precoBRL && (
              <span className="text-sm font-semibold text-[#0ecb81] [font-family:'IBM_Plex_Sans',Inter,-apple-system,sans-serif] [font-variant-numeric:tabular-nums]">
                ▼ {Math.round((1 - p.precoBRL / p.precoAntigoBRL) * 100)}%
              </span>
            )}
            <span className="text-[32px] font-bold leading-none text-[#fcd535] [font-family:'IBM_Plex_Sans',Inter,-apple-system,sans-serif] [font-variant-numeric:tabular-nums]">{formatBRL(p.precoBRL)}</span>
            <span className="text-sm text-[#929aa5]">no Mercado Livre</span>
          </div>
          <p className="mt-1 text-xs text-[#707a8a]">
            Preço verificado em {formatDataBR(p.precoVerificadoEm)} e pode mudar.
            Confira no anúncio antes de comprar.
          </p>
        </div>

        <p className="mt-6 text-sm leading-relaxed text-[#707a8a]">
          Este review é baseado em especificações do fabricante e em avaliações de
          quem comprou no Mercado Livre. Preços verificados em{" "}
          {formatDataBR(p.precoVerificadoEm)} e podem mudar.
        </p>

        <h2 className="mt-12 text-2xl font-semibold text-white">Para quem é e para quem não é</h2>
        <p className="mt-3 leading-relaxed">
          <strong>Vale a pena se:</strong> {p.paraQuem}
        </p>
        <p className="mt-3 leading-relaxed">
          <strong>Pode não valer se:</strong> {p.paraQuemNao}
        </p>

        <h2 className="mt-12 text-2xl font-semibold text-white">Ficha técnica</h2>
        <div className="mt-4 overflow-hidden rounded-xl bg-[#1e2329]">
          <table className="w-full text-left text-sm">
            <tbody>
              {p.specs.map((s) => (
                <tr key={s.rotulo} className="border-b border-[#2b3139] last:border-0">
                  <th className="w-40 px-5 py-3 align-top font-medium text-[#707a8a]">
                    {s.rotulo}
                  </th>
                  <td className="px-5 py-3 text-[#eaecef]">{s.valor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="mt-12 text-2xl font-semibold text-white">Prós e contras</h2>
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          <div className="rounded-xl bg-[#1e2329] p-6">
            <h3 className="font-semibold text-[#0ecb81]">Prós</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#929aa5]">
              {p.pros.map((pro) => (
                <li key={pro}>{pro}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl bg-[#1e2329] p-6">
            <h3 className="font-semibold text-[#f6465d]">Contras</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#929aa5]">
              {p.contras.map((con) => (
                <li key={con}>{con}</li>
              ))}
            </ul>
          </div>
        </div>

        {p.comparativo && (
          <>
            <h2 className="mt-12 text-2xl font-semibold text-white">{p.comparativo.titulo}</h2>
            <div className="mt-4 overflow-x-auto rounded-xl bg-[#1e2329]">
              <table className="w-full min-w-[480px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#2b3139] bg-[#2b3139]">
                    <th className="px-5 py-3 font-semibold text-white"></th>
                    <th className="px-5 py-3 font-semibold text-white">{p.comparativo.colunas[0]}</th>
                    <th className="px-5 py-3 font-semibold text-white">{p.comparativo.colunas[1]}</th>
                  </tr>
                </thead>
                <tbody>
                  {p.comparativo.linhas.map((l) => (
                    <tr key={l.rotulo} className="border-b border-[#2b3139] last:border-0">
                      <th className="px-5 py-3 align-top font-medium text-[#707a8a]">{l.rotulo}</th>
                      <td className="px-5 py-3 align-top text-[#eaecef]">{l.a}</td>
                      <td className="px-5 py-3 align-top text-[#eaecef]">{l.b}</td>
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

        <h2 className="mt-12 text-2xl font-semibold text-white">Perguntas frequentes</h2>
        <div className="mt-4 space-y-4">
          {p.faq.map((f) => (
            <div
              key={f.pergunta}
              className="rounded-xl bg-[#1e2329] p-6"
            >
              <h3 className="font-semibold text-white">{f.pergunta}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#929aa5]">{f.resposta}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-12 text-2xl font-semibold text-white">Veredito final</h2>
        <p className="mt-3 leading-relaxed">
          <strong>Nota: {p.nota.toFixed(1).replace(".", ",")} / 10.</strong> {p.veredito}
        </p>

        {guias.some((g) => g.itens.some((item) => item.slug === p.slug)) && (
          <>
            <h2 className="mt-12 text-2xl font-semibold text-white">Veja também</h2>
            <ul className="mt-4 space-y-2">
              {guias
                .filter((g) => g.itens.some((item) => item.slug === p.slug))
                .map((g) => (
                  <li key={g.slug}>
                    <Link
                      href={`/loja/mercado-livre/guias/${g.slug}`}
                      className="font-semibold text-[#fcd535] hover:underline"
                    >
                      {g.titulo}
                    </Link>
                  </li>
                ))}
            </ul>
          </>
        )}

        <p className="mt-8">
          <Link
            href="/loja/mercado-livre"
            className="inline-flex items-center gap-2 font-semibold text-[#fcd535] hover:underline"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
              <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
            </svg>
            Voltar para todos os reviews
          </Link>
        </p>
      </article>

      {/* Barra fixa no rodapé */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#2b3139] bg-[#1e2329]/95 backdrop-blur">
        <div className="mx-auto flex max-w-3xl flex-col gap-2 px-4 py-3 sm:px-6">
          <p className="truncate text-sm font-semibold text-white">{p.nome}</p>
          {urlCompra ? (
            <a
              href={urlCompra}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="flex h-12 w-full items-center justify-center rounded-md bg-[#fcd535] px-5 text-base font-semibold text-[#181a20] hover:bg-[#f0b90b]"
            >
              Ver no Mercado Livre por {formatBRL(p.precoBRL)}
            </a>
          ) : (
            <span
              title="O link de afiliado deste produto ainda está sendo gerado"
              className="flex h-12 w-full cursor-not-allowed items-center justify-center rounded-md bg-[#3a3a1f] px-5 text-base font-semibold text-[#707a8a]"
            >
              Link em breve
            </span>
          )}
          <p className="text-center text-xs text-[#707a8a]">
            Preço verificado em {formatDataBR(p.precoVerificadoEm)} · pode mudar, confira
            no anúncio
          </p>
        </div>
      </div>
    </main>
  );
}
