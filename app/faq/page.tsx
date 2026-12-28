import type { Metadata } from "next";
import Link from "next/link";
import Faqs from "@/components/Faqs";
import PageHead from "@/components/PageHead";
import { canFaqs, customerFaqs, shopFaqs } from "@/lib/faqs";

export const metadata: Metadata = { title: "Questions and answers", description: "Answers about ordering, 20 litre cans and selling on SipUp.", alternates: { canonical: "/faq" } };

export default function Page() {
  return (
    <>
      <PageHead title="Questions and answers" />
      <div className="wrap band narrow">
        <h2>Ordering water</h2><Faqs items={customerFaqs} />
        <h2>20 litre cans</h2><Faqs items={canFaqs} />
        <h2>For shops</h2><Faqs items={shopFaqs} />
        <p>Something else? <Link href="/contact">Contact us</Link>.</p>
      </div>
    </>
  );
}
