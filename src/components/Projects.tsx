import { ArrowUpRight, Github } from 'lucide-react';
import { Section } from '@/components/Section';
import { projects, type Project } from '@/data/portfolio';

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="reveal group grid gap-6 border-t border-stone-200 py-10 md:grid-cols-[2fr_3fr] md:gap-12">
      {/* Preview */}
      <div className="overflow-hidden rounded-md border border-stone-200 bg-stone-100">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.name} preview`}
            width={800}
            height={500}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex aspect-[16/10] w-full items-center justify-center bg-stone-100">
            <span className="font-serif text-4xl italic text-stone-300">{project.name[0]}</span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-2xl text-stone-900">{project.name}</h3>
          <p className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-stone-500">
            {project.subtitle}
          </p>
        </div>

        <p className="mt-3 leading-relaxed text-stone-600">{project.problem}</p>
        <p className="mt-3 text-sm leading-relaxed text-stone-500">
          <span className="font-medium text-stone-700">What I built — </span>
          {project.contribution}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-center gap-5 text-sm">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-stone-600 transition-colors hover:text-stone-900"
            >
              <Github size={15} />
              Source
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-1.5 text-accent transition-colors hover:text-accent-dark"
            >
              Live demo
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
              />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      kicker="Projects"
      title="Things I've built."
      lede="A small collection, but each one taught me something I couldn't have learned from a tutorial."
      className="border-t border-stone-200"
    >
      <div className="border-b border-stone-200">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </Section>
  );
}
