"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav } from "@/lib/site";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="header" onKeyDown={(e) => e.key === "Escape" && close()}>
      <div className="wrap header-row">
        <Link href="/" className="brand" onClick={close}>
          <Image src="/drop.png" alt="" width={34} height={34} priority />
          SipUp
        </Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="nav" className={open ? "nav open" : "nav"} aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={close} aria-current={path === n.href ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-blue btn-small" onClick={close}>Contact us</Link>
        </nav>
      </div>
    </header>
  );
}
