import { createFileRoute } from "@tanstack/react-router";
import { BUSINESS } from "@/data/catalog";
import { PageHeader } from "@/components/Layout";
import { metaFor } from "@/components/InfoPage";

export const Route = createFileRoute("/terms")({
  head: () => metaFor("/terms", "Terms & Conditions — Neeraj Essential Oils", "Terms for ordering from Neeraj Essential Oils, governed by the laws of India with jurisdiction in Tamil Nadu."),
  component: () => (
    <>
      <PageHeader title="Terms & Conditions" />
      <div className="container-x max-w-3xl space-y-4 py-8 text-sm leading-relaxed">
        {[
          ["Orders", "Orders may be placed through WhatsApp or this website. An order is confirmed only when Neeraj Essential Oils confirms it, along with the final amount and any discount."],
          ["Payment", "Orders are shipped on trust and customers may pay after receiving the parcel. Optional UPI payment is available."],
          ["Prices & descriptions", "Prices and product descriptions may change without notice."],
          ["Order acceptance", "We may refuse, limit or cancel any order, including orders placed by resellers."],
          ["Returns", "Essential and aromatherapy oils cannot be returned or exchanged."],
          ["Delivery", "Parcels are sent by India Post; estimated delivery is about 7–10 days. Delivery times are estimates and not guaranteed."],
          ["Product use", "Our products are not a substitute for medical advice. Follow the safety guidance: patch test, dilute, avoid eyes, keep away from children, and do not ingest unless a qualified professional specifically advises it."],
          ["Website use", "Scraping, copying or automated collection of content from this website is prohibited."],
          ["Limitation of liability", "To the extent permitted by law, Neeraj Essential Oils is not liable for indirect or consequential loss arising from use of the products or this website. Our total liability is limited to the amount paid for the product concerned."],
          ["Governing law", "These terms are governed by the laws of India, and courts in Tamil Nadu have jurisdiction."],
          ["Contact", `${BUSINESS.legalName}, ${BUSINESS.address}. Email: ${BUSINESS.email}`],
        ].map(([h, t]) => <section key={h}><h2 className="text-lg">{h}</h2><p className="mt-1">{t}</p></section>)}
      </div>
    </>
  ),
});
