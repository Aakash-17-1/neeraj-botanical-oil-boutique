import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Copy, MessageCircle, Pencil, QrCode } from "lucide-react";
import { BUSINESS, DISCOUNT_RULES, inr, waLink } from "@/data/catalog";
import { useCart } from "@/lib/cart";
import { buildOrderMessage, orderTotals, isValidMobile, isValidPin, makeOrderId, type Customer } from "@/lib/order";
import { PageHeader } from "@/components/Layout";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — Neeraj Essential Oil" }, { name: "description", content: "Enter your delivery address and send your order on WhatsApp." }, { property: "og:title", content: "Checkout — Neeraj Essential Oil" }, { property: "og:description", content: "Complete your order." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }, { name: "robots", content: "noindex" }] }),
  component: Checkout,
});

const SAVE_KEY = "ne-customer-v1";
const STATES = ["Andaman and Nicobar Islands","Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chandigarh","Chhattisgarh","Dadra and Nagar Haveli and Daman and Diu","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jammu and Kashmir","Jharkhand","Karnataka","Kerala","Ladakh","Lakshadweep","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Puducherry","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal"];
const empty: Customer = { name: "", mobile: "", house: "", street: "", area: "", city: "", state: "Tamil Nadu", pin: "", landmark: "", email: "", notes: "", giftMessage: "" };
const REQ: [keyof Customer, string][] = [["name", "Full name"], ["mobile", "Mobile number"], ["house", "House / flat number"], ["street", "Street name"], ["area", "Area / locality"], ["city", "City"], ["state", "State"], ["pin", "PIN code"]];

