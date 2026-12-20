import { BrandIcon } from "@/components/portfolio/brand-icon";
import { NAV_LINKS, SOCIAL_LINKS } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-pf-line px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 border-b border-pf-line pb-10 md:grid-cols-[1fr_auto] md:items-start">
          <div>
            <p className="font-display text-lg font-semibold tracking-tight text-pf-content">
              <span className="text-pf-accent">/</span> Alex Alan Nunes
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-pf-muted">
              Sites, sistemas e estratégias digitais para negócios que querem
              crescer com presença e clareza.
            </p>
          </div>

          <nav aria-label="Rodapé" className="flex flex-wrap gap-x-6 gap-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-pf-muted transition-colors hover:text-pf-content"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-5 sm:flex-row">
          <p className="text-xs text-pf-muted">
            © {year} Alex Alan Nunes. Todos os direitos reservados.
          </p>
          <ul className="flex items-center gap-2">
            {SOCIAL_LINKS.map((social) => (
              <li key={social.icon}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-pf-line text-pf-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-pf-accent hover:text-pf-accent"
                >
                  <BrandIcon name={social.icon} className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
