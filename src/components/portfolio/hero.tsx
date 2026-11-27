import Image from "next/image";
import { WhatsAppCta } from "@/components/portfolio/links";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden px-5 pb-20 pt-28 sm:px-8 sm:pt-32 lg:pb-28 lg:pt-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(75,107,255,0.28),transparent_65%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-40 hidden h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(75,107,255,0.16),transparent_70%)] blur-2xl lg:block"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
        <div className="pf-anim-in" style={{ animationDelay: "60ms" }}>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-pf-line bg-pf-surface/60 px-3.5 py-1.5 text-xs font-medium tracking-wide text-pf-muted">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pf-accent opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-pf-accent" />
            </span>
            Disponível para novos projetos
          </p>

          <h1 className="font-display text-balance text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-pf-content sm:text-6xl lg:text-[4.2rem]">
            Desenvolvedor{" "}
            <span className="bg-gradient-to-r from-pf-accent to-[#8aa1ff] bg-clip-text text-transparent">
              Web
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-pf-muted sm:text-xl">
            Transformo ideias em experiências digitais. Sites rápidos,
            acessíveis e pensados para gerar resultado — não só para existir.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <WhatsAppCta location="hero" />
            <a
              href="#servicos"
              className="inline-flex items-center justify-center rounded-full border border-pf-line px-6 py-3 text-sm font-medium text-pf-content transition-colors hover:border-pf-accent hover:text-pf-accent"
            >
              Conheça meus serviços
            </a>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-pf-line pt-8">
            {[
              { value: "9+", label: "Anos de experiência" },
              { value: "React", label: "Stack principal" },
              { value: "BR", label: "Atendimento remoto" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-2xl font-semibold text-pf-content">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-pf-muted">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          className="pf-anim-in relative mx-auto w-full max-w-sm lg:max-w-none"
          style={{ animationDelay: "180ms" }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 m-auto aspect-square w-[88%] rounded-full bg-[radial-gradient(circle,rgba(75,107,255,0.35),transparent_68%)] blur-2xl"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-6 bottom-2 -z-10 h-16 rounded-[50%] bg-pf-accent/25 blur-2xl"
          />
          <Image
            src="/alexalannunes-bg-transparent.png"
            alt="Alex Alan Nunes, desenvolvedor web"
            width={512}
            height={512}
            priority
            sizes="(max-width: 640px) 320px, (max-width: 1024px) 384px, 420px"
            className="h-auto w-full select-none drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)]"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 12%, black 88%, transparent), linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
              WebkitMaskComposite: "source-in",
              maskImage:
                "linear-gradient(to right, transparent, black 12%, black 88%, transparent), linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
              maskComposite: "intersect",
            }}
          />
          <div className="absolute w-full h-full top-0"></div>
        </div>
      </div>
    </section>
  );
}