function Checkout() {
  const { items, subtotal, hasUnpriced, gift, code } = useCart();
  const [c, setC] = useState<Customer>(empty);
  const [errs, setErrs] = useState<Partial<Record<keyof Customer, string>>>({});
  const [remember, setRemember] = useState(true);
  const [step, setStep] = useState<"form" | "review">("form");
  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    try { const s = localStorage.getItem(SAVE_KEY); if (s) setC((p) => ({ ...p, ...JSON.parse(s) })); } catch {}
  }, []);
  useEffect(() => { if (gift.on && gift.message) setC((p) => ({ ...p, giftMessage: p.giftMessage || gift.message })); }, [gift]);

  const set = (k: keyof Customer) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setC({ ...c, [k]: e.target.value.slice(0, k === "notes" || k === "giftMessage" ? 500 : 120) });

  const validate = () => {
    const e: typeof errs = {};
    for (const [k, l] of REQ) if (!String(c[k] ?? "").trim()) e[k] = `${l} is required`;
    if (c.mobile && !isValidMobile(c.mobile)) e.mobile = "Enter a valid 10-digit Indian mobile number";
    if (c.pin && !isValidPin(c.pin)) e.pin = "Enter a valid 6-digit PIN code";
    if (c.email && !/^\S+@\S+\.\S+$/.test(c.email)) e.email = "Enter a valid email";
    setErrs(e);
    return Object.keys(e).length === 0;
  };

  if (!items.length) return (<><PageHeader title="Checkout" /><div className="container-x py-16 text-center"><p className="text-muted-foreground">Your cart is empty.</p><Link to="/shop" className="btn btn-primary mt-4">Shop now</Link></div></>);

  const rule = DISCOUNT_RULES[code.trim().toUpperCase()];
  const discountNote = code ? (rule ? `${rule.label} — to be confirmed` : "To be confirmed") : "None";
  const message = orderId ? buildOrderMessage({ id: orderId, c, items, subtotal, discountNote, code: code || undefined, hasUnpriced }) : "";

  const F = ({ k, label, type = "text", req = true, mode }: { k: keyof Customer; label: string; type?: string; req?: boolean; mode?: any }) => (
    <label className="block min-w-0 text-sm">
      <span className="font-medium text-forest">{label}{req && <span className="text-destructive"> *</span>}</span>
      <input type={type} inputMode={mode} value={String(c[k] ?? "")} onChange={set(k)} className="field mt-1" aria-invalid={!!errs[k]} />
      {errs[k] && <span className="mt-1 block text-xs text-destructive">{errs[k]}</span>}
    </label>
  );

  if (step === "review") {
    return (
      <>
        <PageHeader title="Review Your Order" sub={`Order ID: ${orderId}`} />
        <div className="container-x grid gap-6 py-6 lg:grid-cols-2 lg:py-10">
          <div className="space-y-4">
            <div className="rounded-2xl border bg-card p-5">
              <div className="flex items-center justify-between"><h2 className="text-lg">Delivery details</h2><button onClick={() => setStep("form")} className="flex items-center gap-1 text-sm text-forest underline"><Pencil className="h-3.5 w-3.5" />Edit</button></div>
              <p className="mt-2 text-sm leading-relaxed">{c.name} · {c.mobile}{c.email && ` · ${c.email}`}<br />{c.house}, {c.street}, {c.area}{c.landmark && `, near ${c.landmark}`}<br />{c.city}, {c.state} – {c.pin}</p>
              {c.giftMessage && <p className="mt-2 text-sm"><b>Gift message:</b> {c.giftMessage}</p>}
              {c.notes && <p className="mt-1 text-sm"><b>Notes:</b> {c.notes}</p>}
            </div>
            <div className="rounded-2xl border bg-card p-5">
              <div className="flex items-center justify-between"><h2 className="text-lg">Items</h2><Link to="/cart" className="flex items-center gap-1 text-sm text-forest underline"><Pencil className="h-3.5 w-3.5" />Edit cart</Link></div>
              <ul className="mt-2 divide-y text-sm">{items.map((i) => <li key={i.key} className="flex justify-between gap-3 py-2"><span className="min-w-0">{i.name} ({i.variant}) × {i.qty}</span><span className="shrink-0">{i.unitPrice != null ? inr(i.unitPrice * i.qty) : "TBC"}</span></li>)}</ul>
              <div className="mt-2 space-y-1 border-t pt-2 text-sm">
                <div className="flex justify-between"><span>Product subtotal</span><span>{inr(subtotal)}</span></div>
                <div className="flex justify-between"><span>Discount (10%)</span><span>-{inr(orderTotals(subtotal).discount)}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span>{inr(orderTotals(subtotal).shipping)}</span></div>
                <div className="flex justify-between text-base font-semibold text-forest"><span>Final payable</span><span>{inr(orderTotals(subtotal).payable)}{hasUnpriced && " + TBC"}</span></div>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="rounded-2xl border bg-card p-5">
              <h2 className="text-lg">Send your order</h2>
              <p className="mt-1 text-sm text-muted-foreground">Your full order and address are already filled in. Sending on WhatsApp does not confirm the order — we will reply to confirm the final amount, discount and dispatch.</p>
              <pre className="mt-3 max-h-64 overflow-auto whitespace-pre-wrap rounded-lg bg-secondary p-3 text-xs">{message}</pre>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <button className="btn btn-outline" onClick={async () => { try { await navigator.clipboard.writeText(message); toast.success("Order copied! Paste it into WhatsApp."); } catch { toast.error("Could not copy — please select the text and copy it."); } }}><Copy className="h-4 w-4" />COPY ORDER DETAILS</button>
                <a className="btn btn-wa" href={waLink(message)} target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4" />SEND ORDER ON WHATSAPP</a>
              </div>
            </div>
            <div className="rounded-2xl border bg-secondary/60 p-5 text-sm">
              <h3 className="text-base">Payment</h3>
              <p className="mt-1"><b>Pay after delivery:</b> orders are sent on trust — pay once you receive your parcel. Or pay by UPI after we confirm your amount.</p>
              <Link to="/pay" search={{ order: orderId }} className="btn btn-primary mt-3"><QrCode className="h-4 w-4" />Pay by UPI</Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader title="Checkout" sub="Delivery across India by India Post." />
      <form className="container-x grid gap-6 py-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:py-10" onSubmit={(e) => {
        e.preventDefault();
        if (!validate()) { toast.error("Please fix the highlighted fields."); return; }
        if (remember) { const { notes, giftMessage, ...rest } = c; localStorage.setItem(SAVE_KEY, JSON.stringify(rest)); } else localStorage.removeItem(SAVE_KEY);
        setOrderId((id) => id || makeOrderId());
        setStep("review");
        window.scrollTo({ top: 0 });
      }} noValidate>
        <div className="space-y-4 rounded-2xl border bg-card p-4 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {F({ k: "name", label: "Full name" })}
            {F({ k: "mobile", label: "Mobile number", type: "tel", mode: "numeric" })}
            {F({ k: "house", label: "House / flat number" })}
            {F({ k: "street", label: "Street name" })}
            {F({ k: "area", label: "Area / locality" })}
            {F({ k: "landmark", label: "Landmark", req: false })}
            {F({ k: "city", label: "City" })}
            <label className="block min-w-0 text-sm"><span className="font-medium text-forest">State<span className="text-destructive"> *</span></span>
              <select value={c.state} onChange={set("state")} className="field mt-1">{STATES.map((s) => <option key={s}>{s}</option>)}</select></label>
            {F({ k: "pin", label: "PIN code", mode: "numeric" })}
            {F({ k: "email", label: "Email", type: "email", req: false })}
          </div>
          <label className="block text-sm"><span className="font-medium text-forest">Order notes</span><textarea value={c.notes} onChange={set("notes")} className="field mt-1 min-h-20" /></label>
          <label className="block text-sm"><span className="font-medium text-forest">Gift message</span><textarea value={c.giftMessage} onChange={set("giftMessage")} className="field mt-1 min-h-16" /></label>
          <label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--forest)]" />Save my details on this device for faster repeat orders</label>
        </div>
        <aside className="h-fit space-y-3 rounded-2xl border bg-card p-5 lg:sticky lg:top-24">
          <h2 className="text-lg">Summary</h2>
          <ul className="divide-y text-sm">{items.map((i) => <li key={i.key} className="flex justify-between gap-2 py-1.5"><span className="min-w-0 truncate">{i.name} {i.variant} × {i.qty}</span><span className="shrink-0">{i.unitPrice != null ? inr(i.unitPrice * i.qty) : "TBC"}</span></li>)}</ul>
          <div className="space-y-1 border-t pt-2 text-sm"><div className="flex justify-between"><span>Product subtotal</span><span>{inr(subtotal)}</span></div>
                <div className="flex justify-between"><span>Discount (10%)</span><span>-{inr(orderTotals(subtotal).discount)}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span>{inr(orderTotals(subtotal).shipping)}</span></div>
                <div className="flex justify-between text-base font-semibold text-forest"><span>Final payable</span><span>{inr(orderTotals(subtotal).payable)}{hasUnpriced && " + TBC"}</span></div></div>
          <p className="text-xs text-muted-foreground">No returns or exchanges on essential and aromatherapy oils. Dispatched in 2–3 days via India Post or professional courier.</p>
          <button className="btn btn-primary w-full">Review Order</button>
          <p className="text-center text-xs text-muted-foreground">Questions? WhatsApp {BUSINESS.whatsappDisplay}</p>
        </aside>
      </form>
    </>
  );
}
