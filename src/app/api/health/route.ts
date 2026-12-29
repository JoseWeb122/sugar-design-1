import { NextResponse } from "next/server";
import { pingDatabase } from "@/lib/catalog";
import { getShopifyConfig } from "@/lib/shopify";

export async function GET() {
  let databaseOk = false;
  try {
    databaseOk = await pingDatabase();
  } catch (error) {
    console.error("health check database error", error);
  }

  const shopify = getShopifyConfig();

  return NextResponse.json(
    {
      status: databaseOk ? "ok" : "degraded",
      service: "Sugar & Cotton Co. storefront",
      database: databaseOk ? "connected" : "unavailable",
      shopify: shopify.configured ? "connected" : "not_configured",
      timestamp: new Date().toISOString(),
    },
    { status: databaseOk ? 200 : 503 },
  );
}
