import { Section } from '@/components/Section';
import { skillGroups } from '@/data/portfolio';

export function Skills() {
  return (
    <Section
      id="skills"
      kicker="Skills"
      title="What I work with."
      lede="The tools I reach for, grouped by what they do. It changes as I learn — this is the current honest snapshot."
      className="border-t border-stone-200"
    >
      <div className="grid gap-px overflow-hidden rounded-lg border border-stone-200 bg-stone-200 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.title} className="reveal bg-stone-50 p-6 sm:p-8">
            <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-stone-500">
              {group.title}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-stone-200 bg-white px-2.5 py-1 text-sm text-stone-700"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
