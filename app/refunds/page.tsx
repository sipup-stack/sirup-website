import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
export const metadata: Metadata = { title: "Cancellation and refunds", alternates: { canonical: "/refunds" } };
export default function Page() {
  return (<><PageHead title="Cancellation and refunds" /><div className="wrap band narrow prose">
    <h2>Cancellation</h2><p>To cancel an order, <Link href="/contact">contact us</Link> before it is picked up for delivery.</p>
    <h2>Refunds</h2><p>If SipUp rejects or cannot deliver a paid order, the amount you paid is refunded to you.</p>
    <h2>Wrong or damaged items</h2><p>If you receive a wrong item, a broken seal or a damaged pack, contact us the same day with your order number and a photo. We will check it and arrange a replacement or refund.</p>
  </div></>);
}
