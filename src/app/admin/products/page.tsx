import type { Metadata } from "next";
import Image from "next/image";
import { getCollections, getProducts } from "@/lib/catalog";
import { SIZE_SETS } from "@/db/seed";
import AdminNav from "../AdminNav";
import { addColorwayAction, createCollectionAction, createProductAction, updateProductAction } from "../actions";
import { Eyebrow, HeartDivider } from "@/components/ui/Decor";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Products | Store Admin",
  robots: { index: false, follow: false },
};

export default async function AdminProductsPage() {
  const [products, collections] = await Promise.all([getProducts(), getCollections()]);

  return (
    <section className="bg-cream py-12 lg:py-16">
      <div className="container-boutique">
        <Eyebrow>Owner dashboard</Eyebrow>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-chocolate sm:text-5xl">Products &amp; Designs</h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-chocolate/70">
          Upload a new design, adjust pricing, and flag pieces as new arrivals or best sellers. Colors, sizes and
          inventory live in the variant editor.
        </p>

        <div className="mt-8">
          <AdminNav current="/admin/products" />
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="rounded-lg border border-gingham/60 bg-ivory p-6">
              <h2 className="font-serif text-2xl text-chocolate">Catalog ({products.length})</h2>
              <ul className="mt-5 space-y-4">
                {products.map((product) => {
                  const stock = product.variants.reduce((sum, variant) => sum + Math.max(0, variant.inventory), 0);
                  return (
                    <li key={product.id} className="rounded-md border border-gingham/50 bg-cream p-4">
                      <div className="flex flex-wrap items-start gap-4">
                        <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-sm bg-ivory">
                          {product.colors[0] && (
                            <Image
                              src={product.colors[0].image}
                              alt={product.name}
                              fill
                              sizes="64px"
                              className="object-cover"
                            />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-serif text-lg leading-tight text-chocolate">{product.name}</p>
                          <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-chocolate/55">
                            {product.collection?.name ?? product.collectionSlug} · /{product.slug} ·{" "}
                            {product.colors.length} colors · {product.variants.length} variants · {stock} in stock
                          </p>
                        </div>
                      </div>

                      <form action={updateProductAction} className="mt-4 flex flex-wrap items-end gap-4">
                        <input type="hidden" name="productId" value={product.id} />
                        <label>
                          <span className="eyebrow text-chocolate/70">Price ($)</span>
                          <input
                            name="price"
                            type="number"
                            step="0.01"
                            min="0"
                            defaultValue={(product.priceCents / 100).toFixed(2)}
                            className="field-input mt-1.5 !w-28 !py-2"
                          />
                        </label>
                        <label className="flex items-center gap-2 text-[12px] text-chocolate/75">
                          <input type="checkbox" name="isActive" defaultChecked={product.isActive} className="h-4 w-4 accent-chocolate" />
                          Active
                        </label>
                        <label className="flex items-center gap-2 text-[12px] text-chocolate/75">
                          <input type="checkbox" name="isNew" defaultChecked={product.isNew} className="h-4 w-4 accent-chocolate" />
                          New arrival
                        </label>
                        <label className="flex items-center gap-2 text-[12px] text-chocolate/75">
                          <input
                            type="checkbox"
                            name="isBestSeller"
                            defaultChecked={product.isBestSeller}
                            className="h-4 w-4 accent-chocolate"
                          />
                          Best seller
                        </label>
                        <button type="submit" className="btn-primary !px-5 !py-2.5 !text-[10px]">
                          Save
                        </button>
                      </form>

                      <details className="group mt-3">
                        <summary className="cursor-pointer text-[11px] uppercase tracking-[0.16em] text-rose">
                          + Add a colorway or new photography
                        </summary>
                        <form action={addColorwayAction} className="mt-3 grid gap-3 sm:grid-cols-2">
                          <input type="hidden" name="productId" value={product.id} />
                          <label>
                            <span className="eyebrow text-chocolate/70">Color name</span>
                            <input name="colorName" required placeholder="Dusty Rose" className="field-input mt-1.5 !py-2" />
                          </label>
                          <label>
                            <span className="eyebrow text-chocolate/70">Hex</span>
                            <input name="colorHex" defaultValue="#B97F79" className="field-input mt-1.5 !py-2" />
                          </label>
                          <label className="sm:col-span-2">
                            <span className="eyebrow text-chocolate/70">Photo URL for this color</span>
                            <input name="imageUrl" placeholder="/images/product-tee-cream.jpg" className="field-input mt-1.5 !py-2" />
                          </label>
                          <label className="sm:col-span-2">
                            <span className="eyebrow text-chocolate/70">Sizes (comma separated)</span>
                            <input
                              name="sizes"
                              defaultValue={(SIZE_SETS[product.sizeType] ?? SIZE_SETS.kids).join(", ")}
                              className="field-input mt-1.5 !py-2"
                            />
                          </label>
                          <button type="submit" className="btn-outline sm:col-span-2 !py-2.5 !text-[10px]">
                            Add colorway
                          </button>
                        </form>
                      </details>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-[12.5rem] rounded-lg border border-gingham/60 bg-ivory p-6">
              <h2 className="font-serif text-2xl text-chocolate">Add a new design</h2>
              <p className="mt-2 text-[12px] leading-relaxed text-chocolate/60">
                Creates the product, its first colorway and a variant for every size you list. Photograph the colorways
                and add more colors in Shopify or here.
              </p>

              <form action={createProductAction} className="mt-5 space-y-3">
                <label className="block">
                  <span className="eyebrow text-chocolate/70">Product name</span>
                  <input name="name" required placeholder="Prairie Days Graphic Tee" className="field-input mt-2" />
                </label>
                <label className="block">
                  <span className="eyebrow text-chocolate/70">Collection</span>
                  <select name="collectionSlug" className="field-input mt-2" defaultValue="baby-toddler">
                    {collections.map((collection) => (
                      <option key={collection.id} value={collection.slug}>
                        {collection.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="eyebrow text-chocolate/70">Sizing type</span>
                  <select name="sizeType" className="field-input mt-2" defaultValue="kids">
                    <option value="baby">Baby (0–24M)</option>
                    <option value="kids">Children (2T–8)</option>
                    <option value="adult">Adult unisex</option>
                    <option value="family">Family (youth + adult)</option>
                  </select>
                </label>
                <label className="block">
                  <span className="eyebrow text-chocolate/70">Price ($)</span>
                  <input name="price" type="number" step="0.01" min="0" defaultValue="28" className="field-input mt-2" />
                </label>
                <label className="block">
                  <span className="eyebrow text-chocolate/70">First color name</span>
                  <input name="colorName" defaultValue="Vintage Cream" className="field-input mt-2" />
                </label>
                <label className="block">
                  <span className="eyebrow text-chocolate/70">Color hex</span>
                  <input name="colorHex" defaultValue="#F2EADB" className="field-input mt-2" />
                </label>
                <label className="block">
                  <span className="eyebrow text-chocolate/70">Photo URL</span>
                  <input
                    name="imageUrl"
                    placeholder="/images/product-tee-cream.jpg"
                    className="field-input mt-2"
                  />
                </label>
                <label className="block">
                  <span className="eyebrow text-chocolate/70">Sizes (comma separated)</span>
                  <input
                    name="sizes"
                    defaultValue={SIZE_SETS.kids.join(", ")}
                    className="field-input mt-2"
                  />
                </label>
                <label className="block">
                  <span className="eyebrow text-chocolate/70">Short description</span>
                  <textarea name="description" rows={3} className="field-input mt-2" />
                </label>
                <button type="submit" className="btn-primary w-full">
                  Create product
                </button>
              </form>

              <HeartDivider className="my-6" />
              <h2 className="font-serif text-2xl text-chocolate">Create a collection</h2>
              <p className="mt-2 text-[12px] leading-relaxed text-chocolate/60">
                Collections appear in the header mega menu, the homepage grid and /collections.
              </p>
              <form action={createCollectionAction} className="mt-4 space-y-3">
                <label className="block">
                  <span className="eyebrow text-chocolate/70">Name</span>
                  <input name="name" required placeholder="Easter & Spring" className="field-input mt-2" />
                </label>
                <label className="block">
                  <span className="eyebrow text-chocolate/70">Slug</span>
                  <input name="slug" required placeholder="easter-spring" className="field-input mt-2" />
                </label>
                <label className="block">
                  <span className="eyebrow text-chocolate/70">Tagline</span>
                  <input name="tagline" placeholder="Fresh starts and little bows" className="field-input mt-2" />
                </label>
                <label className="block">
                  <span className="eyebrow text-chocolate/70">Description</span>
                  <textarea name="description" rows={2} className="field-input mt-2" />
                </label>
                <label className="block">
                  <span className="eyebrow text-chocolate/70">Cover photo URL</span>
                  <input name="image" placeholder="/images/hero-family.jpg" className="field-input mt-2" />
                </label>
                <button type="submit" className="btn-primary w-full">
                  Create collection
                </button>
              </form>

              <HeartDivider className="my-6" />
              <p className="text-[12px] leading-relaxed text-chocolate/60">
                Need to edit colorways or upload more photography? Connect Shopify and every colorway maps to a variant
                option with its own media.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
