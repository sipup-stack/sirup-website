import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = {
  title: "How it works",
  description: "Follow a SipUp order from pincode to delivery code.",
  alternates: { canonical: "/how-it-works" },
};

const stages = [
  ["Order placed", "You choose a shop, brand and size, and pay online."],
  ["Order confirmed", "SipUp checks the order and passes it to the shop."],
  ["Ready for pickup", "The shop packs your water."],
  ["Delivery partner assigned", "A rider from your area accepts the request."],
  ["Picked up", "The rider collects the order from the shop."],
  ["Out for delivery", "Your water is on its way to your address."],
  ["Delivered", "You give the rider your 4-digit code. That closes the order."],
];

export default function Page() {
  return (
    <>
      <PageHead title="From your pincode to your door"><p>Every order moves through the same seven stages, and you can see each one in the app.</p></PageHead>
      <div className="wrap band narrow">
        <ol className="track">{stages.map(([t, d]) => <li key={t}><h2>{t}</h2><p>{d}</p></li>)}</ol>
        <p>The rider may be assigned before or after the shop finishes packing.</p>
        <h2>If something goes wrong</h2>
        <p>If we cannot deliver a paid order, you get your money back. For a wrong item, a broken seal or a damaged pack, contact us the same day. Read the <Link href="/refunds">refund policy</Link>.</p>
      </div>
    </>
  );
}
