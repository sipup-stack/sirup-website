import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import { whatsapp } from "@/lib/site";

export const metadata: Metadata = {
  title: "Deliver with SipUp",
  description: "Deliver water in your own area with your bike. See the earning before you accept.",
  alternates: { canonical: "/delivery-partners" },
};

export default function Page() {
  return (
    <>
      <PageHead title="Deliver water in your own area">
        <p>Go online when you want to work. Requests come from the pincode you choose as home.</p>
        <a className="btn btn-sun" href={whatsapp("Hello SipUp, I want to deliver with SipUp. My name and pincode: ")}>Join as a delivery partner</a>
      </PageHead>
      <div className="wrap band">
        <h2>How a delivery goes</h2>
        <ol className="steps">
          <li><h3>Get a request</h3><p>See the shop, the drop area, the items and your earning.</p></li>
          <li><h3>Accept or reject</h3><p>You have two minutes. The first rider to accept gets it.</p></li>
          <li><h3>Collect the order</h3><p>Go to the shop when the order is marked ready.</p></li>
          <li><h3>Enter the code</h3><p>The customer gives you a 4-digit code at the door.</p></li>
        </ol>
      </div>
      <div className="tint"><div className="wrap band split">
        <div>
          <h2>Keep these ready</h2>
          <ul className="ticks">
            <li>Aadhaar</li>
            <li>A selfie with your bike number visible</li>
            <li>Driving licence</li>
            <li>Vehicle details and a photo of the vehicle</li>
            <li>Bank details and a cancelled cheque, for your payments</li>
          </ul>
        </div>
        <div>
          <h2>Before you start</h2>
          <p>SipUp checks your documents before your first delivery. You then see every delivery, your earnings and your payments in the app.</p>
          <p>Upload documents in the app only. Do not send Aadhaar or bank details on WhatsApp.</p>
        </div>
      </div></div>
    </>
  );
}
