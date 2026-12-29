import type { Metadata } from "next";
import Link from "next/link";
import { getProducts } from "@/lib/catalog";
import ProductCard from "@/components/product/ProductCard";
import { StaggerGrid, StaggerItem } from "@/components/ui/Reveal";
import { CottonSprig, Eyebrow, HeartMotif } from "@/components/ui/Decor";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Search",
  description: "Search Sugar & Cotton Co. for matching family sets, baby basics and graphic tees.",
};

type PageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function SearchPage({ searchParams }: PageProps) {
  const query = await searchParams;
  const raw = Array.isArray(query.q) ? query.q[0] : query.q;
  const term = (raw ?? "").trim();
  const products = term ? await getProducts({ search: term }) : [];

  return (
    <>
      <section className="paper relative overflow-hidden border-b border-gingham/60 py-14 lg:py-16">
        <div className="pointer-events-none absolute -right-10 top-2 hidden opacity-40 lg:block">
          <CottonSprig className="h-52 w-32" />
        </div>
        <div className="container-boutique relative">
          <Eyebrow>Search the boutique</Eyebrow>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-chocolate sm:text-5xl">
            {term ? (
              <>
                Results for <span className="font-script text-rose">“{term}”</span>
              </>
            ) : (
              "What are you looking for?"
            )}
          </h1>

          <form action="/search" method="get" className="mt-7 flex max-w-xl flex-col gap-3 sm:flex-row">
            <input
              name="q"
              defaultValue={term}
              placeholder="Matching family tees, twirl dresses, baby bodysuits…"
              className="field-input flex-1 focus:field-input-focus"
            />
            <button type="submit" className="btn-primary">
              Search
            </button>
          </form>

          {term && (
            <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-chocolate/55">
              {products.length} {products.length === 1 ? "style" : "styles"} found
            </p>
          )}
        </div>
      </section>

      <section className="bg-cream py-14 lg:py-16">
        <div className="container-boutique">
          {!term ? (
            <div className="rounded-lg border border-gingham/60 bg-ivory px-6 py-16 text-center">
              <HeartMotif className="mx-auto h-5 w-5" />
              <h2 className="mt-4 font-serif text-3xl text-chocolate">Start with a little inspiration</h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-chocolate/65">
                Try “matching family”, “dusty rose”, “bodysuit” or browse our most-loved collections.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link href="/collections/new-arrivals" className="btn-primary">
                  New Arrivals
                </Link>
                <Link href="/collections/best-sellers" className="btn-outline">
                  Best Sellers
                </Link>
              </div>
            </div>
          ) : products.length === 0 ? (
            <div className="rounded-lg border border-gingham/60 bg-ivory px-6 py-16 text-center">
              <HeartMotif className="mx-auto h-5 w-5" />
              <h2 className="mt-4 font-serif text-3xl text-chocolate">No matches just yet</h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-chocolate/65">
                We could not find anything for “{term}”. Try a color, a category or a simpler word.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link href="/collections" className="btn-primary">
                  Browse collections
                </Link>
                <Link href="/contact" className="btn-outline">
                  Ask us to find it
                </Link>
              </div>
            </div>
          ) : (
            <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {products.map((product, index) => (
                <StaggerItem key={product.id} className="h-full">
                  <ProductCard product={product} priority={index < 4} />
                </StaggerItem>
              ))}
            </StaggerGrid>
          )}
        </div>
      </section>
    </>
  );
}
