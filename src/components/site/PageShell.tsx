import type { ReactNode } from "react";
import { CottonSprig, Eyebrow } from "@/components/ui/Decor";

export default function PageShell({
  eyebrow,
  title,
  intro,
  children,
  narrow = false,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  children: ReactNode;
  narrow?: boolean;
}) {
  return (
    <>
      <section className="paper relative overflow-hidden border-b border-gingham/60 py-14 lg:py-20">
        <div className="pointer-events-none absolute -right-10 top-4 hidden opacity-40 lg:block">
          <CottonSprig className="h-56 w-36" />
        </div>
        <div className="container-boutique relative">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.08] text-chocolate sm:text-5xl lg:text-[3.5rem]">
            {title}
          </h1>
          {intro && <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-chocolate/70">{intro}</p>}
        </div>
      </section>

      <section className="bg-cream py-14 lg:py-20">
        <div className={`container-boutique ${narrow ? "max-w-3xl" : ""}`}>{children}</div>
      </section>
    </>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="space-y-6 text-[15px] leading-[1.85] text-chocolate/75 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:leading-snug [&_h2]:text-chocolate [&_h3]:font-serif [&_h3]:text-xl [&_h3]:text-chocolate [&_li]:leading-relaxed [&_strong]:font-medium [&_strong]:text-chocolate">
      {children}
    </div>
  );
}

export function InfoCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-lg border border-gingham/60 bg-ivory p-6">
      <h2 className="font-serif text-2xl text-chocolate">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-chocolate/70">{children}</div>
    </div>
  );
}
