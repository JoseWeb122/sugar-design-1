import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageShell, { Prose } from "@/components/site/PageShell";
import { CottonSprig, HeartDivider } from "@/components/ui/Decor";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The story behind Sugar & Cotton Co. — a small-batch family apparel boutique built on soft cotton, hand-lettered prints and the belief that the sweetest memories are made together.",
};

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="Our story"
      title={
        <>
          A Little Love in <span className="font-script text-rose">Every Stitch.</span>
        </>
      }
      intro="Sugar & Cotton Co. began at a kitchen table in Bentonville, Arkansas, with one hand-lettered design, a screen, and a very patient toddler wearing the first sample."
    >
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="relative">
            <div className="overflow-hidden rounded-lg border border-gingham/60">
              <Image
                src="https://images.pexels.com/photos/3158023/pexels-photo-3158023.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=900&h=1100&fit=crop"
                alt="Dried cotton bolls on a warm neutral background"
                width={900}
                height={1100}
                sizes="(min-width: 1024px) 460px, 92vw"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="gingham absolute -bottom-5 -left-5 hidden h-28 w-28 rounded-md opacity-80 lg:block" />
          </div>
        </div>

        <div className="lg:col-span-7">
          <Prose>
            <h2>Soft cotton first</h2>
            <p>
              We started with the fabric, not the design. Every Sugar &amp; Cotton Co. piece begins with combed ring-spun
              cotton that is garment-dyed for a lived-in, vintage softness — the kind of soft that babies sleep in and
              grown-ups steal from the laundry pile.
            </p>
            <h2>Hand-lettered, small-batch, printed by hand</h2>
            <p>
              Our designs are drawn by hand, lettered in a chocolate-brown script inspired by the dusty rose bow at the
              top of our logo, then pulled one screen at a time in our Arkansas studio. We print small runs so we can
              say yes to new ideas quickly and never sit on piles of inventory.
            </p>
            <h2>For every season of family life</h2>
            <p>
              Baby shower gifts, first birthdays, pumpkin patch photos, Christmas morning pajama pictures — our pieces
              are made to be photographed, then worn straight through the mud and the macaroni. We build matching sets
              from newborn to 3XL because the whole family belongs in the photo.
            </p>
            <h2>Why the bow?</h2>
            <p>
              The bow is our reminder that small, ordinary gestures are the ones people remember. A hair bow tied before
              school. A ribbon around a folded tee. It is a little love, stitched in.
            </p>
          </Prose>

          <HeartDivider className="my-10" />

          <div className="flex flex-wrap items-center gap-4">
            <Link href="/collections/new-arrivals" className="btn-primary">
              Shop New Arrivals
            </Link>
            <Link href="/collections/matching-family" className="btn-outline">
              Matching Family Sets
            </Link>
            <span className="hidden items-center gap-3 font-script text-2xl text-rose sm:flex">
              <CottonSprig className="h-16 w-10" /> Made in small batches
            </span>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
