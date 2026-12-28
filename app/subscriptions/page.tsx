import type { Metadata } from "next";
import Faqs from "@/components/Faqs";
import PageHead from "@/components/PageHead";
import Vessel from "@/components/Vessel";
import { canFaqs } from "@/lib/faqs";
import { whatsapp } from "@/lib/site";

export const metadata: Metadata = {
  title: "20 litre can subscriptions",
  description: "Regular 20 litre drinking water cans for homes and offices, delivered by a shop near you.",
  alternates: { canonical: "/subscriptions" },
};

export default function Page() {
  return (
    <>
      <PageHead title="20 litre cans, on a plan"><p>For homes and offices that drink water from a can every day.</p></PageHead>
      <div className="wrap band can-grid">
        <div className="can-art"><Vessel id="can" label="20 L" w={134} h={262} can fill={0.9} /></div>
        <div>
          <h2>How a plan works</h2>
          <dl className="facts">
            <div><dt>Shortest plan</dt><dd>3 months</dd></div>
            <div><dt>Can deposit</dt><dd>Paid online when you start</dd></div>
            <div><dt>Delivery</dt><dd>By the shop&apos;s own staff</dd></div>
            <div><dt>Payment</dt><dd>Online, in the app</dd></div>
          </dl>
          <p>Prices depend on the shop and your area. You see the full amount before you pay.</p>
          <a className="btn btn-blue" href={whatsapp("Hello SipUp, I want a 20 litre can subscription. My pincode is ")}>Ask for a plan in your area</a>
        </div>
      </div>
      <div className="wrap band narrow"><h2>Questions about cans</h2><Faqs items={canFaqs} /></div>
    </>
  );
}
