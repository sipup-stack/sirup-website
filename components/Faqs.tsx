import type { Faq } from "@/lib/faqs";

export default function Faqs({ items }: { items: Faq[] }) {
  return (
    <div className="faqs">
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
