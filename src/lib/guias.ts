export type GuiaItem = {
  slug: string;
  destaque: string;
};

export type Guia = {
  slug: string;
  titulo: string;
  descricao: string;
  intro: string;
  itens: GuiaItem[];
};

export const guias: Guia[] = [
  {
    slug: "melhores-produtos-para-home-office",
    titulo: "Melhores produtos para home office em 2026",
    descricao:
      "Cadeira, monitor, mouse, teclado, webcam e headset para montar o home office sem gastar à toa. Preços verificados no Mercado Livre e review completo de cada produto.",
    intro:
      "Montar o home office certo não é comprar tudo de uma vez, é acertar nas peças que você usa o dia inteiro. Esta seleção junta os produtos mais vendidos do Mercado Livre que já passaram pela lojinha, do básico que resolve ao upgrade que faz diferença. Cada item tem review completo com prós, contras e preço verificado, para você comparar antes de fechar.",
    itens: [
      { slug: "cadeira-ergonomica-luvinco-genebra-b500", destaque: "A base do setup. Quem passa o dia sentado sente a diferença no fim da semana." },
      { slug: "monitor-lg-24ms500-b", destaque: "Tela maior para trabalhar com duas janelas sem apertar os olhos." },
      { slug: "logitech-mx-master-3s", destaque: "O mouse de quem trabalha com planilha, design ou código o dia todo." },
      { slug: "redragon-kumara-k552", destaque: "Teclado mecânico compacto que não ocupa a mesa inteira." },
      { slug: "webcam-logitech-brio-100", destaque: "Para reunião com imagem decente sem depender da câmera do notebook." },
      { slug: "headset-redragon-zeus-lite", destaque: "Áudio e microfone para chamada longa gastando pouco." },
      { slug: "hub-usb-c-pdo-8-em-1", destaque: "Resolve a falta de portas dos notebooks novos por menos de R$ 50." },
      { slug: "tp-link-ex1500-roteador-wifi-6", destaque: "Wi-Fi 6 para a reunião não travar bem na sua vez de falar." },
    ],
  },
  {
    slug: "produtos-tech-ate-200-reais",
    titulo: "Produtos tech até R$ 200 que valem a pena",
    descricao:
      "Os mais vendidos do Mercado Livre por até R$ 200: fone, headset, câmera, power bank e mais, com preço verificado e review de cada um.",
    intro:
      "Nem todo produto barato é armadilha. Nesta lista estão os itens de até R$ 200 que vendem muito no Mercado Livre e que seguram o tranco no uso real, de fone bluetooth a câmera de segurança. O preço de cada um foi verificado na data do review e pode mudar, então confira no anúncio antes de comprar.",
    itens: [
      { slug: "hub-usb-c-pdo-8-em-1", destaque: "O item mais barato da lista e um dos mais úteis para quem usa notebook." },
      { slug: "cartao-memoria-sandisk-ultra-128gb", destaque: "Espaço extra para celular, câmera ou drone sem gastar quase nada." },
      { slug: "microfone-lapela-sem-fio-agold-mcf-38d", destaque: "Áudio limpo para vídeo e live direto do celular." },
      { slug: "carregador-basike-gan-67w", destaque: "Carregamento rápido para celular e até notebook leve." },
      { slug: "soundcore-p20i", destaque: "Fone bluetooth com bateria longa para o dia a dia." },
      { slug: "headset-redragon-zeus-lite", destaque: "Headset completo por preço de fone simples." },
      { slug: "tp-link-tapo-c200", destaque: "Câmera que gira e vigia o ambiente pelo celular." },
      { slug: "power-bank-basike-20000mah", destaque: "Bateria de sobra para viagem e dia longo fora de casa." },
      { slug: "projetor-portatil-duoseg-hy300", destaque: "Cinema improvisado em qualquer parede, pelo preço de uma pizza grande." },
      { slug: "redragon-kumara-k552", destaque: "Teclado mecânico de verdade ainda dentro do orçamento." },
    ],
  },
  {
    slug: "casa-inteligente-por-onde-comecar",
    titulo: "Casa inteligente: por onde começar sem gastar muito",
    descricao:
      "Echo Dot, câmera, robô aspirador, Fire TV e roteador Wi-Fi 6 para deixar a casa mais prática, com preços verificados no Mercado Livre.",
    intro:
      "Casa inteligente não precisa começar com reforma nem com dezenas de aparelhos. Começa com um assistente de voz, uma boa rede Wi-Fi e dois ou três itens que resolvem tarefas chatas do dia a dia. Esta seleção mostra esse caminho com os produtos mais vendidos do Mercado Livre, cada um com review completo na lojinha.",
    itens: [
      { slug: "echo-dot-5-geracao", destaque: "O ponto de partida: comando de voz para luz, música, timer e rotina." },
      { slug: "tp-link-ex1500-roteador-wifi-6", destaque: "A rede que segura todos os aparelhos sem cair." },
      { slug: "tp-link-tapo-c200", destaque: "Olho na casa, no pet ou no bebê, direto do celular." },
      { slug: "robo-aspirador-wap-w90", destaque: "O chão limpo sem você empurrar aspirador todo dia." },
      { slug: "amazon-fire-tv-stick-4k-plus", destaque: "Transforma qualquer TV com HDMI em smart TV rápida." },
      { slug: "smart-tv-philco-43-p43vik", destaque: "Para quem prefere trocar a TV de uma vez, já com tudo embutido." },
    ],
  },
  {
    slug: "setup-gamer-custo-beneficio",
    titulo: "Setup gamer custo-benefício: console, controle e periféricos",
    descricao:
      "PS5 Slim, DualSense, headset, teclado mecânico, monitor e SSD para montar o setup gamer gastando onde importa. Preços verificados no Mercado Livre.",
    intro:
      "Setup gamer bom é equilíbrio: console ou PC forte, controle confortável, áudio que ajuda a ouvir o passo do adversário e tela que acompanha o ritmo. Aqui estão os itens mais vendidos do Mercado Livre que já têm review na lojinha, para você montar por partes sem comprar errado.",
    itens: [
      { slug: "playstation-5-slim-digital", destaque: "O console da geração atual, na versão digital mais barata." },
      { slug: "controle-dualsense-ps5-midnight-black", destaque: "Segundo controle ou reposição, na cor que não marca dedo." },
      { slug: "headset-redragon-zeus-lite", destaque: "Áudio e microfone para jogar em call sem gastar muito." },
      { slug: "redragon-kumara-k552", destaque: "Teclado mecânico compacto para deixar espaço para o mouse." },
      { slug: "monitor-lg-24ms500-b", destaque: "Monitor rápido o bastante para jogo e confortável para trabalhar." },
      { slug: "ssd-kingston-nv3-500gb", destaque: "Carregamento rápido e espaço para a biblioteca de jogos." },
    ],
  },
  {
    slug: "eletrodomesticos-custo-beneficio-cozinha",
    titulo: "Eletrodomésticos custo-benefício para a cozinha",
    descricao:
      "Air fryer, cafeteira, liquidificador, micro-ondas, geladeira, grill e panela de arroz entre os mais vendidos do Mercado Livre, com preço verificado e review de cada um.",
    intro:
      "Equipar a cozinha sem estourar o orçamento é escolher bem os itens de uso diário. Esta seleção junta os eletrodomésticos mais vendidos do Mercado Livre que já têm review na lojinha, do café da manhã ao arroz do almoço. Cada produto mostra preço verificado, avaliação de quem comprou e os pontos fortes e fracos para você comparar antes de fechar.",
    itens: [
      { slug: "air-fryer-elgin-quad-fry-4-2l", destaque: "A queridinha da cozinha prática, para fritar com pouco ou nenhum óleo." },
      { slug: "cafeteira-eletrica-electrolux-efficient-ecm10", destaque: "Café passado na hora sem depender de cápsula cara." },
      { slug: "liquidificador-turbo-power-mondial-550w-l-99-fb", destaque: "Suco, vitamina e molho do dia a dia por menos de R$ 100." },
      { slug: "micro-ondas-electrolux-efficient-me23b-23l", destaque: "O tamanho certo para esquentar, descongelar e cozinhar rápido." },
      { slug: "geladeira-brastemp-frost-free-385l-brm46mb", destaque: "Frost free de verdade para nunca mais descongelar na mão." },
      { slug: "grill-sanduicheira-philco-pgr21pi-maxx-clean-1000w", destaque: "Misto quente e grelhado rápido, com chapa fácil de limpar." },
      { slug: "panela-de-arroz-mondial-fast-rice-5-premium-npe-08-5x", destaque: "Arroz soltinho sem vigiar a panela, ideal para a rotina corrida." },
    ],
  },
  {
    slug: "produtos-tech-ate-100-reais",
    titulo: "Produtos tech até R$ 100 que valem a pena",
    descricao:
      "Lâmpada inteligente, pen drive, hub USB-C, tomada inteligente e mais itens úteis por até R$ 100, entre os mais vendidos do Mercado Livre, com review de cada um.",
    intro:
      "Por até R$ 100 dá para resolver muita coisa em casa e no setup, desde que você escolha os itens certos. Nesta lista estão os produtos mais vendidos do Mercado Livre nessa faixa que já passaram pela lojinha, com preço verificado na data do review. Como preço muda rápido, confira o valor no anúncio antes de comprar.",
    itens: [
      { slug: "lampada-inteligente-elgin-smart-color-10w", destaque: "Luz colorida e comando pelo celular pelo preço de uma lâmpada comum." },
      { slug: "pen-drive-16gb-mini-metal-wmix", destaque: "Arquivo no bolso para levar documento, música e instalador." },
      { slug: "hub-usb-c-pdo-8-em-1", destaque: "Portas de volta para o notebook novo, sem gastar muito." },
      { slug: "tomada-inteligente-novadigital-10a", destaque: "Liga e desliga qualquer aparelho pelo celular, com timer." },
      { slug: "cartao-memoria-sandisk-ultra-128gb", destaque: "Espaço extra para celular, câmera ou drone por pouco dinheiro." },
      { slug: "umidificador-de-ar-dellamed-umi-pop", destaque: "Ar mais úmido no quarto nos dias secos e no ar-condicionado." },
      { slug: "microfone-lapela-sem-fio-agold-mcf-38d", destaque: "Áudio limpo para vídeo e live direto do celular." },
      { slug: "carregador-basike-gan-67w", destaque: "Carregamento rápido para celular e até notebook leve." },
      { slug: "liquidificador-turbo-power-mondial-550w-l-99-fb", destaque: "O eletrodoméstico mais vendido da lista, ainda abaixo dos R$ 100." },
      { slug: "secador-de-cabelos-mondial-2000w-scn-01", destaque: "Potência de salão para secar rápido no dia a dia." },
    ],
  },
  {
    slug: "automacao-residencial-barata",
    titulo: "Automação residencial barata: por onde começar",
    descricao:
      "Fechadura digital, lâmpada e tomada inteligentes, câmera, Echo Dot e roteador Wi-Fi 6 para automatizar a casa gastando pouco, com preços verificados.",
    intro:
      "Automatizar a casa não exige obra nem orçamento alto. Com poucos itens bem escolhidos você controla luz e tomada pelo celular, entra em casa sem chave, vigia o ambiente de longe e comanda tudo por voz. Esta seleção reúne os produtos mais vendidos do Mercado Livre para esse começo, cada um com review completo na lojinha.",
    itens: [
      { slug: "echo-dot-5-geracao", destaque: "O cérebro da automação: comando de voz para luz, tomada e rotina." },
      { slug: "lampada-inteligente-elgin-smart-color-10w", destaque: "O primeiro passo mais barato, luz que obedece ao celular e à voz." },
      { slug: "tomada-inteligente-novadigital-10a", destaque: "Transforma qualquer aparelho comum em aparelho inteligente." },
      { slug: "fechadura-digital-intelbras-fr-101-v", destaque: "Adeus chave esquecida, entrada por senha na porta de casa." },
      { slug: "tp-link-tapo-c200", destaque: "Olho na casa, no pet ou no bebê, direto do celular." },
      { slug: "tp-link-ex1500-roteador-wifi-6", destaque: "A rede forte que segura todos os aparelhos conectados sem cair." },
    ],
  },
];

export function getGuia(slug: string): Guia | undefined {
  return guias.find((g) => g.slug === slug);
}
