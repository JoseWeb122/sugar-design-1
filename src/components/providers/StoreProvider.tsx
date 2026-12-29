"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type CartItem = {
  key: string;
  productId: number;
  variantId: number;
  slug: string;
  name: string;
  color: string;
  colorHex: string;
  size: string;
  priceCents: number;
  compareAtCents: number | null;
  image: string;
  quantity: number;
  personalization: string | null;
};

export type AppliedDiscount = {
  code: string;
  kind: string;
  value: number;
  freeShipping: boolean;
  description: string;
};

export type WishlistItem = {
  slug: string;
  name: string;
  priceCents: number;
  compareAtCents: number | null;
  image: string;
};

type Toast = { id: number; message: string; tone: "success" | "error" };

type CartContextValue = {
  items: CartItem[];
  ready: boolean;
  count: number;
  subtotalCents: number;
  discount: AppliedDiscount | null;
  discountCents: number;
  shippingMethod: string;
  shippingCents: number;
  totalCents: number;
  isOpen: boolean;
  addItem: (item: Omit<CartItem, "key" | "quantity">, quantity?: number) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  applyDiscount: (code: string) => Promise<{ ok: boolean; message: string }>;
  removeDiscount: () => void;
  setShippingMethod: (method: string) => void;
};

type WishlistContextValue = {
  items: WishlistItem[];
  ready: boolean;
  count: number;
  has: (slug: string) => boolean;
  toggle: (item: WishlistItem) => void;
  remove: (slug: string) => void;
};

type ToastContextValue = {
  toasts: Toast[];
  toast: (message: string, tone?: "success" | "error") => void;
  dismiss: (id: number) => void;
};

const CART_KEY = "scc:cart:v1";
const DISCOUNT_KEY = "scc:discount:v1";
const WISHLIST_KEY = "scc:wishlist:v1";
const SHIPPING_KEY = "scc:shipping:v1";

export const STANDARD_SHIPPING_CENTS = 695;
export const EXPRESS_SHIPPING_CENTS = 1495;
export const FREE_SHIPPING_THRESHOLD_CENTS = 7500;

