import { inr } from "@/data/catalog";
import type { CartItem } from "@/lib/cart";

export type Customer = {
  name: string; mobile: string; house: string; street: string; area: string; city: string; state: string; pin: string;
  landmark?: string; email?: string; notes?: string; giftMessage?: string;
};

export type PendingOrder = {
  id: string;
  c: Customer;
  items: CartItem[];
  subtotal: number;
  code?: string;
  hasUnpriced: boolean;
  paidConfirmed?: boolean;
};

const PENDING_KEY = "ne-pending-order-v1";

export function savePendingOrder(order: PendingOrder) {
  try {
    const raw = JSON.stringify(order);
    sessionStorage.setItem(PENDING_KEY, raw);
    localStorage.setItem(PENDING_KEY, raw);
  } catch {}
}

export function loadPendingOrder(orderId?: string): PendingOrder | null {
  try {
    const raw = sessionStorage.getItem(PENDING_KEY) ?? localStorage.getItem(PENDING_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PendingOrder;
    if (!parsed?.id || !Array.isArray(parsed.items)) return null;
    if (orderId && parsed.id !== orderId) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function makeOrderId(date = new Date(), rand = Math.random) {
  const d = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, "0")}${String(date.getDate()).padStart(2, "0")}`;
  return `NE-${d}-${String(Math.floor(rand() * 10000)).padStart(4, "0")}`;
}

export const isValidMobile = (m: string) => /^[6-9]\d{9}$/.test(m.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, ""));
export const isValidPin = (p: string) => /^[1-9]\d{5}$/.test(p.trim());

export function buildOrderMessage(o: {
  id: string; c: Customer; items: CartItem[]; subtotal: number; discountNote?: string; code?: string; hasUnpriced: boolean;
}) {
  const { c } = o;
  const totals = orderTotals(o.subtotal);
  const lines = [
    `*Order & Payment Details — Neeraj Essential Oil*`,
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
    totals.percent > 0
      ? `Discount (${totals.percent}%): -${inr(totals.discount)}${o.code ? ` (code ${o.code})` : ""}`
      : `Discount: ₹0${o.code ? ` (code ${o.code})` : ""}`,
    `Shipping: ${totals.shipping === 0 && o.subtotal > 0 ? "FREE" : inr(totals.shipping)}`,
    `Final paid: ${inr(totals.payable)}${o.hasUnpriced ? " + TBC" : ""}`,
    c.giftMessage ? `\nGift message: ${c.giftMessage}` : "",
    c.notes ? `Order notes: ${c.notes}` : "",
    ``,
    `Payment: Paid via UPI (please verify & confirm order)`,
    `Payment screenshot attached below:`,
  ];
  return lines.filter((l, i, a) => !(l === "" && a[i - 1] === "")).filter((l) => l !== undefined).join("\n").replace(/\n{3,}/g, "\n\n");
}

export const upiUri = (upi: string, payee: string, amount: string, orderId: string) =>
  `upi://pay?pa=${encodeURIComponent(upi)}&pn=${encodeURIComponent(payee)}${amount ? `&am=${encodeURIComponent(amount)}` : ""}${orderId ? `&tn=${encodeURIComponent(orderId)}` : ""}&cu=INR`;

export const SHIPPING_FEE = 100;
export const FREE_SHIPPING_OVER = 2000;
export const DISCOUNT_TIERS = [
  { over: 500, percent: 5 },
  { over: 1000, percent: 10 },
  { over: 2000, percent: 15 },
  { over: 3000, percent: 20 },
] as const;

export function discountPercent(subtotal: number) {
  if (subtotal > 3000) return 20;
  if (subtotal > 2000) return 15;
  if (subtotal > 1000) return 10;
  if (subtotal > 500) return 5;
  return 0;
}

export function orderTotals(subtotal: number) {
  const percent = discountPercent(subtotal);
  const discount = Math.round((subtotal * percent) / 100);
  const shipping = subtotal > 0 && subtotal <= FREE_SHIPPING_OVER ? SHIPPING_FEE : 0;
  return { subtotal, percent, discount, shipping, payable: subtotal - discount + shipping };
}

export function cartRewardProgress(subtotal: number) {
  const currentPercent = discountPercent(subtotal);
  const freeShipping = subtotal > FREE_SHIPPING_OVER;
  const nextTier = DISCOUNT_TIERS.find((t) => subtotal <= t.over) ?? null;
  const needed = nextTier ? Math.ceil(nextTier.over + 1 - subtotal) : 0;
  const unlocksFreeShipping = nextTier ? nextTier.over === FREE_SHIPPING_OVER : false;

  let progressPercent = 0;
  if (subtotal > 3000) progressPercent = 100;
  else if (subtotal > 2000) progressPercent = 75 + ((subtotal - 2000) / 1000) * 25;
  else if (subtotal > 1000) progressPercent = 50 + ((subtotal - 1000) / 1000) * 25;
  else if (subtotal > 500) progressPercent = 25 + ((subtotal - 500) / 500) * 25;
  else if (subtotal > 0) progressPercent = (subtotal / 501) * 25;

  const rounded = Math.min(100, Math.max(0, Math.round(progressPercent)));
  return {
    currentPercent,
    freeShipping,
    nextTier: nextTier ? { ...nextTier, needed, unlocksFreeShipping } : null,
    progressPercent: nextTier ? Math.min(96, rounded) : 100,
  };
}
