"use client";

import { WhatsAppCta } from "@/components/portfolio/links";
import { SOCIAL_LINKS } from "@/lib/site";
import { BrandIcon } from "@/components/portfolio/brand-icon";

export function Contact() {
  return (
    <section
      id="contato"
      className="relative overflow-hidden border-t border-pf-line px-5 py-20 sm:px-8 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(75,107,255,0.22),transparent_65%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-4xl text-center" data-reveal>
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-pf-accent">
          Contato
        </p>
        <h2 className="font-display text-balance text-3xl font-semibold leading-tight tracking-tight text-pf-content sm:text-4xl lg:text-5xl">
          Vamos tirar sua ideia do papel?
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-balance text-base leading-relaxed text-pf-muted sm:text-lg">
          Me conta o que você precisa e eu respondo com um caminho claro:
          o que dá para fazer, quanto tempo leva e o que cada etapa custa.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <WhatsAppCta location="contato" className="w-full sm:w-auto" />
          <a
            href="mailto:alexalannunes@gmail.com"
            onClick={() =>
              window.gtag?.("event", "click_email", { location: "contato" })
            }
            className="inline-flex w-full items-center justify-center rounded-full border border-pf-line px-6 py-3 text-sm font-medium text-pf-content transition-colors hover:border-pf-accent hover:text-pf-accent sm:w-auto"
          >
            Enviar e-mail
          </a>
        </div>

        <ul className="mt-12 flex items-center justify-center gap-3">
          {SOCIAL_LINKS.map((social) => (
            <li key={social.icon}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                onClick={() =>
                  window.gtag?.("event", "click_social", {
                    network: social.icon,
                  })
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-pf-line text-pf-muted transition-colors hover:border-pf-accent hover:text-pf-accent"
              >
                <BrandIcon name={social.icon} className="h-4 w-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
