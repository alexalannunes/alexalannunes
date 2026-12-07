"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { formatBRL, getUrlCompra, type Produto } from "@/lib/products";

type Ordem = "relevancia" | "menor-preco" | "maior-preco" | "maior-nota" | "mais-vendidos";
type FaixaPreco = "todas" | "ate-200" | "200-500" | "500-1000" | "acima-1000";

const ORDENS: { value: Ordem; label: string }[] = [
  { value: "relevancia", label: "Relevância" },
  { value: "menor-preco", label: "Menor preço" },
  { value: "maior-preco", label: "Maior preço" },
  { value: "maior-nota", label: "Maior nota" },
  { value: "mais-vendidos", label: "Mais vendidos" },
];

const FAIXAS: { value: FaixaPreco; label: string }[] = [
  { value: "todas", label: "Qualquer preço" },
  { value: "ate-200", label: "Até R$ 200" },
  { value: "200-500", label: "R$ 200 a R$ 500" },
  { value: "500-1000", label: "R$ 500 a R$ 1.000" },
  { value: "acima-1000", label: "Acima de R$ 1.000" },
];

function passaNaFaixa(preco: number, faixa: FaixaPreco): boolean {
  switch (faixa) {
    case "ate-200":
      return preco <= 200;
    case "200-500":
      return preco > 200 && preco <= 500;
    case "500-1000":
      return preco > 500 && preco <= 1000;
    case "acima-1000":
      return preco > 1000;
    default:
      return true;
  }
}

