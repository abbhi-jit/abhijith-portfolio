import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '@/data/portfolio';

export function Hero() {
  return (
    <section id="top" className="flex min-h-screen items-center pt-16">
      <div className="container-site">
        <div className="grid items-center gap-12 py-16 sm:py-20 md:grid-cols-[1fr_auto] md:gap-16">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              {profile.role}
            </p>

            <h1 className="mt-5 font-serif text-5xl leading-[1.1] text-stone-900 sm:text-6xl">
              Hi, I'm Abhijith.
              <span className="mt-3 block text-2xl font-normal italic leading-snug text-stone-600 sm:text-3xl">
                I build software that is useful, considered, and quietly well-designed.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
              I'm a Computer Science Engineering student who enjoys building things for the
              web and for mobile — from task-management apps to command-line tools — and I
              care about the small details that make software feel right.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-solid">
                View projects
                <ArrowRight size={16} strokeWidth={2} />
              </a>
              <a href={`mailto:${profile.email}`} className="btn-outline">
                Get in touch
              </a>
            </div>

            <div className="mt-10 flex items-center gap-5 text-stone-500">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="transition-colors hover:text-stone-900"
              >
                <Github size={19} strokeWidth={1.75} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="transition-colors hover:text-stone-900"
              >
                <Linkedin size={19} strokeWidth={1.75} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="transition-colors hover:text-stone-900"
              >
                <Mail size={19} strokeWidth={1.75} />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group ml-1 inline-flex items-center gap-1 font-mono text-xs text-stone-500 transition-colors hover:text-stone-900"
              >
                github.com/abbhi-jit
                <ArrowUpRight
                  size={13}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>

          <figure className="reveal mx-auto w-48 sm:w-56 md:mx-0 md:w-64">
            <div className="overflow-hidden rounded-md border border-stone-200 bg-stone-100">
              <img
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                width={320}
                height={400}
                loading="eager"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between font-mono text-[11px] text-stone-500">
              <span>{profile.name}</span>
              <span>{profile.location}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
