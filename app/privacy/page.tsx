import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
export const metadata: Metadata = { title: "Privacy policy", alternates: { canonical: "/privacy" } };
export default function Page() {
  return (<><PageHead title="Privacy policy" /><div className="wrap band narrow prose">
    <h2>This website</h2><p>The contact form does not store anything here. It only prepares a WhatsApp message, which you send yourself.</p>
    <h2>What the app collects</h2><p>From customers: name, mobile number, delivery address, pincode and order history. From suppliers and delivery partners: identity documents, photos, shop or vehicle details, licence and bank details.</p>
    <h2>Why we use it</h2><p>To sign you in, deliver orders, verify partners, make payments and give support. Login codes and order updates may be sent by WhatsApp or SMS.</p>
    <h2>Who we share it with</h2><p>Suppliers and delivery partners receive what they need to complete your order. Payment, messaging and hosting providers process data for us. We may share data when the law requires it. We do not sell your data.</p>
    <h2>Your choices</h2><p>You can ask us to show, correct or delete your data. <Link href="/contact">Contact us</Link> to make a request. Some records may be kept where the law requires.</p>
  </div></>);
}