export default function LojaReviews({
  produtos,
  categorias,
}: {
  produtos: Produto[];
  categorias: string[];
}) {
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const [faixa, setFaixa] = useState<FaixaPreco>("todas");
  const [notaMinima, setNotaMinima] = useState(0);
  const [ordem, setOrdem] = useState<Ordem>("relevancia");

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    const lista = produtos.filter((p) => {
      if (categoria !== "Todas" && p.categoria !== categoria) return false;
      if (!passaNaFaixa(p.precoBRL, faixa)) return false;
      if (p.nota < notaMinima) return false;
      if (!termo) return true;
      const alvo = `${p.nome} ${p.marca} ${p.categoria} ${p.palavrasChave.join(" ")}`.toLowerCase();
      return termo.split(/\s+/).every((parte) => alvo.includes(parte));
    });

    // "Mais vendidos": o Mercado Livre não expõe o número exato de vendas em
    // todos os anúncios; usa o total de avaliações como proxy.
    switch (ordem) {
      case "menor-preco":
        return [...lista].sort((a, b) => a.precoBRL - b.precoBRL);
      case "maior-preco":
        return [...lista].sort((a, b) => b.precoBRL - a.precoBRL);
      case "maior-nota":
        return [...lista].sort((a, b) => b.nota - a.nota);
      case "mais-vendidos":
        return [...lista].sort(
          (a, b) => (b.totalAvaliacoesML ?? 0) - (a.totalAvaliacoesML ?? 0),
        );
      default:
        return lista;
    }
  }, [produtos, busca, categoria, faixa, notaMinima, ordem]);

  const limpar = () => {
    setBusca("");
    setCategoria("Todas");
    setFaixa("todas");
    setNotaMinima(0);
    setOrdem("relevancia");
  };

  return (
    <div>
      {/* Busca + ordenação */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Buscar produtos</span>
          <span aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-[#44474e]">
            ⌕
          </span>
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por produto ou marca…"
            className="h-14 w-full rounded-full border border-[#74777f] bg-white pl-11 pr-4 text-base text-[#1b1b1f] placeholder:text-[#44474e] shadow-sm outline-none focus:border-[#0b57d0] focus:ring-2 focus:ring-[#0b57d0]/20"
          />
        </label>
        <label className="flex items-center gap-2 text-sm font-medium text-[#44474e]">
          Ordenar
          <select
            value={ordem}
            onChange={(e) => setOrdem(e.target.value as Ordem)}
            className="h-11 rounded-full border border-[#74777f] bg-white px-3 text-sm text-[#1b1b1f] shadow-sm outline-none focus:border-[#0b57d0]"
          >
            {ORDENS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Categorias */}
      <div className="mt-4 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {["Todas", ...categorias].map((c) => {
          const ativo = categoria === c;
          return (
            <button
              key={c}
              type="button"
              onClick={() => setCategoria(c)}
              aria-pressed={ativo}
              className={`h-9 shrink-0 rounded-lg border px-4 text-sm font-medium transition-colors ${
                ativo
                  ? "border-transparent bg-[#0b57d0] text-white shadow-md"
                  : "border-[#74777f] bg-white text-[#1b1b1f] hover:bg-[#e8eef7]"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      {/* Filtros */}
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-sm text-[#44474e]">
          Preço
          <select
            value={faixa}
            onChange={(e) => setFaixa(e.target.value as FaixaPreco)}
            className="h-10 rounded-full border border-[#74777f] bg-white px-3 text-sm text-[#1b1b1f] shadow-sm outline-none focus:border-[#0b57d0]"
          >
            {FAIXAS.map((f) => (
              <option key={f.value} value={f.value}>
                {f.label}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm text-[#44474e]">
          Nota mínima
          <select
            value={notaMinima}
            onChange={(e) => setNotaMinima(Number(e.target.value))}
            className="h-10 rounded-full border border-[#74777f] bg-white px-3 text-sm text-[#1b1b1f] shadow-sm outline-none focus:border-[#0b57d0]"
          >
            <option value={0}>Qualquer nota</option>
            <option value={8.5}>8,5 ou mais</option>
            <option value={9}>9,0 ou mais</option>
          </select>
        </label>
        {(busca || categoria !== "Todas" || faixa !== "todas" || notaMinima > 0) && (
          <button
            type="button"
            onClick={limpar}
            className="h-10 rounded-full px-4 text-sm font-medium text-[#0b57d0] hover:bg-[#e8eef7]"
          >
            Limpar filtros
          </button>
        )}
      </div>

      <p className="mt-6 text-sm text-[#44474e]" aria-live="polite">
        {filtrados.length === 1
          ? "1 produto encontrado"
          : `${filtrados.length} produtos encontrados`}
      </p>

      {filtrados.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-[#e0e3e7] bg-white p-10 text-center shadow-sm">
          <p className="text-lg font-medium text-[#1b1b1f]">Nada por aqui com esses filtros.</p>
          <p className="mt-2 text-sm text-[#44474e]">
            Tenta outra busca ou limpa os filtros para ver a lista completa.
          </p>
          <button
            type="button"
            onClick={limpar}
            className="mt-6 h-11 rounded-full bg-[#0b57d0] px-6 text-sm font-medium text-white shadow-md hover:bg-[#0842a0]"
          >
            Ver todos os produtos
          </button>
        </div>
      ) : (
        <ul className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtrados.map((p) => (
            <li
              key={p.slug}
              className="flex flex-col overflow-hidden rounded-3xl border border-[#e0e3e7] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.12),0_2px_8px_rgba(0,0,0,0.08)] transition-shadow hover:shadow-[0_2px_4px_rgba(0,0,0,0.14),0_8px_20px_rgba(0,0,0,0.12)]"
            >
              <Link href={`/loja/mercado-livre/${p.slug}`} className="block bg-[#f2f0ed]">
                <img
                  src={p.imagem}
                  alt={p.imagemAlt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-contain p-4"
                />
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-[#e8eef7] px-2 py-1 text-xs font-medium text-[#0b57d0]">
                    {p.categoria}
                  </span>
                  <span className="text-sm font-medium text-[#44474e]">
                    ★ {p.nota.toFixed(1).replace(".", ",")} / 10
                  </span>
                </div>
                <h2 className="mt-3 text-lg font-medium leading-snug text-[#1b1b1f]">
                  <Link href={`/loja/mercado-livre/${p.slug}`} className="hover:text-[#0b57d0] hover:underline">
                    {p.nome}
                  </Link>
                </h2>
                <p className="mt-1 text-sm text-[#44474e]">{p.marca}</p>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#44474e]">
                  {p.descricaoCurta}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#44474e]">
                  {p.vendidos && <span>{p.vendidos} no ML</span>}
                  {p.avaliacaoML && (
                    <span>
                      {p.avaliacaoML.toFixed(1).replace(".", ",")} ★ no Mercado Livre
                      {p.totalAvaliacoesML ? ` (${p.totalAvaliacoesML.toLocaleString("pt-BR")} avaliações)` : ""}
                    </span>
                  )}
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  {p.precoAntigoBRL && (
                    <span className="text-sm text-[#74777f] line-through">
                      {formatBRL(p.precoAntigoBRL)}
                    </span>
                  )}
                  <span className="text-2xl font-medium text-[#1b1b1f]">{formatBRL(p.precoBRL)}</span>
                </div>
                <p className="mt-1 text-xs text-[#74777f]">
                  Preço verificado em {formatDataBR(p.precoVerificadoEm)} · pode mudar
                </p>
                <div className="mt-5 flex gap-2">
                  <Link
                    href={`/loja/mercado-livre/${p.slug}`}
                    className="flex h-11 flex-1 items-center justify-center rounded-full border border-[#0b57d0] px-4 text-sm font-medium text-[#0b57d0] hover:bg-[#e8eef7]"
                  >
                    Ler review
                  </Link>
                  {getUrlCompra(p) ? (
                    <a
                      href={getUrlCompra(p)!}
                      target="_blank"
                      rel="sponsored nofollow noopener"
                      className="flex h-11 flex-1 items-center justify-center rounded-full bg-[#0b57d0] px-4 text-center text-sm font-medium text-white shadow-md hover:bg-[#0842a0]"
                    >
                      Ver no Mercado Livre
                    </a>
                  ) : (
                    <span
                      title="O link de afiliado deste produto ainda está sendo gerado"
                      className="flex h-11 flex-1 cursor-not-allowed items-center justify-center rounded-full bg-[#e0e3e7] px-4 text-center text-sm font-medium text-[#74777f]"
                    >
                      Link em breve
                    </span>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function formatDataBR(iso: string): string {
  const [ano, mes, dia] = iso.split("-").map(Number);
  return new Date(ano, mes - 1, dia).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}
