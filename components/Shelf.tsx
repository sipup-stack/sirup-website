"use client";
import Link from "next/link";
import { useState } from "react";
import Vessel, { type VesselSize } from "./Vessel";

const sizes: (VesselSize & { title: string; use: string })[] = [
  { id: "300ml", label: "300 ml", w: 36, h: 86, title: "300 ml bottle", use: "One each for guests at a meeting or a seminar." },
  { id: "500ml", label: "500 ml", w: 43, h: 114, title: "500 ml bottle", use: "Fits a school bag or an office desk." },
  { id: "1l", label: "1 L", w: 54, h: 150, title: "1 litre bottle", use: "For a day out, or for the shop counter." },
  { id: "2l", label: "2 L", w: 66, h: 184, title: "2 litre bottle", use: "Keep a few at home for the family." },
  { id: "5l", label: "5 L", w: 92, h: 206, title: "5 litre jar", use: "For small kitchens and short stays." },
  { id: "20l", label: "20 L", w: 134, h: 262, can: true, title: "20 litre can", use: "For homes and offices that need water every day. Comes with a subscription." },
];

export default function Shelf() {
  const [picked, setPicked] = useState("20l");
  const now = sizes.find((s) => s.id === picked)!;
  return (
    <div className="shelf">
      <div className="shelf-row" role="group" aria-label="Choose a size">
        {sizes.map((s) => (
          <button key={s.id} type="button" className="vessel" style={{ flexGrow: s.w }} aria-pressed={s.id === picked} aria-label={s.title} onClick={() => setPicked(s.id)}>
            <Vessel {...s} fill={s.id === picked ? 0.93 : 0.12} />
          </button>
        ))}
      </div>
      <div className="shelf-board">
        <div className="shelf-labels" aria-hidden="true">
          {sizes.map((s) => <span key={s.id} style={{ flexGrow: s.w }} className={s.id === picked ? "on" : ""}>{s.label}</span>)}
        </div>
        <p className="shelf-note" aria-live="polite">
          <strong>{now.title}.</strong> {now.use}{" "}
          {now.id === "20l" && <Link href="/subscriptions">See how it works</Link>}
        </p>
      </div>
    </div>
  );
}
