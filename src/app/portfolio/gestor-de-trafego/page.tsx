import { About } from "./components/about";
import { BackToTop } from "./components/back-to-top";
import { Experience } from "./components/experience";
import { Hero } from "./components/hero";
import { MotionProvider } from "./components/motion-provider";
import { Results } from "./components/results";
import { SiteFooter } from "./components/site-footer";
import { SiteNav } from "./components/site-nav";
import { Skills } from "./components/skills";
import { StackSection } from "./components/stack";
import { WorkApproach } from "./components/work";

export default function GestorDeTrafegoPage() {
  return (
    <MotionProvider>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#0066cc] focus:px-5 focus:py-2.5 focus:text-sm focus:text-white"
      >
        Pular para o conteúdo
      </a>
      <SiteNav />
      <main id="conteudo">
        <Hero />
        <Results />
        <WorkApproach />
        <StackSection />
        <Experience />
        <Skills />
        <About />
      </main>
      <SiteFooter />
      <BackToTop />
    </MotionProvider>
  );
}