const CartContext = createContext<CartContextValue | null>(null);
const WishlistContext = createContext<WishlistContextValue | null>(null);
const ToastContext = createContext<ToastContextValue | null>(null);

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [discount, setDiscount] = useState<AppliedDiscount | null>(null);
  const [shippingMethod, setShippingMethodState] = useState("standard");
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [ready, setReady] = useState(false);
  const [wishlistReady, setWishlistReady] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastId = useRef(0);

  useEffect(() => {
    setItems(readJson<CartItem[]>(CART_KEY, []));
    setDiscount(readJson<AppliedDiscount | null>(DISCOUNT_KEY, null));
    setWishlist(readJson<WishlistItem[]>(WISHLIST_KEY, []));
    const storedShipping = window.localStorage.getItem(SHIPPING_KEY);
    if (storedShipping) setShippingMethodState(storedShipping);
    setReady(true);
    setWishlistReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items, ready]);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(DISCOUNT_KEY, JSON.stringify(discount));
  }, [discount, ready]);

  useEffect(() => {
    if (!wishlistReady) return;
    window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  }, [wishlist, wishlistReady]);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(SHIPPING_KEY, shippingMethod);
  }, [shippingMethod, ready]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const toast = useCallback((message: string, tone: "success" | "error" = "success") => {
    toastId.current += 1;
    const id = toastId.current;
    setToasts((current) => [...current, { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((t) => t.id !== id));
  }, []);

  const addItem = useCallback<CartContextValue["addItem"]>((item, quantity = 1) => {
    const key = `${item.variantId}${item.personalization ? `::${item.personalization}` : ""}`;
    setItems((current) => {
      const existing = current.find((entry) => entry.key === key);
      if (existing) {
        return current.map((entry) =>
          entry.key === key ? { ...entry, quantity: Math.min(entry.quantity + quantity, 30) } : entry,
        );
      }
      return [...current, { ...item, key, quantity }];
    });
    setIsOpen(true);
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    setItems((current) =>
      quantity <= 0
        ? current.filter((entry) => entry.key !== key)
        : current.map((entry) => (entry.key === key ? { ...entry, quantity: Math.min(quantity, 30) } : entry)),
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((current) => current.filter((entry) => entry.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setDiscount(null);
  }, []);

  const subtotalCents = useMemo(() => items.reduce((sum, item) => sum + item.priceCents * item.quantity, 0), [items]);

  const discountCents = useMemo(() => {
    if (!discount) return 0;
    if (discount.kind === "percent") return Math.round((subtotalCents * discount.value) / 100);
    if (discount.kind === "fixed") return Math.min(discount.value, subtotalCents);
    return 0;
  }, [discount, subtotalCents]);

  const shippingCents = useMemo(() => {
    const afterDiscount = Math.max(0, subtotalCents - discountCents);
    if (shippingMethod === "express") return EXPRESS_SHIPPING_CENTS;
    if (discount?.freeShipping) return 0;
    if (afterDiscount >= FREE_SHIPPING_THRESHOLD_CENTS) return 0;
    return STANDARD_SHIPPING_CENTS;
  }, [discount, discountCents, shippingMethod, subtotalCents]);

  const totalCents = Math.max(0, subtotalCents - discountCents) + (items.length ? shippingCents : 0);

  const applyDiscount = useCallback(
    async (code: string) => {
      try {
        const response = await fetch("/api/discounts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code, subtotalCents }),
        });
        const data = (await response.json()) as {
          valid: boolean;
          code: string;
          kind: string;
          value: number;
          freeShipping: boolean;
          description: string;
          message: string;
        };
        if (!data.valid) return { ok: false, message: data.message };
        setDiscount({
          code: data.code,
          kind: data.kind,
          value: data.value,
          freeShipping: data.freeShipping,
          description: data.description,
        });
        return { ok: true, message: data.message };
      } catch {
        return { ok: false, message: "We could not check that code. Please try again." };
      }
    },
    [subtotalCents],
  );

  const removeDiscount = useCallback(() => setDiscount(null), []);

  const cartValue = useMemo<CartContextValue>(
    () => ({
      items,
      ready,
      count: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotalCents,
      discount,
      discountCents,
      shippingMethod,
      shippingCents,
      totalCents,
      isOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      applyDiscount,
      removeDiscount,
      setShippingMethod: setShippingMethodState,
    }),
    [
      addItem,
      applyDiscount,
      clearCart,
      discount,
      discountCents,
      isOpen,
      items,
      ready,
      removeDiscount,
      removeItem,
      shippingCents,
      shippingMethod,
      subtotalCents,
      totalCents,
      updateQuantity,
    ],
  );

  const wishlistValue = useMemo<WishlistContextValue>(
    () => ({
      items: wishlist,
      ready: wishlistReady,
      count: wishlist.length,
      has: (slug: string) => wishlist.some((item) => item.slug === slug),
      toggle: (item: WishlistItem) =>
        setWishlist((current) =>
          current.some((entry) => entry.slug === item.slug)
            ? current.filter((entry) => entry.slug !== item.slug)
            : [...current, item],
        ),
      remove: (slug: string) => setWishlist((current) => current.filter((entry) => entry.slug !== slug)),
    }),
    [wishlist, wishlistReady],
  );

  const toastValue = useMemo<ToastContextValue>(() => ({ toasts, toast, dismiss }), [dismiss, toast, toasts]);

  return (
    <ToastContext.Provider value={toastValue}>
      <CartContext.Provider value={cartValue}>
        <WishlistContext.Provider value={wishlistValue}>{children}</WishlistContext.Provider>
      </CartContext.Provider>
    </ToastContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside StoreProvider");
  return context;
}

export function useWishlist(): WishlistContextValue {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used inside StoreProvider");
  return context;
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used inside StoreProvider");
  return context;
}
