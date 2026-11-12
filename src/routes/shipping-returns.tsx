import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/Layout";
import { metaFor } from "@/components/InfoPage";

export const Route = createFileRoute("/shipping-returns")({
  head: () => metaFor("/shipping-returns", "Shipping & Returns — Neeraj Essential Oils", "India Post delivery in about 7–10 days, dispatch within 2–16 hours, and no returns on essential oils."),
  component: () => (
    <>
      <PageHeader title="Shipping & Returns" />
      <div className="container-x max-w-3xl space-y-6 py-8 leading-relaxed">
        <section><h2 className="text-xl">Shipping</h2><ul className="mt-2 list-disc space-y-1 pl-5"><li>Orders are dispatched within a day — usually within 2–16 hours of confirmation.</li><li>We ship through India Post because private couriers do not accept liquids.</li><li>Estimated delivery is about 7–10 days, depending on your destination.</li><li>We ship across India. There is no minimum order.</li></ul></section>
        <section><h2 className="text-xl">Returns & Exchanges</h2><p className="mt-2 rounded-xl bg-secondary p-4 font-medium">Essential and aromatherapy oils cannot be returned or exchanged.</p><p className="mt-2">If your parcel arrives damaged, please contact us on WhatsApp with photos as soon as you receive it.</p></section>
        <section><h2 className="text-xl">Payment</h2><p className="mt-2">Orders are sent on trust and you may pay after receiving your parcel, or pay by UPI once we confirm your amount.</p></section>
      </div>
    </>
  ),
});
