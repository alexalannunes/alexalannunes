"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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

const PAGINA = 12;

const NUM =
  "[font-family:'IBM_Plex_Sans',Inter,-apple-system,sans-serif] [font-variant-numeric:tabular-nums]";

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

function desconto(p: Produto): number | null {
  if (!p.precoAntigoBRL || p.precoAntigoBRL <= p.precoBRL) return null;
  return Math.round((1 - p.precoBRL / p.precoAntigoBRL) * 100);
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
  const [visiveis, setVisiveis] = useState(PAGINA);
  const sentinelaRef = useRef<HTMLDivElement>(null);

  // Qualquer mudança de filtro, busca ou ordem volta para a primeira página.
  useEffect(() => {
    setVisiveis(PAGINA);
  }, [busca, categoria, faixa, notaMinima, ordem]);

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

  const temMais = visiveis < filtrados.length;

  // Scroll infinito: quando a sentinela entra na tela, revela a próxima página.
  useEffect(() => {
    const alvo = sentinelaRef.current;
    if (!alvo || !temMais) return;
    const observador = new IntersectionObserver(
      (entradas) => {
        if (entradas[0].isIntersecting) {
          setVisiveis((v) => v + PAGINA);
        }
      },
      { rootMargin: "600px 0px" },
    );
    observador.observe(alvo);
    return () => observador.disconnect();
  }, [temMais, filtrados.length]);

  const limpar = () => {
    setBusca("");
    setCategoria("Todas");
    setFaixa("todas");
    setNotaMinima(0);
    setOrdem("relevancia");
  };

  const selectCls =
    "h-10 rounded-md border border-[#2b3139] bg-[#1e2329] px-3 text-sm text-[#eaecef] outline-none focus:border-[#fcd535] focus:ring-2 focus:ring-[#fcd535]/30";

  return (
    <div>
      {/* Busca + ordenação */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Buscar produtos</span>
          <span
            aria-hidden
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-[#707a8a]"
          >
            ⌕
          </span>
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por produto ou marca…"
            className="h-12 w-full rounded-lg border border-[#2b3139] bg-[#1e2329] pl-11 pr-4 text-base text-[#eaecef] placeholder:text-[#707a8a] outline-none focus:border-[#fcd535] focus:ring-2 focus:ring-[#fcd535]/30"
          />
        </label>
        <label className="flex items-center gap-2 text-sm font-medium text-[#929aa5]">
          Ordenar
          <select
            value={ordem}
            onChange={(e) => setOrdem(e.target.value as Ordem)}
            className={selectCls}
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
              className={`h-9 shrink-0 rounded-md px-4 text-sm font-semibold transition-colors ${
                ativo
                  ? "bg-[#fcd535] text-[#181a20] hover:bg-[#f0b90b]"
                  : "bg-[#1e2329] text-[#eaecef] hover:bg-[#2b3139]"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      {/* Filtros */}
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-sm text-[#929aa5]">
          Preço
          <select
            value={faixa}
            onChange={(e) => setFaixa(e.target.value as FaixaPreco)}
            className={selectCls}
          >
            {FAIXAS.map((f) => (
              <option key={f.value} value={f.value}>
                {f.label}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm text-[#929aa5]">
          Nota mínima
          <select
            value={notaMinima}
            onChange={(e) => setNotaMinima(Number(e.target.value))}
            className={selectCls}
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
            className="h-10 rounded-md px-4 text-sm font-semibold text-[#fcd535] hover:bg-[#1e2329]"
          >
            Limpar filtros
          </button>
        )}
      </div>

      <p className="mt-6 text-sm text-[#707a8a]" aria-live="polite">
        <span className={`${NUM} font-semibold text-[#eaecef]`}>{filtrados.length}</span>{" "}
        {filtrados.length === 1 ? "produto encontrado" : "produtos encontrados"}
      </p>

      {filtrados.length === 0 ? (
        <div className="mt-6 rounded-xl bg-[#1e2329] p-10 text-center">
          <p className="text-lg font-semibold text-white">Nada por aqui com esses filtros.</p>
          <p className="mt-2 text-sm text-[#929aa5]">
            Tenta outra busca ou limpa os filtros para ver a lista completa.
          </p>
          <button
            type="button"
            onClick={limpar}
            className="mt-6 h-11 rounded-md bg-[#fcd535] px-6 text-sm font-semibold text-[#181a20] hover:bg-[#f0b90b]"
          >
            Ver todos os produtos
          </button>
        </div>
      ) : (
        <ul className="mt-4 columns-2 gap-2 sm:gap-4 lg:columns-3">
          {filtrados.slice(0, visiveis).map((p) => {
            const off = desconto(p);
            return (
              <li
                key={p.slug}
                className="mb-2 flex break-inside-avoid flex-col overflow-hidden rounded-xl bg-[#1e2329] transition-colors hover:bg-[#232a31] sm:mb-4"
              >
                <Link href={`/loja/mercado-livre/${p.slug}`} className="block p-2 pb-0 sm:p-3 sm:pb-0">
                  <span className="block overflow-hidden rounded-lg bg-white">
                    <img
                      src={p.imagem}
                      alt={p.imagemAlt}
                      loading="lazy"
                      className="max-h-[420px] w-full object-contain p-3 sm:p-4"
                    />
                  </span>
                </Link>
                <div className="flex flex-1 flex-col p-3 sm:p-5">
                  <div className="flex items-center gap-2">
                    <span className="hidden rounded bg-[#2b3139] px-2 py-1 text-xs font-semibold text-[#fcd535] sm:inline">
                      {p.categoria}
                    </span>
                    <span className={`${NUM} text-sm font-semibold text-[#eaecef]`}>
                      ★ {p.nota.toFixed(1).replace(".", ",")} / 10
                    </span>
                    {off && (
                      <span className={`${NUM} ml-auto text-sm font-semibold text-[#0ecb81]`}>
                        ▼ {off}%
                      </span>
                    )}
                  </div>
                  <h2 className="mt-3 text-sm font-semibold leading-snug text-white sm:text-lg">
                    <Link
                      href={`/loja/mercado-livre/${p.slug}`}
                      className="hover:text-[#fcd535]"
                    >
                      {p.nome}
                    </Link>
                  </h2>
                  <p className="mt-1 text-sm text-[#707a8a]">{p.marca}</p>
                  <p className="mt-2 hidden text-sm leading-relaxed text-[#929aa5] sm:line-clamp-2">
                    {p.descricaoCurta}
                  </p>
                  {(p.vendidos || p.avaliacaoML) && (
                    <p className="mt-3 text-xs leading-relaxed text-[#707a8a]">
                      {p.vendidos}
                      {p.vendidos && p.avaliacaoML ? " • " : ""}
                      {p.avaliacaoML
                        ? `${p.avaliacaoML.toFixed(1).replace(".", ",")} ⭐`
                        : ""}
                      {p.totalAvaliacoesML
                        ? ` (${p.totalAvaliacoesML.toLocaleString("pt-BR")} avaliações)`
                        : ""}
                    </p>
                  )}
                  <div className="mt-4 flex flex-col items-start gap-0.5">
                    {p.precoAntigoBRL && (
                      <span className={`${NUM} text-sm text-[#707a8a] line-through`}>
                        {formatBRL(p.precoAntigoBRL)}
                      </span>
                    )}
                    <span className={`${NUM} text-lg font-bold leading-tight text-white sm:text-2xl`}>
                      {formatBRL(p.precoBRL)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#707a8a]">
                    Preço verificado em {formatDataBR(p.precoVerificadoEm)} · pode mudar
                  </p>
                  <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                    <Link
                      href={`/loja/mercado-livre/${p.slug}`}
                      className="flex min-h-11 flex-1 shrink-0 items-center justify-center rounded-md bg-[#2b3139] px-4 py-2.5 text-center text-sm font-semibold leading-tight text-white hover:bg-[#363f4a]"
                    >
                      Ler review
                    </Link>
                    {getUrlCompra(p) ? (
                      <a
                        href={getUrlCompra(p)!}
                        target="_blank"
                        rel="sponsored nofollow noopener"
                        className="flex min-h-11 flex-1 shrink-0 items-center justify-center rounded-md bg-[#fcd535] px-4 py-2.5 text-center text-sm font-semibold leading-tight text-[#181a20] hover:bg-[#f0b90b]"
                      >
                        Ver no Mercado Livre
                      </a>
                    ) : (
                      <span
                        title="O link de afiliado deste produto ainda está sendo gerado"
                        className="flex min-h-11 flex-1 shrink-0 cursor-not-allowed items-center justify-center rounded-md bg-[#3a3a1f] px-4 py-2.5 text-center text-sm font-semibold leading-tight text-[#707a8a]"
                      >
                        Link em breve
                      </span>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {temMais && (
        <div ref={sentinelaRef} className="mt-10 flex flex-col items-center gap-4">
          <p className="text-sm text-[#707a8a]" aria-live="polite">
            Mostrando{" "}
            <span className={`${NUM} font-semibold text-[#eaecef]`}>
              {Math.min(visiveis, filtrados.length)}
            </span>{" "}
            de {filtrados.length} produtos
          </p>
          <button
            type="button"
            onClick={() => setVisiveis((v) => v + PAGINA)}
            className="min-h-11 rounded-md bg-[#2b3139] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#363f4a]"
          >
            Carregar mais produtos
          </button>
        </div>
      )}
    </div>
  );
}

function formatDataBR(iso: string): string {
  const [ano, mes, dia] = iso.split("-").map(Number);
  const meses = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  return `${String(dia).padStart(2, "0")} ${meses[mes - 1]} ${ano}`;
}
