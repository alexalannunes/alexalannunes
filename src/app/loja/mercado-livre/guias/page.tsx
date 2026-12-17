import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import { guias } from "@/lib/guias";

export const metadata: Metadata = {
  title: "Guias de compra tech | Reviews Mercado Livre",
  description:
    "Guias e comparativos para escolher produto tech sem gastar à toa: home office, casa inteligente, setup gamer e achados até R$ 200.",
  alternates: { canonical: `${SITE_URL}/loja/mercado-livre/guias` },
  openGraph: {
    title: "Guias de compra tech",
    description:
      "Seleções e comparativos com os produtos mais vendidos do Mercado Livre, preço verificado e review completo de cada item.",
    url: `${SITE_URL}/loja/mercado-livre/guias`,
    type: "website",
  },
};

export default function GuiasPage() {
  return (
    <main
      className="min-h-screen bg-[#0b0e11] text-[#eaecef] [font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif]"
      style={{ colorScheme: "dark" }}
    >
      <header className="border-b border-[#2b3139]">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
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
            Guias
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
          Guias de compra <span className="text-[#fcd535]">sem enrolação</span>
        </h1>
        <p className="mt-4 max-w-3xl leading-relaxed text-[#929aa5]">
          Seleções e comparativos montados só com produto que já tem review na lojinha,
          com preço verificado no Mercado Livre. Escolha o guia, compare na tabela e
          abra o review completo do item que fizer sentido para você.
        </p>

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {guias.map((g) => (
            <li key={g.slug} className="rounded-xl bg-[#1e2329] p-6">
              <h2 className="text-xl font-semibold leading-snug text-white">
                <Link href={`/loja/mercado-livre/guias/${g.slug}`} className="hover:text-[#fcd535]">
                  {g.titulo}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#929aa5]">{g.descricao}</p>
              <p className="mt-4 text-sm font-semibold text-[#fcd535]">
                {g.itens.length} produtos comparados
              </p>
              <Link
                href={`/loja/mercado-livre/guias/${g.slug}`}
                className="mt-4 flex h-11 items-center justify-center rounded-md bg-[#fcd535] px-4 text-sm font-semibold text-[#181a20] hover:bg-[#f0b90b]"
              >
                Ver o guia
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
