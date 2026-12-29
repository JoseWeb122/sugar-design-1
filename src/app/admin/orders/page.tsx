import type { Metadata } from "next";
import { getRecentOrders } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import AdminNav from "../AdminNav";
import { updateOrderStatusAction } from "../actions";
import { Eyebrow } from "@/components/ui/Decor";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Orders | Store Admin",
  robots: { index: false, follow: false },
};

const STATUSES = ["pending", "paid", "fulfilled", "cancelled"];

export default async function AdminOrdersPage() {
  const orders = await getRecentOrders(60);

  return (
    <section className="bg-cream py-12 lg:py-16">
      <div className="container-boutique">
        <Eyebrow>Owner dashboard</Eyebrow>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-chocolate sm:text-5xl">Orders</h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-chocolate/70">
          Move orders from pending to paid to fulfilled. When Shopify is connected these same statuses sync with Shopify
          admin fulfilment and tracking.
        </p>

        <div className="mt-8">
          <AdminNav current="/admin/orders" />
        </div>

        <div className="mt-10 rounded-lg border border-gingham/60 bg-ivory p-6">
          {orders.length === 0 ? (
            <p className="py-8 text-center text-sm text-chocolate/65">
              No orders yet. Complete a checkout on the storefront and it will appear here instantly.
            </p>
          ) : (
            <ul className="divide-y divide-gingham/50">
              {orders.map((order) => (
                <li key={order.id} className="grid gap-4 py-4 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-3">
                    <p className="font-serif text-lg leading-tight text-chocolate">{order.orderNumber}</p>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-chocolate/50">
                      {new Date(order.createdAt).toLocaleString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                  <div className="lg:col-span-3">
                    <p className="text-sm text-chocolate">{order.customerName}</p>
                    <p className="text-[12px] text-chocolate/60">{order.email}</p>
                  </div>
                  <div className="lg:col-span-2">
                    <p className="text-sm text-chocolate">{formatPrice(order.totalCents)}</p>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-chocolate/50">
                      {order.shippingMethod} · {order.paymentMethod.replace(/_/g, " ")}
                      {order.discountCode ? ` · ${order.discountCode}` : ""}
                    </p>
                  </div>
                  <div className="lg:col-span-4">
                    <form action={updateOrderStatusAction} className="flex items-end gap-3">
                      <input type="hidden" name="orderId" value={order.id} />
                      <label className="flex-1">
                        <span className="block text-[10px] uppercase tracking-[0.14em] text-chocolate/55">Status</span>
                        <select name="status" defaultValue={order.status} className="field-input mt-1 !py-2">
                          {STATUSES.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </label>
                      <button type="submit" className="btn-outline !px-5 !py-2.5 !text-[10px]">
                        Update
                      </button>
                    </form>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
