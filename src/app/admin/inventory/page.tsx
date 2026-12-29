import type { Metadata } from "next";
import { getProducts } from "@/lib/catalog";
import AdminNav from "../AdminNav";
import { saveInventoryAction } from "../actions";
import { Eyebrow } from "@/components/ui/Decor";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Inventory | Store Admin",
  robots: { index: false, follow: false },
};

export default async function AdminInventoryPage() {
  const products = await getProducts();
  const totalVariants = products.reduce((sum, product) => sum + product.variants.length, 0);

  return (
    <section className="bg-cream py-12 lg:py-16">
      <div className="container-boutique">
        <Eyebrow>Owner dashboard</Eyebrow>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-chocolate sm:text-5xl">Inventory</h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-chocolate/70">
          Update stock for every colorway and size in one pass. A quantity of 0 hides that size from the size selector on
          the product page, exactly as a Shopify variant becomes unavailable.
        </p>

        <div className="mt-8">
          <AdminNav current="/admin/inventory" />
        </div>

        <form action={saveInventoryAction} className="mt-10">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-gingham/60 bg-ivory px-5 py-4">
            <p className="text-[11px] uppercase tracking-[0.16em] text-chocolate/60">
              {products.length} products · {totalVariants} variants
            </p>
            <button type="submit" className="btn-primary !px-6 !py-3 !text-[10px]">
              Save all inventory
            </button>
          </div>

          <div className="space-y-5">
            {products.map((product) => (
              <div key={product.id} className="rounded-lg border border-gingham/60 bg-ivory p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-serif text-xl text-chocolate">{product.name}</h2>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-chocolate/50">
                    {product.collection?.name ?? product.collectionSlug}
                  </p>
                </div>

                <div className="mt-4 space-y-4">
                  {product.colors.map((color) => {
                    const variants = product.variants.filter((variant) => variant.colorId === color.id);
                    if (!variants.length) return null;
                    return (
                      <div key={color.id} className="rounded-md border border-gingham/50 bg-cream p-4">
                        <p className="flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-chocolate">
                          <span
                            className="inline-block h-3.5 w-3.5 rounded-full ring-1 ring-gingham"
                            style={{ backgroundColor: color.hex }}
                          />
                          {color.name}
                        </p>
                        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
                          {variants.map((variant) => (
                            <label key={variant.id} className="block">
                              <span className="block text-[10px] uppercase tracking-[0.14em] text-chocolate/55">
                                {variant.size}
                              </span>
                              <input
                                type="number"
                                min="0"
                                step="1"
                                name={`inventory:${variant.id}`}
                                defaultValue={variant.inventory}
                                className={`field-input mt-1 !py-2 ${
                                  variant.inventory === 0 ? "!border-rose/60 !text-rose" : ""
                                }`}
                              />
                            </label>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex justify-end">
            <button type="submit" className="btn-primary">
              Save all inventory
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
