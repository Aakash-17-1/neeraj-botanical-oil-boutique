import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { reconcileGiftBoxes } from "@/lib/gift-box";

export type CartItem = {
  key: string;
  slug: string;
  name: string;
  variant: string;
  unitPrice: number | null;
  qty: number;
  image: string;
  kind: "product" | "combo";
  contents?: string[];
};

type Ctx = {
  items: CartItem[];
  add: (item: Omit<CartItem, "qty">, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  hasUnpriced: boolean;
  gift: { on: boolean; message: string };
  setGift: (g: { on: boolean; message: string }) => void;
  code: string;
  setCode: (c: string) => void;
};

const CartCtx = createContext<Ctx | null>(null);
const KEY = "ne-cart-v1";

export function cartSubtotal(items: CartItem[]) {
  return items.reduce((s, i) => s + (i.unitPrice ?? 0) * i.qty, 0);
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [gift, setGift] = useState({ on: false, message: "" });
  const [code, setCode] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const d = JSON.parse(raw);
        const savedItems: CartItem[] = Array.isArray(d.items) ? d.items : [];
        const updatedItems = reconcileGiftBoxes(savedItems);
        setItems(updatedItems);
        if (JSON.stringify(savedItems) !== JSON.stringify(updatedItems)) {
          toast.info(updatedItems.length < savedItems.length ? "A saved gift box needs rebuilding with three available 30 ml oils." : "Your saved gift boxes now contain 30 ml bottles. Please review the updated total.");
        }
        setGift(d.gift ?? { on: false, message: "" });
        setCode(d.code ?? "");
      }
    } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify({ items, gift, code }));
  }, [items, gift, code, loaded]);

  const add: Ctx["add"] = (item, qty = 1) =>
    setItems((prev) => {
      const ex = prev.find((p) => p.key === item.key);
      if (ex) return prev.map((p) => (p.key === item.key ? { ...p, qty: p.qty + qty } : p));
      return [...prev, { ...item, qty }];
    });
  const setQty = (key: string, qty: number) =>
    setItems((prev) => prev.map((p) => (p.key === key ? { ...p, qty: Math.max(1, Math.min(99, qty)) } : p)));
  const remove = (key: string) => setItems((prev) => prev.filter((p) => p.key !== key));

  return (
    <CartCtx.Provider
      value={{
        items, add, setQty, remove, clear: () => setItems([]),
        count: items.reduce((s, i) => s + i.qty, 0),
        subtotal: cartSubtotal(items),
        hasUnpriced: items.some((i) => i.unitPrice == null),
        gift, setGift, code, setCode,
      }}
    >
      {children}
    </CartCtx.Provider>
  );
}

export function useCart() {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}
