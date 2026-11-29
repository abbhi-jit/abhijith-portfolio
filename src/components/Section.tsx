import type { ReactNode } from 'react';

type SectionProps = {
  id: string;
  kicker: string;
  title: string;
  lede?: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, kicker, title, lede, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-20 py-16 sm:py-24 ${className}`}>
      <div className="container-site">
        <div className="reveal">
          <p className="section-kicker">{kicker}</p>
          <h2 className="section-heading">{title}</h2>
          {lede && <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-600">{lede}</p>}
        </div>
        <div className="mt-10 sm:mt-14">{children}</div>
      </div>
    </section>
  );
}
