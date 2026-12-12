import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

/** Server-only payment settings. Read at call time; the Key Secret and server token never leave the server. */
export function paymentEnv() {
  const keyId = process.env["RAZORPAY_KEY_ID"];
  const keySecret = process.env["RAZORPAY_KEY_SECRET"];
  const serverToken = process.env["ORDER_SERVER_TOKEN"];
  if (!keyId || !keySecret || !serverToken) return null;
  return { keyId, keySecret, serverToken };
}

export function orderDb() {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Order storage is not configured");
  return createClient<Database>(url, key, {
    auth: { persistSession: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

export type StoredOrder = {
  id: string;
  status: "pending" | "paid";
  amount_paise: number;
  currency: string;
  razorpay_order_id: string | null;
  razorpay_payment_id: string | null;
};

/** Calls the Razorpay REST API directly with the merchant's own keys (no SDK: it does not run on Workers). */
export async function razorpayRequest<T>(env: { keyId: string; keySecret: string }, path: string, init: { method?: string; body?: unknown } = {}): Promise<T> {
  const response = await fetch(`https://api.razorpay.com/v1/${path}`, {
    method: init.method ?? "GET",
    headers: { Authorization: `Basic ${btoa(`${env.keyId}:${env.keySecret}`)}`, "Content-Type": "application/json" },
    ...(init.body ? { body: JSON.stringify(init.body) } : {}),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) {
    console.error(`Razorpay ${path} failed [${response.status}]: ${await response.text()}`);
    throw new Error(`Razorpay request failed [${response.status}]`);
  }
  return (await response.json()) as T;
}
