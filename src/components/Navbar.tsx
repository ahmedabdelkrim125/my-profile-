import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Briefcase, Code2, Home, Languages, Mail, Moon, Sun, User } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { FlutterLogo } from '@/components/TechIcons';

const sections = ['home', 'about', 'skills', 'projects', 'contact'] as const;
type Section = (typeof sections)[number];

const icons = {
  home: Home,
  about: User,
  skills: Code2,
  projects: Briefcase,
  contact: Mail,
} as const;

export default function Navbar() {
  const { t, lang, toggleLang, theme, toggleTheme } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<Section>('home');

  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Partial<Record<Section, HTMLButtonElement | null>>>({});
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);

      const mid = y + window.innerHeight / 3;
      for (const s of sections) {
        const el = document.getElementById(s);
        if (el && el.offsetTop <= mid) setActive(s);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const measure = useCallback(() => {
    const el = itemRefs.current[active];
    if (!el) return;
    setPill({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
  }, [active]);

  useLayoutEffect(measure, [measure, lang]);

  useEffect(() => {
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  const navItems: { key: Section; label: string }[] = [
    { key: 'home', label: t.nav.home },
    { key: 'about', label: t.nav.about },
    { key: 'skills', label: t.nav.skills },
    { key: 'projects', label: t.nav.projects },
    { key: 'contact', label: t.nav.contact },
  ];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const glass =
    'border border-white/60 bg-white/65 shadow-[0_8px_32px_-8px_rgba(15,23,42,0.18)] backdrop-blur-lg dark:border-white/10 dark:bg-ink-900/60 dark:shadow-[0_8px_32px_-8px_rgba(0,0,0,0.6)]';

  const controlBtn =
    'flex h-9 items-center justify-center gap-1.5 rounded-full text-ink-600 transition-all duration-300 hover:bg-ink-900/5 hover:text-brand-600 active:scale-90 dark:text-ink-300 dark:hover:bg-white/10 dark:hover:text-brand-400';

  const logo = (
    <button
      onClick={() => scrollTo('home')}
      aria-label="Home"
      className="group flex items-center gap-2 rounded-full ps-1.5 pe-3 py-1"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-400/20 to-brand-600/20 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
        <FlutterLogo className="h-5 w-5" />
      </span>
      <span className="font-display text-sm font-bold tracking-tight text-ink-900 dark:text-white">
        {lang === 'ar' ? 'أحمد' : 'Ahmed'}
      </span>
    </button>
  );

  const controls = (
    <div className="flex items-center gap-0.5">
      <button onClick={toggleLang} aria-label="Toggle language" className={`${controlBtn} px-3 text-xs font-bold`}>
        <Languages className="h-3.5 w-3.5" />
        {lang === 'ar' ? 'EN' : 'ع'}
      </button>
      <button onClick={toggleTheme} aria-label="Toggle theme" className={`${controlBtn} w-9`}>
        {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>
    </div>
  );

  return (
    <>
      {/* ───────── Desktop: floating island ───────── */}
      <header
        className={`pointer-events-none fixed inset-x-0 top-0 z-50 hidden justify-center px-4 transition-all duration-500 ease-out md:flex ${
          scrolled ? 'translate-y-3' : 'translate-y-5'
        }`}
      >
        <nav
          className={`pointer-events-auto flex items-center gap-2 rounded-full p-1.5 transition-all duration-500 ${glass} ${
            scrolled ? 'scale-[0.98]' : ''
          }`}
        >
          {logo}

          <span className="h-5 w-px bg-ink-300/60 dark:bg-white/15" />

          <div ref={listRef} className="relative flex items-center">
            {/* sliding highlight */}
            <span
              aria-hidden
              className="absolute inset-y-0 rounded-full bg-gradient-to-b from-brand-500 to-brand-600 shadow-lg shadow-brand-500/30"
              style={{
                left: pill.left,
                width: pill.width,
                opacity: pill.ready ? 1 : 0,
                transition:
                  'left 0.5s cubic-bezier(0.34,1.4,0.64,1), width 0.5s cubic-bezier(0.34,1.4,0.64,1), opacity 0.3s',
              }}
            />
            {navItems.map((item) => (
              <button
                key={item.key}
                ref={(el) => (itemRefs.current[item.key] = el)}
                onClick={() => scrollTo(item.key)}
                className={`relative z-10 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                  active === item.key
                    ? 'text-white'
                    : 'text-ink-600 hover:text-ink-900 dark:text-ink-300 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <span className="h-5 w-px bg-ink-300/60 dark:bg-white/15" />

          {controls}
        </nav>
      </header>

      {/* ───────── Mobile: top mini pills ───────── */}
      <header
        className={`pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-3 pt-3 transition-all duration-500 md:hidden ${
          ''
        }`}
      >
        <div className={`pointer-events-auto rounded-full ${glass}`}>{logo}</div>
        <div className={`pointer-events-auto rounded-full p-0.5 ${glass}`}>{controls}</div>
      </header>

      {/* ───────── Mobile: bottom dock ───────── */}
      <nav
        className={`fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 md:hidden`}
        aria-label="Primary"
      >
        <div className={`flex items-center gap-1 rounded-full p-1.5 ${glass}`}>
          {navItems.map((item) => {
            const Icon = icons[item.key];
            const on = active === item.key;
            return (
              <button
                key={item.key}
                onClick={() => scrollTo(item.key)}
                aria-label={item.label}
                aria-current={on ? 'page' : undefined}
                className={`flex h-11 items-center justify-center gap-1.5 rounded-full transition-all duration-500 ease-out active:scale-90 ${
                  on
                    ? 'bg-gradient-to-b from-brand-500 to-brand-600 px-4 text-white shadow-lg shadow-brand-500/30'
                    : 'w-11 text-ink-500 dark:text-ink-400'
                }`}
              >
                <Icon className="h-[1.15rem] w-[1.15rem] shrink-0" />
                <span
                  className={`overflow-hidden whitespace-nowrap text-xs font-semibold transition-all duration-500 ${
                    on ? 'max-w-[5rem] opacity-100' : 'max-w-0 opacity-0'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
