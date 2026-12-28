import Image from "next/image";
import Link from "next/link";
import { legalNav, nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <span className="footer-logo"><Image src="/logo.png" alt="SipUp" width={92} height={92} /></span>
          <p>{site.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <Link href="/about">About</Link>
          {nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
        </nav>
        <nav aria-label="Policies">
          {legalNav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
          <Link href="/contact">Contact</Link>
        </nav>
        <address>
          <a href={`tel:${site.phone}`}>{site.phoneText}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <span>{site.address}</span>
        </address>
      </div>
      <div className="wrap footer-end">
        <p>SipUp is operated by {site.legalName}, Korba, Chhattisgarh. Water brand names belong to their owners.</p>
      </div>
    </footer>
  );
}
