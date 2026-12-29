"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User, X, ArrowRight } from "lucide-react";
import { ANNOUNCEMENTS, BRAND, MEGA_MENUS, NAV_ITEMS } from "@/lib/site";
import { useCart, useWishlist } from "@/components/providers/StoreProvider";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const cart = useCart();
  const wishlist = useWishlist();
  const [openMega, setOpenMega] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null);
  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
    setOpenMega(null);
  }, [pathname]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setAnnouncementIndex((index) => (index + 1) % ANNOUNCEMENTS.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen, searchOpen]);

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  const megaPanel = openMega ? MEGA_MENUS[openMega] : null;

  return (
    <header className="sticky top-0 z-50">
      {/* Announcement bar */}
      <div className="relative overflow-hidden bg-rose text-cream">
        <div className="container-boutique flex h-9 items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={announcementIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.5, ease }}
              className="text-center text-[10px] font-medium uppercase tracking-[0.24em] sm:text-[11px]"
            >
              {ANNOUNCEMENTS[announcementIndex]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <div
        className={`border-b transition-all duration-500 ${
          scrolled
            ? "border-gingham/60 bg-ivory/95 shadow-[0_10px_30px_-24px_rgba(75,44,32,0.6)] backdrop-blur"
            : "border-transparent bg-ivory"
        }`}
      >
        {/* Main header row */}
        <div className="container-boutique">
          <div className="flex items-center justify-between gap-4 py-2.5">
            <div className="flex flex-1 items-center gap-2">
              <button
                type="button"
                aria-label="Open menu"
                onClick={() => setMobileOpen(true)}
                className="grid h-10 w-10 place-items-center rounded-full text-chocolate transition-colors hover:bg-cream lg:hidden"
              >
                <Menu className="h-5 w-5" strokeWidth={1.4} />
              </button>
              <button
                type="button"
                aria-label="Search"
                onClick={() => setSearchOpen(true)}
                className="grid h-10 w-10 place-items-center rounded-full text-chocolate transition-colors hover:bg-cream"
              >
                <Search className="h-[18px] w-[18px]" strokeWidth={1.4} />
              </button>
              <span className="hidden max-w-[15rem] text-[11px] uppercase tracking-[0.22em] text-taupe lg:block">
                Small-batch printed in Arkansas
              </span>
            </div>

            <Link href="/" aria-label="Sugar & Cotton Co. home" className="group shrink-0">
              <span className="relative block">
                <Image
                  src="/brand/sugar-cotton-logo.png"
                  alt="Sugar & Cotton Co."
                  width={220}
                  height={220}
                  priority
                  className="h-[62px] w-[62px] rounded-[10px] object-cover shadow-[0_10px_26px_-18px_rgba(75,44,32,0.85)] ring-1 ring-gingham/70 transition-transform duration-500 group-hover:scale-[1.03] sm:h-[72px] sm:w-[72px] lg:h-[84px] lg:w-[84px]"
                />
              </span>
            </Link>

            <div className="flex flex-1 items-center justify-end gap-0.5 sm:gap-1.5">
              <Link
                href="/account"
                aria-label="Account"
                className="hidden h-10 w-10 place-items-center rounded-full text-chocolate transition-colors hover:bg-cream sm:grid"
              >
                <User className="h-[18px] w-[18px]" strokeWidth={1.4} />
              </Link>
              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className="relative grid h-10 w-10 place-items-center rounded-full text-chocolate transition-colors hover:bg-cream"
              >
                <Heart className="h-[18px] w-[18px]" strokeWidth={1.4} />
                {wishlist.ready && wishlist.count > 0 && (
                  <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-rose px-1 text-[9px] font-medium text-cream">
                    {wishlist.count}
                  </span>
                )}
              </Link>
              <button
                type="button"
                onClick={cart.openCart}
                aria-label="Open shopping bag"
                className="relative grid h-10 w-10 place-items-center rounded-full text-chocolate transition-colors hover:bg-cream"
              >
                <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.4} />
                {cart.ready && cart.count > 0 && (
                  <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-chocolate px-1 text-[9px] font-medium text-cream">
                    {cart.count}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Desktop navigation */}
        <div
          className="relative hidden border-t border-gingham/40 lg:block"
          onMouseLeave={() => setOpenMega(null)}
        >
          <nav className="container-boutique" aria-label="Primary">
            <ul className="flex items-center justify-center gap-6 xl:gap-8">
              {NAV_ITEMS.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href} onMouseEnter={() => setOpenMega(item.mega ?? null)}>
                    <Link
                      href={item.href}
                      className={`group relative flex items-center gap-1 py-3.5 text-[11px] uppercase tracking-[0.18em] transition-colors ${
                        item.accent ? "text-rose" : "text-chocolate"
                      } hover:text-rose`}
                    >
                      {item.label}
                      {item.mega && (
                        <ChevronDown className="h-3 w-3 transition-transform duration-300 group-hover:rotate-180" strokeWidth={1.6} />
                      )}
                      <span
                        className={`absolute bottom-2.5 left-0 h-px w-full origin-left bg-rose transition-transform duration-400 ${
                          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <AnimatePresence>
            {megaPanel && (
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease }}
                className="absolute left-0 right-0 top-full border-y border-gingham/60 bg-ivory shadow-boutique"
              >
                <div className="container-boutique grid grid-cols-12 gap-10 py-9">
                  <div className="col-span-7">
                    <p className="eyebrow text-rose">Shop the collection</p>
                    <h3 className="mt-2 font-serif text-3xl text-chocolate">{megaPanel.title}</h3>
                    <p className="mt-1.5 max-w-md text-sm leading-relaxed text-chocolate/70">{megaPanel.tagline}</p>
                    <ul className="mt-6 grid grid-cols-2 gap-x-8 gap-y-1">
                      {megaPanel.links.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            className="group flex items-center justify-between border-b border-gingham/40 py-2.5 text-sm text-chocolate/85 transition-colors hover:text-rose"
                          >
                            <span>{link.label}</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                              strokeWidth={1.5}
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="col-span-5">
                    <Link href={megaPanel.href} className="group relative block overflow-hidden rounded-md">
                      <div className="relative aspect-[16/10] w-full">
                        <Image
                          src={megaPanel.image}
                          alt={megaPanel.title}
                          fill
                          sizes="(min-width: 1024px) 420px, 100vw"
                          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-espresso/10 to-transparent" />
                      </div>
                      <span className="absolute bottom-4 left-4 text-[11px] uppercase tracking-[0.22em] text-cream">
                        Shop {megaPanel.title} →
                      </span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[80] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-espresso/50 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.42, ease }}
              className="absolute inset-y-0 left-0 flex w-[88%] max-w-sm flex-col bg-cream shadow-boutique"
            >
              <div className="flex items-center justify-between border-b border-gingham/60 px-5 py-4">
                <Link href="/" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
                  <Image
                    src="/brand/sugar-cotton-logo.png"
                    alt="Sugar & Cotton Co."
                    width={120}
                    height={120}
                    className="h-12 w-12 rounded-lg object-cover ring-1 ring-gingham/70"
                  />
                  <span className="font-script text-2xl leading-none text-chocolate">Sugar &amp; Cotton Co.</span>
                </Link>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setMobileOpen(false)}
                  className="grid h-9 w-9 place-items-center rounded-full text-chocolate transition-colors hover:bg-ivory"
                >
                  <X className="h-5 w-5" strokeWidth={1.4} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-4">
                <ul className="divide-y divide-gingham/50">
                  {NAV_ITEMS.map((item) => {
                    const mega = item.mega ? MEGA_MENUS[item.mega] : null;
                    return (
                      <li key={item.href} className="py-1">
                        <div className="flex items-center justify-between">
                          <Link
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className={`flex-1 py-3 text-[13px] uppercase tracking-[0.18em] ${
                              item.accent ? "text-rose" : "text-chocolate"
                            }`}
                          >
                            {item.label}
                          </Link>
                          {mega && (
                            <button
                              type="button"
                              aria-label={`Toggle ${item.label} submenu`}
                              onClick={() =>
                                setExpandedMobile(expandedMobile === item.mega ? null : (item.mega as string))
                              }
                              className="grid h-9 w-9 place-items-center rounded-full text-chocolate/70 transition-colors hover:bg-ivory"
                            >
                              <ChevronDown
                                className={`h-4 w-4 transition-transform duration-300 ${
                                  expandedMobile === item.mega ? "rotate-180" : ""
                                }`}
                                strokeWidth={1.5}
                              />
                            </button>
                          )}
                        </div>
                        <AnimatePresence initial={false}>
                          {mega && expandedMobile === item.mega && (
                            <motion.ul
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease }}
                              className="overflow-hidden pl-4"
                            >
                              {mega.links.map((link) => (
                                <li key={link.href}>
                                  <Link
                                    href={link.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="block py-2.5 text-[13px] text-chocolate/75"
                                  >
                                    {link.label}
                                  </Link>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <Link
                    href="/account"
                    onClick={() => setMobileOpen(false)}
                    className="btn-outline !px-4 !py-3 !text-[10px]"
                  >
                    <User className="h-3.5 w-3.5" strokeWidth={1.5} /> Account
                  </Link>
                  <Link
                    href="/wishlist"
                    onClick={() => setMobileOpen(false)}
                    className="btn-outline !px-4 !py-3 !text-[10px]"
                  >
                    <Heart className="h-3.5 w-3.5" strokeWidth={1.5} /> Wishlist
                  </Link>
                </div>
              </div>

              <div className="border-t border-gingham/60 bg-ivory px-5 py-4 text-xs leading-relaxed text-chocolate/70">
                <p className="font-serif text-base text-chocolate">{BRAND.tagline}</p>
                <p className="mt-1">{BRAND.email}</p>
                <p>{BRAND.phone}</p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <div className="fixed inset-0 z-[80]">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 bg-espresso/50 backdrop-blur-sm"
              onClick={() => setSearchOpen(false)}
            />
            <motion.div
              initial={{ y: -40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ duration: 0.35, ease }}
              className="relative mx-auto mt-24 w-[92%] max-w-2xl rounded-lg bg-ivory p-6 shadow-boutique sm:p-8"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="eyebrow text-rose">Search the boutique</p>
                  <h2 className="mt-1 font-serif text-2xl text-chocolate">What are you looking for?</h2>
                </div>
                <button
                  type="button"
                  aria-label="Close search"
                  onClick={() => setSearchOpen(false)}
                  className="grid h-9 w-9 place-items-center rounded-full text-chocolate transition-colors hover:bg-cream"
                >
                  <X className="h-5 w-5" strokeWidth={1.4} />
                </button>
              </div>

              <form onSubmit={submitSearch} className="mt-5 flex flex-col gap-3 sm:flex-row">
                <input
                  autoFocus
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Matching family tees, twirl dresses, baby bodysuits…"
                  className="field-input flex-1 focus:field-input-focus"
                />
                <button type="submit" className="btn-primary !py-3">
                  Search
                </button>
              </form>

              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  { label: "New Arrivals", href: "/collections/new-arrivals" },
                  { label: "Matching Family", href: "/collections/matching-family" },
                  { label: "Baby & Toddler", href: "/collections/baby-toddler" },
                  { label: "Best Sellers", href: "/collections/best-sellers" },
                  { label: "Sale", href: "/collections/sale" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSearchOpen(false)}
                    className="rounded-full border border-gingham px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-chocolate/80 transition-colors hover:border-rose hover:text-rose"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
