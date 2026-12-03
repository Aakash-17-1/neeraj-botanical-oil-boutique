import { inr } from "@/data/catalog";
import type { CartItem } from "@/lib/cart";

export type Customer = {
  name: string; mobile: string; house: string; street: string; area: string; city: string; state: string; pin: string;
  landmark?: string; email?: string; notes?: string; giftMessage?: string;
};

export function makeOrderId(date = new Date(), rand = Math.random) {
  const d = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, "0")}${String(date.getDate()).padStart(2, "0")}`;
  return `NE-${d}-${String(Math.floor(rand() * 10000)).padStart(4, "0")}`;
}

export const isValidMobile = (m: string) => /^[6-9]\d{9}$/.test(m.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, ""));
export const isValidPin = (p: string) => /^[1-9]\d{5}$/.test(p.trim());

export function buildOrderMessage(o: {
  id: string; c: Customer; items: CartItem[]; subtotal: number; discountNote: string; code?: string; hasUnpriced: boolean;
}) {
  const { c } = o;
  const lines = [
    `*New Order — Neeraj Essential Oil*`,
    `Order ID: ${o.id}`,
    ``,
    `*Customer*`,
    `Name: ${c.name}`,
    `Phone: ${c.mobile}`,
    c.email ? `Email: ${c.email}` : "",
    ``,
    `*Delivery Address*`,
    `${c.house}, ${c.street}`,
    `${c.area}${c.landmark ? `, near ${c.landmark}` : ""}`,
    `${c.city}, ${c.state} – ${c.pin}`,
    `PIN: ${c.pin}`,
    ``,
    `*Items*`,
    ...o.items.map((i, n) =>
      `${n + 1}. ${i.name} (${i.variant}) × ${i.qty} — ${i.unitPrice != null ? `${inr(i.unitPrice)} each = ${inr(i.unitPrice * i.qty)}` : "price to confirm"}`,
    ),
    ``,
    `Subtotal: ${inr(o.subtotal)}${o.hasUnpriced ? " + items priced on confirmation" : ""}`,
    `Discount (10%): -${inr(orderTotals(o.subtotal).discount)}${o.code ? ` (code ${o.code})` : ""}`,
    `Shipping: ${inr(SHIPPING_FEE)}`,
    `Final payable: ${inr(orderTotals(o.subtotal).payable)}`,
    c.giftMessage ? `\nGift message: ${c.giftMessage}` : "",
    c.notes ? `Order notes: ${c.notes}` : "",
    ``,
    `Payment: UPI (after order total is confirmed)`,
  ];
  return lines.filter((l, i, a) => !(l === "" && a[i - 1] === "")).filter((l) => l !== undefined).join("\n").replace(/\n{3,}/g, "\n\n");
}

export const upiUri = (upi: string, payee: string, amount: string, orderId: string) =>
  `upi://pay?pa=${encodeURIComponent(upi)}&pn=${encodeURIComponent(payee)}${amount ? `&am=${encodeURIComponent(amount)}` : ""}${orderId ? `&tn=${encodeURIComponent(orderId)}` : ""}&cu=INR`;

export const SHIPPING_FEE = 100;
export function orderTotals(subtotal: number) {
  const discount = Math.round(subtotal * 0.1);
  const shipping = subtotal > 0 ? SHIPPING_FEE : 0;
  return { subtotal, discount, shipping, payable: subtotal - discount + shipping };
}
