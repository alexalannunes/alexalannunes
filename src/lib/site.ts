export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://alexalannunes.com";

export const WHATSAPP_URL =
  "https://wa.me/5588982217760?text=Oi%2C%20vim%20pelo%20site%20e%20quero%20conversar%20sobre%20um%20projeto%20digital";

export const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Processo", href: "#processo" },
  { label: "Contato", href: "#contato" },
] as const;

export const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/alexalannunes",
    icon: "facebook",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/alexalannunes",
    icon: "instagram",
  },
  {
    label: "GitHub",
    href: "https://github.com/alexalannunes",
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/alexalannunes",
    icon: "linkedin",
  },
] as const;

export const SITE_DESCRIPTION =
  "Sites, sistemas e estratégias digitais para empresas que querem crescer. Desenvolvimento web, presença digital, SEO e tráfego pago com foco em resultado.";
