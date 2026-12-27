import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
};

export function Section({ id, eyebrow, title, intro, children }: SectionProps) {
  return (
    <section
      id={id}
      className="relative scroll-mt-24 px-6 py-24 sm:px-10 sm:py-32 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <Reveal>
          <p className="eyebrow mb-5">{eyebrow}</p>
          <h2 className="max-w-3xl font-display text-[clamp(1.9rem,5vw,3.4rem)] font-bold leading-[1.05] tracking-[-0.025em] balance">
            {title}
          </h2>
          {intro ? (
            <p className="mt-6 max-w-2xl leading-relaxed text-muted balance">
              {intro}
            </p>
          ) : null}
        </Reveal>

        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}
