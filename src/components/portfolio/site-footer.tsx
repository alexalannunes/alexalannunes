import { BrandIcon } from "@/components/portfolio/brand-icon";
import { SOCIAL_LINKS } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-pf-line px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-pf-content">
            <span className="text-pf-accent">&lt;&gt;</span> Alex Alan Nunes
          </p>
          <p className="mt-1 text-xs text-pf-muted">
            © {year} Todos os direitos reservados.
          </p>
        </div>

        <ul className="flex items-center gap-2">
          {SOCIAL_LINKS.map((social) => (
            <li key={social.icon}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-pf-line text-pf-muted transition-colors hover:border-pf-accent hover:text-pf-accent"
              >
                <BrandIcon name={social.icon} className="h-4 w-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
