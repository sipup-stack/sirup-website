import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "SipUp connects people who need drinking water with the shops that already sell it nearby.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <>
      <PageHead title="Clean drinking water, for everyone"><p>{site.tagline}</p></PageHead>
      <div className="wrap band narrow prose">
        <p>Asking the shop next door for a bottle of water is easy. Ordering water should be just as easy.</p>
        <p>SipUp connects homes and offices with the water shops around them. You order in the app, a shop near you packs it, and a delivery partner brings it over.</p>
        <h2>Why local shops</h2>
        <p>Most areas already have someone selling water. We help those shops move from phone calls and notebooks to an app, so they reach more customers without changing how they work.</p>
        <h2>Where we are now</h2>
        <p>We are preparing to open in Raipur, Bhilai, Bilaspur, Korba and Pendra. Other cities in Chhattisgarh come next.</p>
        <h2>The business</h2>
        <p>SipUp is operated by {site.legalName}, {site.address}.</p>
      </div>
    </>
  );
}
