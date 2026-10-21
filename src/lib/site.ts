export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://alexalannunes.com";

export const WHATSAPP_URL =
  "https://wa.me/5588982217760?text=Oi%2C%20vim%20pelo%20site%20e%20quero%20saber%20mais%20sobre%20a%20p%C3%A1gina%20profissional";

export const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre mim", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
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
  "Desenvolvedor web com foco em performance, escalabilidade e presença digital. Sites profissionais, landing pages e visibilidade no Google para negócios que querem crescer.";
