import { Section } from '@/components/Section';
import { journey } from '@/data/portfolio';

export function Experience() {
  return (
    <Section
      id="experience"
      kicker="Experience & Education"
      title="The path so far."
      className="border-t border-stone-200"
    >
      <ol className="relative border-l border-stone-200 pl-6 sm:pl-10">
        {journey.map((item) => (
          <li key={item.title} className="reveal relative pb-12 last:pb-2">
            {/* Timeline dot */}
            <span
              aria-hidden="true"
              className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full border-2 border-stone-200 bg-stone-50"
            />
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-accent">
              {item.period}
            </p>
            <h3 className="mt-2 font-serif text-xl text-stone-900 sm:text-2xl">{item.title}</h3>
            <p className="mt-0.5 text-sm text-stone-500">{item.subtitle}</p>
            <p className="mt-3 max-w-2xl leading-relaxed text-stone-600">{item.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
