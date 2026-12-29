import Link from "next/link";
import { CottonSprig, Eyebrow, HeartDivider } from "@/components/ui/Decor";

export default function NotFound() {
  return (
    <section className="paper py-24 lg:py-32">
      <div className="container-boutique">
        <div className="mx-auto max-w-xl rounded-lg border border-gingham/60 bg-ivory px-8 py-16 text-center">
          <CottonSprig className="mx-auto h-28 w-20 opacity-80" />
          <Eyebrow className="mt-6 justify-center">Page not found</Eyebrow>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-chocolate sm:text-5xl">
            This style has <span className="font-script text-rose">wandered off</span>
          </h1>
          <p className="mx-auto mt-4 max-w-sm text-[15px] leading-relaxed text-chocolate/70">
            The page you were looking for is not here — but our shelves are full of fresh favorites.
          </p>
          <HeartDivider className="my-8" />
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/collections/new-arrivals" className="btn-primary">
              Shop New Arrivals
            </Link>
            <Link href="/" className="btn-outline">
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
