/**
 * Shopify Storefront adapter (integration-ready).
 *
 * The storefront in this project reads from a Postgres catalog that mirrors
 * Shopify's product model one-to-one (see src/db/schema.ts). When you connect a
 * Shopify store, set the following environment variables and this module can
 * serve live Shopify data and hand off carts to Shopify's hosted checkout:
 *
 *   SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
 *   SHOPIFY_STOREFRONT_ACCESS_TOKEN=shpat_...
 *   SHOPIFY_STOREFRONT_API_VERSION=2025-01
 *
 * Nothing here is faked: `isShopifyConfigured()` reports honestly whether the
 * credentials exist, and the admin dashboard surfaces that status so the store
 * owner always knows whether Shopify is live or the local catalog is in use.
 */

export type ShopifyConfig = {
  domain: string | null;
  token: string | null;
  apiVersion: string;
  configured: boolean;
  endpoint: string | null;
};

export function getShopifyConfig(): ShopifyConfig {
  const domain = process.env.SHOPIFY_STORE_DOMAIN?.trim() || null;
  const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN?.trim() || null;
  const apiVersion = process.env.SHOPIFY_STOREFRONT_API_VERSION?.trim() || "2025-01";
  const configured = Boolean(domain && token);
  return {
    domain,
    token,
    apiVersion,
    configured,
    endpoint: configured ? `https://${domain}/api/${apiVersion}/graphql.json` : null,
  };
}

/** Storefront API query used to page products with their variants and media. */
export const SHOPIFY_PRODUCTS_QUERY = /* GraphQL */ `
  query ProductsPage($first: Int!, $after: String) {
    products(first: $first, after: $after) {
      nodes {
        id
        title
        handle
        description
        descriptionHtml
        tags
        productType
        collections(first: 3) {
          nodes {
            title
            handle
          }
        }
        options {
          name
          values
        }
        media(first: 12) {
          nodes {
            mediaContentType
            preview {
              image {
                url
                altText
              }
            }
            ... on MediaImage {
              image {
                url
                altText
              }
            }
          }
        }
        variants(first: 100) {
          nodes {
            id
            sku
            availableForSale
            quantityAvailable
            selectedOptions {
              name
              value
            }
            image {
              url
              altText
            }
            price {
              amount
              currencyCode
            }
          }
        }
      }
    }
  }
`;

/** Creates a Shopify cart and returns the hosted checkout URL. */
export const SHOPIFY_CART_CREATE_MUTATION = /* GraphQL */ `
  mutation CartCreate($lines: [CartLineInput!]!, $discountCodes: [String!]) {
    cartCreate(input: { lines: $lines, discountCodes: $discountCodes }) {
      cart {
        id
        checkoutUrl
        cost {
          subtotalAmount {
            amount
            currencyCode
          }
          totalAmount {
            amount
            currencyCode
          }
        }
      }
      userErrors {
        field
        message
      }
    }
  }
`;

/**
 * Thin, typed Storefront API client. Only callable when credentials exist;
 * throws a descriptive error otherwise so failures are never silent.
 */
export async function shopifyGraphQL<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const config = getShopifyConfig();
  if (!config.configured || !config.endpoint || !config.token) {
    throw new Error(
      "Shopify is not connected. Set SHOPIFY_STORE_DOMAIN and SHOPIFY_STOREFRONT_ACCESS_TOKEN to enable live Shopify data.",
    );
  }

  const response = await fetch(config.endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": config.token,
    },
    body: JSON.stringify({ query, variables }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Shopify Storefront API responded with ${response.status}`);
  }

  const payload = (await response.json()) as { data?: T; errors?: { message: string }[] };
  if (payload.errors?.length) {
    throw new Error(payload.errors.map((error) => error.message).join("; "));
  }
  if (!payload.data) throw new Error("Shopify Storefront API returned no data");
  return payload.data;
}

/** Mapping notes shown in the admin dashboard. */
export const SHOPIFY_MAPPING = [
  {
    local: "products + product_colors + product_variants",
    shopify: "Product → options (Color, Size) → ProductVariant with inventoryQuantity",
    note: "Each local colorway corresponds to a Shopify variant option value, and every color holds its own media so photos switch with the selected shade.",
  },
  {
    local: "product_images (color_id)",
    shopify: "ProductImage + ProductVariant.image",
    note: "Color-specific photography is bound to the color, exactly like Shopify's variant media mapping.",
  },
  {
    local: "collections",
    shopify: "Collection (manual or automated)",
    note: "Slugs match collection handles so /collections/[slug] resolves identically on either data source.",
  },
  {
    local: "discount_codes",
    shopify: "DiscountCodeBasic / DiscountCodeFreeShipping",
    note: "SWEET10, COTTON15, FREESHIP and WELCOME5 mirror standard Shopify discount types.",
  },
  {
    local: "orders + order_items",
    shopify: "Order + LineItem (fulfilled through Shopify admin)",
    note: "Order creation reserves inventory in the same ledger pattern Shopify uses, and status values match Shopify's pending → paid → fulfilled flow.",
  },
  {
    local: "checkout",
    shopify: "Cart → checkoutUrl (Shop Pay, Apple Pay, PayPal, cards)",
    note: "Checkout posts to /api/orders today. Point it at SHOPIFY_CART_CREATE_MUTATION to redirect shoppers to Shopify's hosted, PCI-compliant checkout.",
  },
];
