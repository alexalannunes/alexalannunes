export const NAV_ITEMS = [
  { label: "Resultados", href: "#resultados" },
  { label: "Método", href: "#metodo" },
  { label: "Como trabalho", href: "#como-trabalho" },
  { label: "Stack", href: "#stack" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Contato", href: "#contato" },
] as const;

export const HERO_STATS = [
  {
    value: "127",
    label: "Compras reportadas pelo Meta Ads",
    detail: "em quatro campanhas próprias, em sites e WhatsApp",
  },
  {
    value: "R$ 1.060,37",
    label: "Investimento total registrado",
    detail: "no Gerenciador de Anúncios das quatro campanhas",
  },
  {
    value: "77.960",
    label: "Impressões reportadas",
    detail: "pelo Meta no período de 27/08 a 27/11/2026",
  },
] as const;

export const META_TOTALS = [
  { label: "CPA agregado", value: "R$ 8,35" },
  { label: "Menor CPA", value: "R$ 5,22" },
  { label: "Campanhas para sites", value: "2" },
  { label: "Campanhas para WhatsApp", value: "2" },
] as const;

export const SITE_CAMPAIGNS = [
  {
    name: "PACK 01",
    investment: "R$ 389,19",
    purchases: "43",
    cpa: "R$ 9,05",
    ctr: "1,78%",
  },
  {
    name: "PACK 05",
    investment: "R$ 224,41",
    purchases: "43",
    cpa: "R$ 5,22",
    ctr: "1,40%",
  },
] as const;

export const WHATSAPP_CAMPAIGNS = [
  {
    name: "200",
    investment: "R$ 307,19",
    purchases: "25",
    cpa: "R$ 12,29",
    ctr: "1,96%",
  },
  {
    name: "COZINHA SAUDÁVEL VIDEO 9",
    investment: "R$ 139,58",
    purchases: "16",
    cpa: "R$ 8,72",
    ctr: "0,51%",
  },
] as const;

export const VIDEO_METRICS = [
  { label: "Conversas iniciadas", value: "46" },
  { label: "Custo por conversa", value: "R$ 3,03" },
  {
    label: "Reproduções de vídeo de 3 segundos por impressão",
    value: "35,81%",
  },
] as const;

export const X1_RESULTS = [
  { value: "3.000+", label: "Leads iniciados no WhatsApp" },
  { value: "536", label: "Vendas registradas como pagas" },
  { value: "R$ 9.648", label: "Receita estimada da operação" },
  { value: "R$ 18", label: "Ticket médio estimado" },
  { value: "R$ 5.600", label: "Investimento total informado em anúncios" },
] as const;

export const X1_OPERATION_STEPS = [
  {
    number: "01",
    title: "Aquisição",
    description: "Campanhas de Meta Ads direcionadas ao WhatsApp.",
  },
  {
    number: "02",
    title: "Entrada",
    description: "Potenciais compradores iniciavam conversas.",
  },
  {
    number: "03",
    title: "Automação",
    description: "Fluxo de mensagens estruturado no ZapData.",
  },
  {
    number: "04",
    title: "Oferta",
    description: "Apresentação e entrega do produto principal.",
  },
  {
    number: "05",
    title: "Monetização",
    description:
      "Solicitação de pagamento via Pix e ofertas adicionais de upsell.",
  },
  {
    number: "06",
    title: "Controle",
    description:
      "Identificação e marcação manual dos pagamentos no WhatsApp Business.",
  },
] as const;

export const ACQUISITION_JOURNEYS = [
  {
    title: "Aquisição para sites",
    steps: "Anúncio → Página de destino → Evento de conversão.",
  },
  {
    title: "Aquisição para WhatsApp",
    steps: "Anúncio → Conversa → Automação/atendimento → Oportunidade de venda.",
  },
] as const;

export const WORK_POINTS = [
  "Estruturação de campanhas conforme os objetivos de aquisição e conversão.",
  "Testes de criativos, formatos e abordagens de comunicação.",
  "Monitoramento de CTR, CPC, CPM, CPA e eventos de conversão.",
  "Análise dos resultados para identificar oportunidades de melhoria.",
  "Avaliação da jornada entre anúncio, página, conversa e compra.",
] as const;

export const STACK_GROUPS = [
  {
    title: "Aquisição",
    items: [
      { name: "Meta Ads", description: "Campanhas de aquisição e conversão." },
      {
        name: "Google Ads — Rede de Pesquisa",
        description: "Captação de demanda ativa.",
      },
    ],
  },
  {
    title: "Mensuração e rastreamento",
    items: [
      { name: "Meta Pixel", description: "Coleta de eventos no site." },
      {
        name: "Gerenciador de Eventos da Meta",
        description: "Leitura e organização dos eventos.",
      },
      { name: "Google Analytics 4", description: "Análise de comportamento e tráfego." },
      { name: "UTMify", description: "Organização de parâmetros de campanha." },
      { name: "Parâmetros UTM", description: "Rastreamento de origem e campanha." },
      {
        name: "API de Conversões (CAPI)",
        description: "Experiência parcial.",
      },
    ],
  },
  {
    title: "Automação e plataformas de vendas",
    items: [
      { name: "ZapData", description: "Fluxos automatizados de mensagens." },
      { name: "Webhooks", description: "Integração entre plataformas." },
      {
        name: "Hotmart, Kiwify e Cakto",
        description: "Plataformas de produtos digitais e checkout.",
      },
      {
        name: "Pagamento Pix em páginas próprias",
        description: "Integração de pagamento em páginas desenvolvidas.",
      },
    ],
  },
  {
    title: "Tecnologia",
    items: [
      {
        name: "HTML e CSS",
        description: "Estrutura, layout e responsividade.",
      },
      {
        name: "JavaScript e TypeScript",
        description: "Interação, integrações e desenvolvimento com tipos.",
      },
      {
        name: "Aplicações web",
        description: "Construção de interfaces e sistemas.",
      },
      {
        name: "Interfaces e integrações entre sistemas",
        description: "Conexão entre ferramentas e operação.",
      },
    ],
  },
] as const;

export const EXPERIENCE = [
  {
    company: "AVANTSOFT",
    role: "Desenvolvedor Front-End Pleno",
    items: [
      "Desenvolvimento de sistemas web e dashboards.",
      "Construção de interfaces e componentes reutilizáveis.",
      "Otimização de performance e gerenciamento de estados.",
    ],
  },
  {
    company: "VENTURUS",
    role: "Desenvolvedor Front-End",
    items: [
      "Desenvolvimento de aplicações com React e TypeScript.",
      "Testes automatizados.",
      "Performance, acessibilidade e experiência do usuário.",
    ],
  },
] as const;

export const SKILL_GROUPS = [
  {
    title: "Estratégia",
    items: [
      "Estruturação de funis de vendas",
      "Estratégias de aquisição e conversão",
      "Copywriting e criação de ofertas",
    ],
  },
  {
    title: "Performance",
    items: [
      "Testes de criativos em imagem e vídeo",
      "Análise de CPA, CTR, CPC, CPM e ROAS",
    ],
  },
  {
    title: "Conversão",
    items: [
      "Landing pages e páginas de vendas",
      "Upsell e order bump",
      "Automação de atendimento e vendas via WhatsApp",
    ],
  },
] as const;

export const CONTACT = {
  email: "alexalannunes@gmail.com",
  linkedin: "https://www.linkedin.com/in/alexalannunes/",
  website: "https://alexalannunes.com",
} as const;
