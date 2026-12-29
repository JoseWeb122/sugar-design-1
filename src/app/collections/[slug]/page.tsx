import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getCollection,
  getCollections,
  getFacets,
  getProducts,
  SORT_OPTIONS,
  VIRTUAL_COLLECTIONS,
} from "@/lib/catalog";
import ProductCard from "@/components/product/ProductCard";
import { CollectionFilters, CollectionToolbar } from "@/components/collections/CollectionControls";
import { StaggerGrid, StaggerItem } from "@/components/ui/Reveal";
import { CottonSprig, Eyebrow, HeartMotif } from "@/components/ui/Decor";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function single(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value ?? undefined;
}

function numberValue(value: string | string[] | undefined): number | undefined {
  const raw = single(value);
  if (!raw) return undefined;
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : undefined;
}

async function resolveCollection(slug: string) {
  if (VIRTUAL_COLLECTIONS[slug]) return { ...VIRTUAL_COLLECTIONS[slug], virtual: true };
  const collection = await getCollection(slug);
  if (!collection) return null;
  return {
    slug: collection.slug,
    name: collection.name,
    tagline: collection.tagline ?? "",
    description: collection.description ?? "",
    image: collection.image ?? "",
    virtual: false,
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = await resolveCollection(slug);
  if (!collection) return { title: "Collection not found" };
  return {
    title: collection.name,
    description: collection.description,
  };
}

export default async function CollectionPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const query = await searchParams;
  const collection = await resolveCollection(slug);
  if (!collection) notFound();

  const filters = {
    collection: slug,
    size: single(query.size),
    color: single(query.color),
    occasion: single(query.occasion),
    minPrice: numberValue(query.minPrice),
    maxPrice: numberValue(query.maxPrice),
    sort: single(query.sort),
  };

  const [products, baseFacets, allCollections] = await Promise.all([
    getProducts(filters),
    getFacets(),
    getCollections(),
  ]);

  const facets = {
    ...baseFacets,
    categories: [
      { slug: "new-arrivals", name: "New Arrivals" },
      { slug: "best-sellers", name: "Best Sellers" },
      ...allCollections.map((entry) => ({ slug: entry.slug, name: entry.name })),
      { slug: "sale", name: "Sale" },
    ],
  };

  return (
    <>
      <section className="paper relative overflow-hidden border-b border-gingham/60 py-14 lg:py-20">
        <div className="pointer-events-none absolute -right-12 top-4 hidden opacity-40 lg:block">
          <CottonSprig className="h-56 w-36" />
        </div>
        <div className="container-boutique relative">
          <nav className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-chocolate/50">
            <Link href="/" className="transition-colors hover:text-rose">
              Home
            </Link>
            <span>/</span>
            <Link href="/collections" className="transition-colors hover:text-rose">
              Collections
            </Link>
            <span>/</span>
            <span className="text-chocolate">{collection.name}</span>
          </nav>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Eyebrow>{collection.tagline}</Eyebrow>
              <h1 className="mt-4 font-serif text-4xl leading-tight text-chocolate sm:text-5xl lg:text-6xl">
                {collection.name}
              </h1>
              <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-chocolate/70">{collection.description}</p>
            </div>
            {collection.image && (
              <div className="lg:col-span-4">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-gingham/60">
                  <Image
                    src={collection.image}
                    alt={collection.name}
                    fill
                    sizes="(min-width: 1024px) 380px, 92vw"
                    className="object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-cream py-12 lg:py-16">
        <div className="container-boutique grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <CollectionFilters facets={facets} />
          </div>

          <div className="lg:col-span-9">
            <CollectionToolbar count={products.length} facets={facets} sortOptions={SORT_OPTIONS} />

            {products.length === 0 ? (
              <div className="mt-16 rounded-lg border border-gingham/60 bg-ivory px-6 py-20 text-center">
                <HeartMotif className="mx-auto h-5 w-5" />
                <h2 className="mt-4 font-serif text-3xl text-chocolate">No styles match those filters</h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-chocolate/65">
                  Try removing a filter, or browse the full collection — we add new pieces almost every week.
                </p>
                <Link href={`/collections/${slug}`} className="btn-primary mt-7">
                  Reset filters
                </Link>
              </div>
            ) : (
              <StaggerGrid className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {products.map((product, index) => (
                  <StaggerItem key={product.id} className="h-full">
                    <ProductCard product={product} priority={index < 3} />
                  </StaggerItem>
                ))}
              </StaggerGrid>
            )}

            {products.length > 0 && (
              <div className="mt-16 rounded-lg border border-gingham/60 bg-ivory p-8 text-center">
                <p className="font-script text-2xl text-rose">A little extra sweetness</p>
                <h2 className="mt-2 font-serif text-3xl text-chocolate">Not sure on sizing?</h2>
                <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-chocolate/65">
                  Our tees are unisex and pre-washed, so they will not shrink. Message us with your little one&apos;s
                  height and we will happily recommend a size.
                </p>
                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link href="/size-guide" className="btn-outline">
                    View size guide
                  </Link>
                  <Link href="/contact" className="btn-primary">
                    Ask a stylist
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
