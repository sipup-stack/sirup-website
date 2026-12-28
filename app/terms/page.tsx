import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import { site } from "@/lib/site";
export const metadata: Metadata = { title: "Terms and conditions", alternates: { canonical: "/terms" } };
export default function Page() {
  return (<><PageHead title="Terms and conditions" /><div className="wrap band narrow prose">
    <p>SipUp is operated by {site.legalName}. By using SipUp you agree to these terms.</p>
    <h2>Your account</h2><p>You sign in with your mobile number and a one-time password. Keep your number and delivery address correct.</p>
    <h2>Orders and delivery</h2><p>Delivery is available in serviceable pincodes only. Delivery times are estimates. SipUp may reject an order it cannot fulfil.</p>
    <h2>Prices and payment</h2><p>The price, delivery charge and minimum order value are shown before you pay. Payment is online only. Cash on delivery is not offered.</p>
    <h2>20 litre can subscriptions</h2><p>The minimum subscription period is three months. A can deposit is payable when you start.</p>
    <h2>Suppliers and delivery partners</h2><p>You must give true documents and pass verification. Suppliers are responsible for the quality and sealing of the products they list. SipUp may suspend accounts that misuse the platform.</p>
    <h2>Changes</h2><p>We may update these terms. The latest version is on this page.</p>
  </div></>);
}
