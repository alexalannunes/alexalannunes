import { CONTACT } from "../content";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#e5e5e7] bg-white px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 text-xs text-[#6e6e73] sm:flex-row sm:items-center sm:justify-between">
        <p>Alex Alan Nunes · Performance Marketing</p>
        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2" aria-label="Links de contato">
          <a
            href={CONTACT.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#0066cc]"
          >
            LinkedIn
          </a>
          <a
            href={CONTACT.website}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#0066cc]"
          >
            Site
          </a>
          <a
            href={`mailto:${CONTACT.email}`}
            className="transition-colors hover:text-[#0066cc]"
          >
            E-mail
          </a>
        </nav>
      </div>
    </footer>
  );
}
