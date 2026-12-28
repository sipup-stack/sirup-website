import type { Metadata } from "next";
import Link from "next/link";
import Faqs from "@/components/Faqs";
import Shelf from "@/components/Shelf";
import { customerFaqs } from "@/lib/faqs";
import { firstCities, nextCities, whatsapp } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <h1>Need water?<br />Place an order.</h1>
          <div className="hero-side">
            <p>SipUp brings drinking water to your door from a shop near you. Order one bottle or a month of cans.</p>
            <div className="actions">
              <a className="btn btn-sun" href={whatsapp("Hello SipUp, please tell me when the app opens in my city. My city is ")}>Tell me when it opens</a>
              <span>The app is coming soon.</span>
            </div>
          </div>
        </div>
        <Shelf />
      </section>

      <section className="wrap band">
        <h2>Four steps to a full glass</h2>
        <ol className="steps">
          <li><h3>Enter your pincode</h3><p>See the shops that deliver to your address.</p></li>
          <li><h3>Choose and pay</h3><p>Pick a brand and size, then pay online.</p></li>
          <li><h3>We send a rider</h3><p>The shop packs your order. A delivery partner collects it.</p></li>
          <li><h3>Share your code</h3><p>Give the 4-digit code when the water is in your hands.</p></li>
        </ol>
        <p><Link href="/how-it-works">Follow an order from start to finish</Link></p>
      </section>

      <section className="cities">
        <div className="wrap">
          <h2>We start in Chhattisgarh</h2>
          <ul className="city-big">{firstCities.map((c) => <li key={c}>{c}</li>)}</ul>
          <p>Planned after that: {nextCities.slice(0, -1).join(", ")} and {nextCities.at(-1)}.</p>
          <p>Our goal is delivery in 10 to 15 minutes, from a shop within 1 to 2 km of you.</p>
        </div>
      </section>

      <section className="wrap band split">
        <div>
          <h2>Water every day, without the phone calls</h2>
          <p>Take a 20 litre can subscription for your home or office. A shop near you brings the cans, and your plan stays in one place in the app.</p>
          <Link className="btn btn-blue" href="/subscriptions">See 20 litre plans</Link>
        </div>
        <div>
          <h2>Water for a meeting, a seminar or a full office</h2>
          <p>Order packs of bottles in one go. You choose the brand and size, and pay once.</p>
          <a className="btn btn-line" href={whatsapp("Hello SipUp, I need water bottles for an event. Details: ")}>Ask about a large order</a>
        </div>
      </section>

      <section className="work">
        <div className="wrap split">
          <div>
            <h2>Own a water shop?</h2>
            <p>List your stock at your wholesale price and get orders from homes around you. The first month is free, then ₹99 a month.</p>
            <Link className="btn btn-sun" href="/suppliers">Sell on SipUp</Link>
          </div>
          <div>
            <h2>Have a bike?</h2>
            <p>Take delivery requests in your own area. You see the earning before you accept.</p>
            <Link className="btn btn-ghost" href="/delivery-partners">Deliver with SipUp</Link>
          </div>
        </div>
      </section>

      <section className="wrap band faq-band">
        <div>
          <h2>Good to know</h2>
          <p><Link href="/faq">Read all questions</Link></p>
        </div>
        <Faqs items={customerFaqs.slice(0, 5)} />
      </section>
    </>
  );
}
