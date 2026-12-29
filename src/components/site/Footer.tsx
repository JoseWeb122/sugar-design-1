import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BRAND, FOOTER_HELP_LINKS, FOOTER_SHOP_LINKS } from "@/lib/site";
import { CottonSprig, HeartMotif } from "@/components/ui/Decor";

const PAYMENTS = ["Shop Pay", "Apple Pay", "PayPal", "Visa", "Mastercard", "Amex"];

function InstagramGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="17" cy="7" r="1.1" fill="currentColor" />
    </svg>
  );
}

function FacebookGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M14.5 8.5h2.2V5.6h-2.4c-2.2 0-3.6 1.4-3.6 3.7v1.6H9v2.9h1.7V21h3v-7.2h2.2l.4-2.9h-2.6V9.6c0-.7.3-1.1.8-1.1Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-gingham/60 bg-ivory">
      <div className="pointer-events-none absolute -left-16 top-10 hidden opacity-25 lg:block">
        <CottonSprig className="h-72 w-44" />
      </div>
      <div className="pointer-events-none absolute -right-14 bottom-16 hidden rotate-[8deg] opacity-20 lg:block">
        <CottonSprig className="h-64 w-40" />
      </div>

      <div className="container-boutique relative py-14">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-4">
              <Image
                src="/brand/sugar-cotton-logo.png"
                alt="Sugar & Cotton Co."
                width={160}
                height={160}
                className="h-20 w-20 rounded-lg object-cover ring-1 ring-gingham/70"
              />
              <span>
                <span className="block font-script text-3xl leading-none text-chocolate">Sugar &amp; Cotton Co.</span>
                <span className="mt-1 block eyebrow text-rose">Sweet Styles for Every Season</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-chocolate/70">
              A family boutique built on soft cotton, small-batch prints and the belief that the sweetest memories are
              made together.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="grid h-10 w-10 place-items-center rounded-full border border-gingham text-chocolate transition-colors hover:border-rose hover:text-rose"
              >
                <InstagramGlyph className="h-4 w-4" />
              </a>
              <a
                href={BRAND.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="grid h-10 w-10 place-items-center rounded-full border border-gingham text-chocolate transition-colors hover:border-rose hover:text-rose"
              >
                <FacebookGlyph className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                aria-label="Email us"
                className="grid h-10 w-10 place-items-center rounded-full border border-gingham text-chocolate transition-colors hover:border-rose hover:text-rose"
              >
                <Mail className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="eyebrow text-chocolate">Shop</h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_SHOP_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-chocolate/70 transition-colors hover:text-rose"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="eyebrow text-chocolate">Help &amp; Info</h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_HELP_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-chocolate/70 transition-colors hover:text-rose"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="eyebrow text-chocolate">Come say hello</h3>
            <ul className="mt-4 space-y-3 text-sm text-chocolate/70">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rose" strokeWidth={1.5} />
                <span>{BRAND.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-rose" strokeWidth={1.5} />
                <span>
                  {BRAND.phone}
                  <span className="block text-xs text-chocolate/50">{BRAND.hours}</span>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-rose" strokeWidth={1.5} />
                <span>{BRAND.email}</span>
              </li>
            </ul>
            <div className="mt-6 rounded-md border border-gingham/70 bg-cream p-4">
              <p className="flex items-center gap-2 font-serif text-lg text-chocolate">
                <HeartMotif className="h-3.5 w-3.5" /> Free shipping over $75
              </p>
              <p className="mt-1 text-xs leading-relaxed text-chocolate/65">
                Plus easy 30-day returns and sizes from newborn to 3XL.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-gingham/60 pt-7 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {PAYMENTS.map((payment) => (
              <span
                key={payment}
                className="rounded border border-gingham/80 bg-cream px-2.5 py-1.5 text-[10px] uppercase tracking-[0.14em] text-chocolate/70"
              >
                {payment}
              </span>
            ))}
          </div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-chocolate/50">
            © {new Date().getFullYear()} Sugar &amp; Cotton Co. · Payment options appear at checkout when enabled
          </p>
        </div>
      </div>
    </footer>
  );
}
