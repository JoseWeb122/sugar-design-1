import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getCollections } from "@/lib/catalog";
import { VIRTUAL_COLLECTIONS } from "@/lib/catalog";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/ui/Reveal";
import { CottonSprig, Eyebrow, HeartDivider } from "@/components/ui/Decor";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "All Collections",
  description:
    "Browse every Sugar & Cotton Co. collection — baby and toddler, girls, boys, adult graphic tees, matching family shirts and seasonal favorites.",
};

export default async function CollectionsIndexPage() {
  const collections = await getCollections();
  const virtuals = Object.values(VIRTUAL_COLLECTIONS);

  return (
    <>
      <section className="paper relative overflow-hidden border-b border-gingham/60 py-16 lg:py-20">
        <div className="pointer-events-none absolute -right-10 top-6 hidden opacity-40 lg:block">
          <CottonSprig className="h-56 w-36" />
        </div>
        <div className="container-boutique relative text-center">
          <Eyebrow className="justify-center">The collections</Eyebrow>
          <h1 className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight text-chocolate sm:text-5xl lg:text-6xl">
            Every Sweet Style in One Place
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-chocolate/70">
            Six signature collections, plus new arrivals, best sellers and last-chance colorways — all printed in
            small batches on buttery-soft cotton.
          </p>
        </div>
      </section>

      <section className="bg-cream py-16 lg:py-20">
        <div className="container-boutique">
          <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {collections.map((collection) => (
              <StaggerItem key={collection.id}>
                <Link
                  href={`/collections/${collection.slug}`}
                  className="group relative block overflow-hidden rounded-lg border border-gingham/50 bg-ivory"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    {collection.image && (
                      <Image
                        src={collection.image}
                        alt={collection.name}
                        fill
                        sizes="(min-width: 1024px) 420px, 92vw"
                        className="object-cover transition-transform duration-[1300ms] ease-out group-hover:scale-[1.07]"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-espresso/10 to-transparent" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="eyebrow text-blush">{collection.tagline}</p>
                    <h2 className="mt-1.5 font-serif text-3xl text-cream">{collection.name}</h2>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <Reveal>
            <div className="mt-14">
              <HeartDivider label="Curated edits" />
            </div>
          </Reveal>

          <StaggerGrid className="mt-8 grid gap-5 sm:grid-cols-3">
            {virtuals.map((collection) => (
              <StaggerItem key={collection.slug}>
                <Link
                  href={`/collections/${collection.slug}`}
                  className="group flex h-full items-center gap-4 rounded-lg border border-gingham/50 bg-ivory p-4 transition-colors hover:border-rose"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md">
                    <Image
                      src={collection.image}
                      alt={collection.name}
                      fill
                      sizes="80px"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-serif text-xl leading-tight text-chocolate">{collection.name}</h3>
                    <p className="mt-1 text-[12px] leading-relaxed text-chocolate/60">{collection.tagline}</p>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-rose">
                      Shop now
                      <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.6} />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </>
  );
}
