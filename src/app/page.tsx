import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { getCollections, getProducts } from "@/lib/catalog";
import { BRAND, INSTAGRAM_TILES, VALUE_PROPS } from "@/lib/site";
import ProductCard from "@/components/product/ProductCard";
import TestimonialSlider from "@/components/home/TestimonialSlider";
import NewsletterForm from "@/components/home/NewsletterForm";
import { FadeImage, Reveal, StaggerGrid, StaggerItem } from "@/components/ui/Reveal";
import {
  BrushStroke,
  CottonSprig,
  Eyebrow,
  GinghamStrip,
  HeartDivider,
  HeartMotif,
} from "@/components/ui/Decor";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [collections, newArrivals, bestSellers] = await Promise.all([
    getCollections(),
    getProducts({ collection: "new-arrivals", limit: 8 }),
    getProducts({ collection: "best-sellers", limit: 4 }),
  ]);

  return (
    <>
      {/* ---------------------------------------------------------------- HERO */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-family.jpg"
            alt="A family wearing coordinating vintage cream graphic tees in a sunlit pasture"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[60%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/85 to-cream/15 lg:via-cream/70 lg:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-cream/70 via-transparent to-cream/40" />
        </div>

        <div className="pointer-events-none absolute bottom-8 right-6 hidden opacity-70 lg:block">
          <CottonSprig className="h-56 w-36 animate-float-slow" />
        </div>

        <div className="container-boutique relative flex min-h-[76vh] items-center py-20 lg:min-h-[84vh] lg:py-28">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow>Sweet styles for every season</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 font-serif text-[2.75rem] leading-[1.02] text-chocolate sm:text-6xl lg:text-[4.5rem]">
                Sweet Styles.
                <span className="relative block">
                  Little Moments.
                  <BrushStroke className="absolute -bottom-2 left-0 h-7 w-[74%]" />
                </span>
                <span className="mt-1 block font-script text-rose">Big Memories.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-7 max-w-lg text-[15px] leading-relaxed text-chocolate/75 sm:text-base">
                Thoughtfully styled favorites for your little ones, your family, and every moment in between.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link href="/collections/new-arrivals" className="btn-primary">
                  Shop New Arrivals
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                </Link>
                <Link href="/collections/matching-family" className="btn-outline">
                  Explore Family Matching
                </Link>
              </div>
            </Reveal>
            <Reveal delay={0.32}>
              <div className="mt-10 flex items-center gap-4 text-[11px] uppercase tracking-[0.18em] text-chocolate/55">
                <span className="flex items-center gap-1 text-rose">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-3 w-3 fill-rose text-rose" strokeWidth={0} />
                  ))}
                </span>
                Loved by 2,400+ families
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- VALUE PROPS */}
      <section className="border-y border-gingham/60 bg-ivory">
        <div className="container-boutique grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_PROPS.map((prop, index) => (
            <Reveal key={prop.title} delay={index * 0.07} y={18}>
              <div className="flex items-start gap-3">
                <HeartMotif className="mt-1 h-3 w-3 shrink-0" />
                <div>
                  <p className="font-serif text-lg leading-tight text-chocolate">{prop.title}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-chocolate/60">{prop.copy}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ----------------------------------------------------------- CATEGORIES */}
      <section className="paper relative py-20 lg:py-28">
        <div className="container-boutique relative">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <HeartDivider label="Shop by category" />
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-5 font-serif text-4xl leading-tight text-chocolate sm:text-5xl">Find Something Sweet</h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-4 text-[15px] leading-relaxed text-chocolate/70">
                From first bodysuits to family photo sets — every collection is designed to layer together in warm,
                earthy tones.
              </p>
            </Reveal>
          </div>

          <StaggerGrid className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {collections.map((collection) => (
              <StaggerItem key={collection.id}>
                <Link
                  href={`/collections/${collection.slug}`}
                  className="group relative block overflow-hidden rounded-lg border border-gingham/50 bg-ivory"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    {collection.image && (
                      <Image
                        src={collection.image}
                        alt={collection.name}
                        fill
                        sizes="(min-width: 1024px) 420px, (min-width: 640px) 45vw, 92vw"
                        className="object-cover transition-transform duration-[1300ms] ease-out group-hover:scale-[1.07]"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="eyebrow text-blush">{collection.tagline}</p>
                    <h3 className="mt-2 font-serif text-3xl text-cream">{collection.name}</h3>
                    <span className="mt-3 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-cream/90">
                      Shop now
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-400 group-hover:translate-x-1"
                        strokeWidth={1.6}
                      />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* --------------------------------------------------------- NEW ARRIVALS */}
      <section className="bg-cream py-20 lg:py-28">
        <div className="container-boutique">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Reveal>
                <Eyebrow>Just added to the shop</Eyebrow>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="mt-4 font-serif text-4xl leading-tight text-chocolate sm:text-5xl">
                  Fresh Finds &amp; Sweet Arrivals
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <Link
                href="/collections/new-arrivals"
                className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-chocolate transition-colors hover:text-rose"
              >
                View all new arrivals
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-400 group-hover:translate-x-1" strokeWidth={1.6} />
              </Link>
            </Reveal>
          </div>

          <StaggerGrid className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {newArrivals.map((product, index) => (
              <StaggerItem key={product.id} className="h-full">
                <ProductCard product={product} priority={index < 4} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* --------------------------------------------------------- BEST SELLERS */}
      <section className="relative border-y border-gingham/60 bg-ivory py-20 lg:py-28">
        <GinghamStrip className="absolute inset-x-0 top-0" />
        <div className="container-boutique">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <Eyebrow>Customer favorites</Eyebrow>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-chocolate sm:text-5xl">Customer Favorites</h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-4 text-[15px] leading-relaxed text-chocolate/70">
                The designs our community keeps coming back for — restocked weekly and loved by little ones and
                grown-ups alike.
              </p>
            </Reveal>
          </div>

          <StaggerGrid className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {bestSellers.map((product) => (
              <StaggerItem key={product.id} className="h-full">
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </StaggerGrid>

          <Reveal delay={0.1}>
            <div className="mt-10 text-center">
              <Link href="/collections/best-sellers" className="btn-outline">
                Shop Best Sellers
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------ MATCHING FAMILY */}
      <section className="relative overflow-hidden bg-gradient-to-br from-cream via-[#F7E8E4] to-cream py-20 lg:py-28">
        <div className="container-boutique">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="relative">
                <div className="gingham absolute -left-4 -top-4 hidden h-32 w-32 rounded-md opacity-80 lg:block" />
                <FadeImage className="relative overflow-hidden rounded-lg">
                  <Image
                    src="/images/family-matching.jpg"
                    alt="A family wearing matching chocolate brown tees in a bright farmhouse kitchen"
                    width={1200}
                    height={1400}
                    sizes="(min-width: 1024px) 560px, 92vw"
                    className="aspect-[5/6] w-full object-cover"
                  />
                </FadeImage>
                <div className="absolute -bottom-5 -right-3 hidden rounded-md border border-gingham bg-ivory px-5 py-4 shadow-boutique lg:block">
                  <p className="eyebrow text-rose">Newborn to 3XL</p>
                  <p className="mt-1 font-script text-2xl text-chocolate">One design, every size</p>
                </div>
              </div>
            </Reveal>

            <div>
              <Reveal>
                <Eyebrow>Matching family collection</Eyebrow>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="mt-5 font-serif text-4xl leading-[1.1] text-chocolate sm:text-5xl">
                  Matching Moments,
                  <span className="block font-script text-rose">Made Sweeter.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-chocolate/75">
                  Coordinated styles for the little ones and everyone who loves them. Choose your design, choose your
                  colors, and add every size you need — from newborn to 3XL.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <ul className="mt-6 space-y-2.5 text-sm text-chocolate/70">
                  {["One print across baby, kids and adult sizes", "Mix and match colors for the whole crew", "Ready for family photos in 3–5 days"].map(
                    (item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <HeartMotif className="mt-1 h-2.5 w-2.5 shrink-0" />
                        {item}
                      </li>
                    ),
                  )}
                </ul>
              </Reveal>
              <Reveal delay={0.24}>
                <Link href="/collections/matching-family" className="btn-primary mt-8">
                  Shop Matching Sets
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- BRAND STORY */}
      <section className="bg-cream py-20 lg:py-28">
        <div className="container-boutique">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="order-2 lg:order-1">
              <Reveal>
                <Eyebrow>Our story</Eyebrow>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="mt-5 font-serif text-4xl leading-[1.1] text-chocolate sm:text-5xl">
                  A Little Love in
                  <span className="block">Every Stitch.</span>
                  <BrushStroke className="mt-3 h-5 w-56" />
                </h2>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-6 max-w-lg text-[15px] leading-[1.85] text-chocolate/75">
                  At Sugar &amp; Cotton Co., we believe the sweetest memories are made together. Discover charming styles
                  for little ones, grown-ups, and the moments that bring families closer.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <div className="mt-8 flex items-center gap-6">
                  <Link href="/about" className="btn-primary">
                    Our Story
                  </Link>
                  <span className="font-script text-2xl text-rose">Made in small batches</span>
                </div>
              </Reveal>
            </div>

            <Reveal className="order-1 lg:order-2">
              <div className="relative">
                <FadeImage className="overflow-hidden rounded-lg border border-gingham/60">
                  <Image
                    src="https://images.pexels.com/photos/6168152/pexels-photo-6168152.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=1000&h=1200&fit=crop"
                    alt="Close-up of soft cotton bolls on the branch"
                    width={1000}
                    height={1200}
                    sizes="(min-width: 1024px) 560px, 92vw"
                    className="aspect-[5/6] w-full object-cover"
                  />
                </FadeImage>
                <div className="pointer-events-none absolute -bottom-8 -left-6 hidden opacity-80 lg:block">
                  <CottonSprig className="h-44 w-28" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ SEASONAL */}
      <section className="gingham relative overflow-hidden border-y border-gingham py-20 lg:py-24">
        <div className="container-boutique relative">
          <div className="mx-auto max-w-3xl rounded-lg border border-gingham/70 bg-ivory/92 px-8 py-14 text-center shadow-boutique backdrop-blur-sm sm:px-14">
            <Reveal>
              <HeartMotif className="mx-auto h-4 w-4" />
            </Reveal>
            <Reveal delay={0.06}>
              <p className="mt-4 eyebrow text-rose">Seasonal &amp; holiday</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-3 font-serif text-4xl leading-tight text-chocolate sm:text-5xl">Made for Every Season</h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-chocolate/70">
                Fall harvest gingham, Christmas morning sets and Easter bows — small-batch collections that come and go
                with the calendar.
              </p>
            </Reveal>
            <Reveal delay={0.22}>
              <Link href="/collections" className="btn-primary mt-8">
                Explore Collections
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- TESTIMONIALS */}
      <section className="paper py-20 lg:py-28">
        <div className="container-boutique">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <Eyebrow>Kind words</Eyebrow>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-chocolate sm:text-5xl">
                Sweet Words From Our Customers
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <div className="mt-12">
              <TestimonialSlider />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------- NEWSLETTER */}
      <section className="relative overflow-hidden bg-rose py-20 lg:py-24">
        <div className="pointer-events-none absolute -right-10 top-0 hidden opacity-20 lg:block">
          <CottonSprig className="h-80 w-52" />
        </div>
        <div className="pointer-events-none absolute -left-12 bottom-0 hidden rotate-12 opacity-15 lg:block">
          <CottonSprig className="h-64 w-40" />
        </div>
        <div className="container-boutique relative text-center">
          <Reveal>
            <p className="flex items-center justify-center gap-2 eyebrow text-cream/80">
              <HeartMotif className="h-2.5 w-2.5" filled={false} /> Join the family
              <HeartMotif className="h-2.5 w-2.5" filled={false} />
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-cream sm:text-5xl">
              A Little Sweetness in Your Inbox
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-cream/85">
              Get first access to new arrivals, exclusive offers, and seasonal favorites.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-9">
              <NewsletterForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------ INSTAGRAM */}
      <section className="bg-cream py-20 lg:py-24">
        <div className="container-boutique">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <Eyebrow>@sugarandcottonco</Eyebrow>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-chocolate sm:text-5xl">Follow Our Little World</h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-4 text-[15px] leading-relaxed text-chocolate/70">
                Tag us in your matching moments — we reshare our favorites every Friday.
              </p>
            </Reveal>
          </div>

          <StaggerGrid className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {INSTAGRAM_TILES.map((tile) => (
              <StaggerItem key={tile.url}>
                <a
                  href={BRAND.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative block aspect-square overflow-hidden rounded-md border border-gingham/50"
                >
                  <Image
                    src={tile.url}
                    alt={tile.alt}
                    fill
                    sizes="(min-width: 1024px) 200px, 45vw"
                    className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-110"
                  />
                  <span className="absolute inset-0 grid place-items-center bg-espresso/45 opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                    <span className="font-script text-2xl text-cream">@sugarandcottonco</span>
                  </span>
                </a>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <Reveal delay={0.1}>
            <div className="mt-10 text-center">
              <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="btn-outline">
                Follow on Instagram
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
