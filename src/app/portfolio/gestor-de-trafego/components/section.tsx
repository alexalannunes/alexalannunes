import type { ReactNode } from "react";
import { FadeUp } from "@/components/animations";
import { cn } from "@/lib/utils";

export function Section({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28 lg:py-32", className)}
    >
      {children}
    </section>
  );
}

export function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl", className)}>{children}</div>
  );
}

export function SectionHeader({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <FadeUp>
      <h2 className="max-w-4xl font-display text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.05] text-[#1d1d1f] text-balance">
        {title}
      </h2>
      {description ? (
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#6e6e73] sm:text-lg">
          {description}
        </p>
      ) : null}
    </FadeUp>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-xs font-medium text-[#6e6e73]">{children}</p>;
}
