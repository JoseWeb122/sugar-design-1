import { NextResponse } from "next/server";
import { validateDiscount } from "@/lib/catalog";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { code?: string; subtotalCents?: number };
    const code = typeof body.code === "string" ? body.code : "";
    const subtotal = typeof body.subtotalCents === "number" ? body.subtotalCents : 0;
    const result = await validateDiscount(code, subtotal);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      {
        valid: false,
        code: "",
        kind: "percent",
        value: 0,
        description: "",
        discountCents: 0,
        freeShipping: false,
        message: "We could not verify that code right now.",
      },
      { status: 400 },
    );
  }
}
