import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHead from "@/components/PageHead";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: "Call, email or WhatsApp SipUp.", alternates: { canonical: "/contact" } };

export default function Page() {
  return (
    <>
      <PageHead title="Contact us" />
      <div className="wrap band split">
        <ContactForm />
        <dl className="facts contact">
          <div><dt>Business name</dt><dd>{site.legalName}</dd></div>
          <div><dt>Phone and WhatsApp</dt><dd><a href={`tel:${site.phone}`}>{site.phoneText}</a></dd></div>
          <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
          <div><dt>Address</dt><dd>{site.address}</dd></div>
        </dl>
      </div>
    </>
  );
}
