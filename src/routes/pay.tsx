import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { toast } from "sonner";
import { Copy, MessageCircle, Smartphone } from "lucide-react";
import { BUSINESS, waLink } from "@/data/catalog";
import { upiUri } from "@/lib/order";
import { PageHeader } from "@/components/Layout";

export const Route = createFileRoute("/pay")({
  validateSearch: (s: { order?: unknown; amount?: unknown }): { order?: string; amount?: string } => ({
    order: typeof s.order === "string" ? s.order : undefined,
    amount: typeof s.amount === "string" || typeof s.amount === "number" ? String(s.amount) : undefined,
  }),
  head: () => ({ meta: [{ title: "Pay by UPI — Neeraj Essential Oil" }, { name: "description", content: "Pay for your confirmed Neeraj Essential Oil order by UPI, or pay after delivery." }, { property: "og:title", content: "Pay by UPI — Neeraj Essential Oil" }, { property: "og:description", content: "UPI payment and pay-after-delivery information." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "/pay" }] }),
  component: Pay,
});

function Pay() {
  const s = Route.useSearch();
  const [order, setOrder] = useState(s.order ?? "");
  const [amount, setAmount] = useState(s.amount ?? "");
  const [qr, setQr] = useState("");
  const amt = /^\d+(\.\d{1,2})?$/.test(amount) && Number(amount) > 0 ? amount : "";
  const uri = upiUri(BUSINESS.upiId, BUSINESS.upiPayee, amt, order.trim());
  useEffect(() => { QRCode.toDataURL(uri, { width: 320, margin: 1, color: { dark: "#1F3D2B", light: "#FFFFFF" } }).then(setQr); }, [uri]);

  return (
    <>
      <PageHeader title="Pay by UPI" sub="Pay only after we confirm your final amount on WhatsApp — or simply pay after delivery." />
      <div className="container-x grid gap-6 py-6 md:grid-cols-2 lg:py-10">
        <div className="space-y-4 rounded-2xl border bg-card p-5">
          <label className="block text-sm"><span className="font-medium text-forest">Order ID</span><input value={order} onChange={(e) => setOrder(e.target.value.slice(0, 30))} placeholder="NE-20261112-4821" className="field mt-1" /></label>
          <label className="block text-sm"><span className="font-medium text-forest">Confirmed amount (₹)</span><input value={amount} onChange={(e) => setAmount(e.target.value.replace(/[^\d.]/g, ""))} inputMode="decimal" placeholder="Amount confirmed by us" className="field mt-1" /></label>
          <div className="mx-auto w-fit rounded-2xl border bg-card p-3">{qr && <img src={qr} alt="UPI payment QR code for Neeraj Essential Oil" width={240} height={240} className="h-60 w-60" />}</div>
          <p className="text-center text-sm">UPI ID: <b className="break-all">{BUSINESS.upiId}</b></p>
          <div className="grid gap-2 sm:grid-cols-2">
            <button className="btn btn-outline" onClick={async () => { await navigator.clipboard.writeText(BUSINESS.upiId).catch(() => {}); toast.success("UPI ID copied"); }}><Copy className="h-4 w-4" />Copy UPI ID</button>
            <a className="btn btn-primary" href={uri}><Smartphone className="h-4 w-4" />Pay with UPI App</a>
          </div>
          <a className="btn btn-wa w-full" target="_blank" rel="noreferrer" href={waLink(`Hello, I have made a UPI payment.\nOrder ID: ${order || "-"}\nAmount: ₹${amt || "-"}\nPlease find the payment screenshot attached.`)}><MessageCircle className="h-4 w-4" />Send Payment Confirmation</a>
        </div>
        <div className="space-y-4 text-sm leading-relaxed">
          <div className="rounded-2xl bg-secondary/70 p-5">
            <h2 className="text-lg">How to pay</h2>
            <ol className="mt-2 list-decimal space-y-1 pl-5">
              <li>Send your order on WhatsApp and wait for us to confirm the final amount.</li>
              <li>Enter your Order ID and the confirmed amount above.</li>
              <li>Scan the QR with any UPI app, or tap "Pay with UPI App" on your phone.</li>
              <li>Send us the payment screenshot on WhatsApp.</li>
            </ol>
            <p className="mt-3 text-muted-foreground">Payments are verified manually by Neeraj Essential Oil. This page does not confirm that a payment has been received.</p>
          </div>
          <div className="rounded-2xl border bg-card p-5">
            <h2 className="text-lg">Pay After Delivery</h2>
            <p className="mt-2">We send orders on trust. You may pay after you receive your parcel — by UPI or as advised by us on WhatsApp.</p>
          </div>
        </div>
      </div>
    </>
  );
}
