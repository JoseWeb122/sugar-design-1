import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getProductBySlug, getRelatedProducts } from "@/lib/catalog";
import ProductDetail from "@/components/product/ProductDetail";
import ProductCard from "@/components/product/ProductCard";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/ui/Reveal";
import { Eyebrow, HeartDivider } from "@/components/ui/Decor";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.shortDescription ?? undefined,
    openGraph: {
      title: product.name,
      description: product.shortDescription ?? undefined,
      images: product.colors[0]?.image ? [product.colors[0].image] : undefined,
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product, 4);

  return (
    <>
      <section className="bg-cream pt-8 lg:pt-10">
        <div className="container-boutique">
          <nav className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-chocolate/50">
            <Link href="/" className="transition-colors hover:text-rose">
              Home
            </Link>
            <span>/</span>
            {product.collection ? (
              <>
                <Link href={`/collections/${product.collection.slug}`} className="transition-colors hover:text-rose">
                  {product.collection.name}
                </Link>
                <span>/</span>
              </>
            ) : null}
            <span className="text-chocolate">{product.name}</span>
          </nav>
        </div>
      </section>

      <section className="bg-cream py-10 lg:py-14">
        <div className="container-boutique">
          <ProductDetail product={product} />
        </div>
      </section>

      <section className="relative border-t border-gingham/60 bg-ivory py-20 lg:py-24">
        <div className="container-boutique">
          <div className="text-center">
            <Eyebrow className="justify-center">Complete the look</Eyebrow>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-chocolate sm:text-5xl">You May Also Love</h2>
            <HeartDivider className="mt-6" />
          </div>

          <StaggerGrid className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {related.map((item) => (
              <StaggerItem key={item.id} className="h-full">
                <ProductCard product={item} />
              </StaggerItem>
            ))}
          </StaggerGrid>

          <Reveal>
            <div className="mt-12 text-center">
              <Link
                href={`/collections/${product.collectionSlug}`}
                className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-chocolate transition-colors hover:text-rose"
              >
                Shop all {product.collection?.name ?? "styles"}
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-400 group-hover:translate-x-1" strokeWidth={1.6} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
