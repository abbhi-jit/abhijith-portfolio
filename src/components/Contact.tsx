import { ArrowUpRight, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { Section } from '@/components/Section';
import { profile } from '@/data/portfolio';

export function Contact() {
  return (
    <Section
      id="contact"
      kicker="Contact"
      title="Say hello."
      lede="I'm open to internships, freelance work, and interesting collaborations. The fastest way to reach me is email — I read everything."
      className="border-t border-stone-200"
    >
      <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:gap-16">
        <div className="reveal">
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-baseline gap-3 font-serif text-2xl text-stone-900 sm:text-3xl"
          >
            <span className="underline decoration-stone-300 underline-offset-8 transition-colors group-hover:decoration-accent">
              {profile.email}
            </span>
            <ArrowUpRight
              size={22}
              className="shrink-0 text-stone-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
            />
          </a>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-stone-500">
            Based in {profile.location}. Usually reply within a day or two.
          </p>
        </div>

        <ul className="reveal divide-y divide-stone-200 border-y border-stone-200">
          {[
            { label: 'GitHub', value: 'github.com/abbhi-jit', href: profile.github, icon: Github },
            {
              label: 'LinkedIn',
              value: 'linkedin.com/in/im-abhijiths',
              href: profile.linkedin,
              icon: Linkedin,
            },
            {
              label: 'Instagram',
              value: '@abb.hi_',
              href: profile.instagram,
              icon: Instagram,
            },
          ].map(({ label, value, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-4 transition-colors"
              >
                <span className="flex items-center gap-3">
                  <Icon size={17} strokeWidth={1.75} className="text-stone-400" />
                  <span>
                    <span className="block text-sm font-medium text-stone-900">{label}</span>
                    <span className="block font-mono text-xs text-stone-500">{value}</span>
                  </span>
                </span>
                <ArrowUpRight
                  size={16}
                  className="text-stone-300 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-stone-900"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
