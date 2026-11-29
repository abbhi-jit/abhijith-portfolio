import { ArrowUp } from 'lucide-react';
import { profile } from '@/data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-stone-200">
      <div className="container-site flex flex-col items-start justify-between gap-4 py-8 sm:flex-row sm:items-center">
        <p className="text-sm text-stone-500">
          &copy; {new Date().getFullYear()} {profile.name}. Designed and built by me.
        </p>
        <a
          href="#top"
          className="group inline-flex items-center gap-1.5 text-sm text-stone-500 transition-colors hover:text-stone-900"
          aria-label="Back to top"
        >
          Back to top
          <ArrowUp
            size={14}
            className="transition-transform group-hover:-translate-y-0.5"
          />
        </a>
      </div>
    </footer>
  );
}
