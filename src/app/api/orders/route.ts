import { NextResponse } from "next/server";
import { createOrder, type OrderLineInput } from "@/lib/catalog";

type IncomingItem = {
  productId?: number | null;
  variantId?: number | null;
  name?: string;
  color?: string | null;
  size?: string | null;
  unitPriceCents?: number;
  quantity?: number;
  image?: string | null;
  personalization?: string | null;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      customerName?: string;
      phone?: string;
      shippingAddress?: Record<string, string>;
      shippingMethod?: string;
      paymentMethod?: string;
      discountCode?: string | null;
      note?: string | null;
      items?: IncomingItem[];
    };

    const email = (body.email ?? "").trim();
    const customerName = (body.customerName ?? "").trim();
    const items = Array.isArray(body.items) ? body.items : [];

    if (!email || !email.includes("@")) {
      return NextResponse.json({ ok: false, message: "A valid email address is required." }, { status: 400 });
    }
    if (!customerName) {
      return NextResponse.json({ ok: false, message: "Please add your name." }, { status: 400 });
    }
    if (!items.length) {
      return NextResponse.json({ ok: false, message: "Your bag is empty." }, { status: 400 });
    }

    const lines: OrderLineInput[] = items
      .filter((item) => typeof item.name === "string" && typeof item.unitPriceCents === "number")
      .map((item) => ({
        productId: typeof item.productId === "number" ? item.productId : null,
        variantId: typeof item.variantId === "number" ? item.variantId : null,
        name: item.name as string,
        color: item.color ?? null,
        size: item.size ?? null,
        unitPriceCents: Number(item.unitPriceCents),
        quantity: Math.max(1, Math.min(30, Number(item.quantity ?? 1))),
        image: item.image ?? null,
        personalization: item.personalization ?? null,
      }));

    const address = body.shippingAddress ?? {};
    const requiredAddress = ["address1", "city", "state", "postalCode", "country"];
    const missing = requiredAddress.filter((key) => !String(address[key] ?? "").trim());
    if (missing.length) {
      return NextResponse.json(
        { ok: false, message: `Please complete your shipping address (${missing.join(", ")}).` },
        { status: 400 },
      );
    }

    const order = await createOrder({
      email,
      customerName,
      phone: body.phone ?? null,
      shippingAddress: address,
      shippingMethod: body.shippingMethod === "express" ? "express" : "standard",
      paymentMethod: body.paymentMethod ?? "shopify_pending",
      discountCode: body.discountCode ?? null,
      note: body.note ?? null,
      items: lines,
    });

    return NextResponse.json({
      ok: true,
      orderNumber: order.orderNumber,
      totalCents: order.totalCents,
      message: "Order received.",
    });
  } catch (error) {
    console.error("order error", error);
    return NextResponse.json({ ok: false, message: "We could not place your order. Please try again." }, { status: 500 });
  }
}
