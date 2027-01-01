/** Questions and answers. Works without JavaScript. */
export function Faq({ items }: { items: readonly (readonly [question: string, answer: string])[] }) {
  return (
    <div className="faqs">
      {items.map(([q, a], i) => (
        <details key={q} name="faq" open={i === 0}>
          <summary><h3>{q}</h3></summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
