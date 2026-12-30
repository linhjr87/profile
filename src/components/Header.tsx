import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const LINKS = [
  { name: 'Home', id: 'profile' },
  { name: 'Experience', id: 'experience' },
  { name: 'Projects', id: 'projects' },
  { name: 'Honors', id: 'honors' },
];

const Header = () => {
  const [active, setActive] = useState('profile');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // The current section is the last one whose top has passed the upper third of the screen.
    // Measured directly because observer margins are ignored inside an embedded frame.
    const update = () => {
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = LINKS.filter(({ id }) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= window.innerHeight * 0.35;
      });
      setActive(atEnd ? 'honors' : passed[passed.length - 1]?.id ?? 'profile');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/80 backdrop-blur-md dark:border-neutral-800/60 dark:bg-black/80">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-end px-6 md:gap-5">
        <nav
          id="site-nav"
          aria-label="Main"
          className={`${open ? 'grid' : 'hidden'} absolute inset-x-0 top-14 grid-cols-2 gap-1 border-b border-slate-200 bg-white p-4 shadow-xl dark:border-neutral-800 dark:bg-black md:static md:flex md:gap-8 md:border-0 md:bg-transparent md:p-0 md:shadow-none md:dark:bg-transparent`}
        >
          {LINKS.map(({ name, id }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'true' : undefined}
              onClick={() => setOpen(false)}
              className="rounded-lg p-3 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900 aria-[current]:font-semibold aria-[current]:text-blue-600 dark:text-neutral-400 dark:hover:text-white dark:aria-[current]:text-blue-400 md:p-0"
            >
              {name}
            </a>
          ))}
        </nav>
        <ThemeToggle />
        <button
          type="button"
          className="-mr-2 grid h-11 w-11 place-items-center md:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
};

export default Header;
