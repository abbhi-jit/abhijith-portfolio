import { Section } from '@/components/Section';
import { about } from '@/data/portfolio';

export function About() {
  return (
    <Section id="about" kicker="About" title="A short introduction." className="border-t border-stone-200">
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <p className="reveal font-serif text-xl italic leading-relaxed text-stone-600 sm:text-2xl">
          {about.paragraphs[0]}
        </p>
        <div className="space-y-5">
          {about.paragraphs.slice(1).map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="reveal leading-relaxed text-stone-600">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </Section>
  );
}
