import { useEffect, useState } from 'react';
import { profile } from '@/data/portfolio';

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        scrolled || open
          ? 'border-stone-200 bg-stone-50/95 backdrop-blur-sm'
          : 'border-transparent bg-stone-50'
      }`}
    >
      <nav className="container-site flex h-16 items-center justify-between" aria-label="Main">
        <a href="#top" className="font-serif text-lg text-stone-900">
          Abhijith<span className="text-accent">.</span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-stone-600 transition-colors hover:text-stone-900"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-md border border-stone-300 px-3.5 py-1.5 text-sm text-stone-800 transition-colors hover:border-stone-900 hover:bg-stone-900 hover:text-stone-50"
          >
            Contact
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`h-px w-5 bg-stone-800 transition-transform duration-200 ${open ? 'translate-y-[3.5px] rotate-45' : ''}`}
          />
          <span
            className={`h-px w-5 bg-stone-800 transition-transform duration-200 ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-stone-200 bg-stone-50 md:hidden">
          <div className="container-site flex flex-col gap-1 py-4">
            {[...links, { href: '#contact', label: 'Contact' }].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2.5 text-base text-stone-700 transition-colors hover:bg-stone-100 hover:text-stone-900"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`mailto:${profile.email}`}
              className="mt-2 rounded-md bg-stone-900 px-2 py-2.5 text-center text-base text-stone-50"
            >
              Email me
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
