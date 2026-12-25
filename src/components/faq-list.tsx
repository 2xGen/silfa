import type { ReactNode } from 'react';

export type FaqItem = {
  question: string;
  answer: ReactNode;
  plain: string;
};

export function FaqList({ items, id = 'faq', heading = 'Frequently asked questions' }: { items: FaqItem[]; id?: string; heading?: string }) {
  if (!items.length) return null;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.plain },
    })),
  };

  return (
    <section className="faq-section" id={id} aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`}>{heading}</h2>
      <div className="home-faq">
        {items.map((item) => (
          <details key={item.question}>
            <summary>{item.question}</summary>
            <div className="faq-answer">{item.answer}</div>
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    </section>
  );
}
