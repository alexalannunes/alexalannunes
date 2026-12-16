import productsData from "../../content/products.json";

export interface Spec {
  rotulo: string;
  valor: string;
}

export interface FaqItem {
  pergunta: string;
  resposta: string;
}

export interface Comparativo {
  titulo: string;
  colunas: [string, string];
  linhas: { rotulo: string; a: string; b: string }[];
  resumo: string;
}

export interface Produto {
  slug: string;
  nome: string;
  marca: string;
  categoria: string;
  precoBRL: number;
  precoAntigoBRL: number | null;
  precoVerificadoEm: string;
  nota: number;
  avaliacaoML: number | null;
  totalAvaliacoesML: number | null;
  vendidos: string | null;
  imagem: string;
  imagens?: string[];
  imagemAlt: string;
  urlMercadoLivre: string | null;
  linkAfiliado: string | null;
  descricaoCurta: string;
  veredito: string;
  paraQuem: string;
  paraQuemNao: string;
  pros: string[];
  contras: string[];
  specs: Spec[];
  comparativo: Comparativo | null;
  faq: FaqItem[];
  dataPublicacao: string;
  atualizadoEm: string;
  palavrasChave: string[];
}

export const products: Produto[] = productsData as Produto[];

export function getProduto(slug: string): Produto | undefined {
  return products.find((p) => p.slug === slug);
}

export function getCategorias(): string[] {
  return Array.from(new Set(products.map((p) => p.categoria))).sort((a, b) =>
    a.localeCompare(b, "pt-BR"),
  );
}

/** Fotos do produto: galeria quando existe, senão só a foto principal. */
export function getImagens(p: Produto): string[] {
  const fotos = (p.imagens ?? []).filter(Boolean);
  return fotos.length > 0 ? fotos : [p.imagem].filter(Boolean);
}

/** URL de compra: link de afiliado quando existe, senão o anúncio do ML. */
export function getUrlCompra(p: Produto): string | null {
  return p.linkAfiliado ?? p.urlMercadoLivre;
}

export function formatBRL(valor: number): string {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function formatDataBR(iso: string): string {
  const [ano, mes, dia] = iso.split("-").map(Number);
  const meses = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  return `${String(dia).padStart(2, "0")} ${meses[mes - 1]} ${ano}`;
}
