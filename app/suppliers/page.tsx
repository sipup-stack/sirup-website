import type { Metadata } from "next";
import Faqs from "@/components/Faqs";
import PageHead from "@/components/PageHead";
import { shopFaqs } from "@/lib/faqs";
import { whatsapp } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sell water on SipUp",
  description: "Water shops and suppliers: list your stock, get local orders. First month free, then ₹99 a month.",
  alternates: { canonical: "/suppliers" },
};

export default function Page() {
  return (
    <>
      <PageHead title="More orders for your water shop">
        <p>Homes and offices near you order in the app. You pack, our rider collects.</p>
        <a className="btn btn-sun" href={whatsapp("Hello SipUp, I want to sell on SipUp. My shop name and city: ")}>Register your shop</a>
      </PageHead>
      <div className="wrap band split">
        <div>
          <h2>What you do in the app</h2>
          <ul className="ticks">
            <li>List products at your wholesale price</li>
            <li>Update stock and close the shop when you need to</li>
            <li>Choose the pincodes you deliver to</li>
            <li>See your orders, earnings and payments</li>
          </ul>
        </div>
        <div>
          <h2>What it costs</h2>
          <dl className="facts">
            <div><dt>First month</dt><dd>Free</dd></div>
            <div><dt>After that</dt><dd>₹99 a month</dd></div>
            <div><dt>Promote your shop (optional)</dt><dd>₹299</dd></div>
          </dl>
        </div>
      </div>
      <div className="tint"><div className="wrap band split">
        <div>
          <h2>Keep these ready</h2>
          <ul className="ticks">
            <li>Aadhaar of the owner</li>
            <li>A selfie</li>
            <li>A photo of your shop that shows the local area</li>
            <li>One shop document: Gumasta, Nagar Nigam, FSSAI or other</li>
            <li>Bank details and a cancelled cheque, for your payments</li>
          </ul>
          <p>Upload them in the app only. Do not send Aadhaar or bank details on WhatsApp.</p>
        </div>
        <div><h2>Shop owners ask</h2><Faqs items={shopFaqs} /></div>
      </div></div>
    </>
  );
}
