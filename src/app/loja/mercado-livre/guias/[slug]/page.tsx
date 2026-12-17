import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/lib/site";
import { formatBRL, formatDataBR, getProduto, getUrlCompra } from "@/lib/products";
import { getGuia, guias } from "@/lib/guias";

export function generateStaticParams() {
  return guias.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guia = getGuia(slug);
  if (!guia) return {};
  const url = `${SITE_URL}/loja/mercado-livre/guias/${guia.slug}`;
  return {
    title: guia.titulo,
    description: guia.descricao,
    alternates: { canonical: url },
    openGraph: {
      title: guia.titulo,
      description: guia.descricao,
      url,
      type: "article",
    },
  };
}

const NUM =
  "[font-family:'IBM_Plex_Sans',Inter,-apple-system,sans-serif] [font-variant-numeric:tabular-nums]";

export default async function GuiaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guia = getGuia(slug);
  if (!guia) notFound();

  const itens = guia.itens
    .map((item) => ({ ...item, produto: getProduto(item.slug) }))
    .filter((item) => item.produto);

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: guia.titulo,
    description: guia.descricao,
    itemListElement: itens.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/loja/mercado-livre/${item.produto!.slug}`,
      name: item.produto!.nome,
    })),
  };

  const outrosGuias = guias.filter((g) => g.slug !== guia.slug);

  return (
    <main
      className="min-h-screen bg-[#0b0e11] text-[#eaecef] [font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif]"
      style={{ colorScheme: "dark" }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }}
      />
      <header className="border-b border-[#2b3139]">
        <div className="mx-auto flex h-16 max-w-5xl items-center gap-3 px-4 sm:px-6">
          <Link
            href="/loja/mercado-livre/guias"
            aria-label="Voltar para os guias"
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
            <Link href="/loja/mercado-livre/guias" className="text-[#fcd535] hover:underline">
              Guias
            </Link>
          </p>
        </div>
      </header>

      <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <h1 className="text-3xl font-bold leading-[1.15] tracking-[-0.3px] text-white sm:text-[40px]">
          {guia.titulo}
        </h1>
        <p className="mt-4 max-w-3xl leading-relaxed text-[#929aa5]">{guia.intro}</p>

        <h2 className="mt-12 text-2xl font-semibold text-white">Comparativo rápido</h2>
        <div className="mt-4 overflow-x-auto rounded-xl bg-[#1e2329]">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#2b3139] bg-[#2b3139]">
                <th className="px-5 py-3 font-semibold text-white">Produto</th>
                <th className="px-5 py-3 font-semibold text-white">Preço</th>
                <th className="px-5 py-3 font-semibold text-white">Nota</th>
                <th className="px-5 py-3 font-semibold text-white">Vendas e avaliação</th>
              </tr>
            </thead>
            <tbody>
              {itens.map((item) => {
                const p = item.produto!;
                return (
                  <tr key={p.slug} className="border-b border-[#2b3139] last:border-0">
                    <td className="px-5 py-3">
                      <Link
                        href={`/loja/mercado-livre/${p.slug}`}
                        className="font-semibold text-white hover:text-[#fcd535]"
                      >
                        {p.nome}
                      </Link>
                    </td>
                    <td className={`px-5 py-3 font-bold text-[#fcd535] ${NUM}`}>
                      {formatBRL(p.precoBRL)}
                    </td>
                    <td className={`px-5 py-3 text-[#eaecef] ${NUM}`}>
                      {p.nota.toFixed(1).replace(".", ",")} / 10
                    </td>
                    <td className="px-5 py-3 text-[#929aa5]">
                      {p.vendidos}
                      {p.avaliacaoML
                        ? ` • ${p.avaliacaoML.toFixed(1).replace(".", ",")} ⭐`
                        : ""}
                      {p.totalAvaliacoesML
                        ? ` (${p.totalAvaliacoesML.toLocaleString("pt-BR")} avaliações)`
                        : ""}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-[#707a8a]">
          Preços verificados no Mercado Livre nas datas dos reviews e sujeitos a mudança.
          Confira no anúncio antes de comprar.
        </p>

        <h2 className="mt-12 text-2xl font-semibold text-white">Um por um</h2>
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {itens.map((item, i) => {
            const p = item.produto!;
            const urlCompra = getUrlCompra(p);
            return (
              <li key={p.slug} className="flex flex-col rounded-xl bg-[#1e2329] p-5">
                <Link href={`/loja/mercado-livre/${p.slug}`} className="block">
                  <span className="block overflow-hidden rounded-lg bg-white">
                    <img
                      src={p.imagem}
                      alt={p.imagemAlt}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-contain p-4"
                    />
                  </span>
                </Link>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-[#707a8a]">
                  {i + 1}. {p.categoria}
                </p>
                <h3 className="mt-1 text-lg font-semibold leading-snug text-white">
                  <Link href={`/loja/mercado-livre/${p.slug}`} className="hover:text-[#fcd535]">
                    {p.nome}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#929aa5]">{item.destaque}</p>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#707a8a]">
                  {p.veredito}
                </p>
                <div className="mt-4 flex flex-col items-start gap-0.5">
                  {p.precoAntigoBRL && p.precoAntigoBRL > p.precoBRL && (
                    <span className={`text-sm text-[#707a8a] line-through ${NUM}`}>
                      {formatBRL(p.precoAntigoBRL)}
                    </span>
                  )}
                  <span className={`text-2xl font-bold leading-tight text-white ${NUM}`}>
                    {formatBRL(p.precoBRL)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#707a8a]">
                  Preço verificado em {formatDataBR(p.precoVerificadoEm)} · pode mudar
                </p>
                <div className="mt-5 flex gap-2">
                  <Link
                    href={`/loja/mercado-livre/${p.slug}`}
                    className="flex min-h-11 flex-1 shrink-0 items-center justify-center rounded-md bg-[#2b3139] px-4 py-2.5 text-center text-sm font-semibold leading-tight text-white hover:bg-[#363f4a]"
                  >
                    Ler review
                  </Link>
                  {urlCompra ? (
                    <a
                      href={urlCompra}
                      target="_blank"
                      rel="sponsored nofollow noopener"
                      className="flex min-h-11 flex-1 shrink-0 items-center justify-center rounded-md bg-[#fcd535] px-4 py-2.5 text-center text-sm font-semibold leading-tight text-[#181a20] hover:bg-[#f0b90b]"
                    >
                      Ver no Mercado Livre
                    </a>
                  ) : (
                    <span className="flex min-h-11 flex-1 shrink-0 cursor-not-allowed items-center justify-center rounded-md bg-[#3a3a1f] px-4 py-2.5 text-center text-sm font-semibold leading-tight text-[#707a8a]">
                      Link em breve
                    </span>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        <h2 className="mt-12 text-2xl font-semibold text-white">Outros guias</h2>
        <ul className="mt-4 space-y-2">
          {outrosGuias.map((g) => (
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
      </article>
    </main>
  );
}
