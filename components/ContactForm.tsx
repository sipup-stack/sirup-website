"use client";
import { whatsapp } from "@/lib/site";

const topics = ["I want to order water", "I want to sell on SipUp", "I want to deliver with SipUp", "Something else"];

/** Nothing is stored: the form only writes a WhatsApp message for the visitor to send. */
export default function ContactForm() {
  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const text = [`Hello SipUp, ${d.get("topic")}.`, `Name: ${d.get("name")}`, `City or pincode: ${d.get("city")}`, String(d.get("message") || "")]
      .filter(Boolean)
      .join("\n");
    window.open(whatsapp(text), "_blank", "noopener");
  }
  return (
    <form className="form" onSubmit={send}>
      <label>What is it about?
        <select name="topic">{topics.map((t) => <option key={t}>{t}</option>)}</select>
      </label>
      <label>Your name<input name="name" required maxLength={60} autoComplete="name" /></label>
      <label>City or pincode<input name="city" required maxLength={60} /></label>
      <label>Message (optional)<textarea name="message" rows={4} maxLength={600} /></label>
      <button className="btn btn-blue">Write it in WhatsApp</button>
      <p className="hint">This opens WhatsApp with your message ready. You can read it before you send it.</p>
    </form>
  );
}
