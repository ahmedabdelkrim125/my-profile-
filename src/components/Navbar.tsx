import { useEffect, useState } from 'react';
import { Menu, X, Moon, Sun, Languages } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { FlutterLogo } from '@/components/TechIcons';

const sections = ['home', 'about', 'skills', 'projects', 'contact'] as const;
type Section = (typeof sections)[number];

export default function Navbar() {
  const { t, lang, toggleLang, theme, toggleTheme, isRTL } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<Section>('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const mid = window.scrollY + window.innerHeight / 3;
      for (const s of sections) {
        const el = document.getElementById(s);
        if (el && el.offsetTop <= mid) setActive(s);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems: { key: Section; label: string }[] = [
    { key: 'home', label: t.nav.home },
    { key: 'about', label: t.nav.about },
    { key: 'skills', label: t.nav.skills },
    { key: 'projects', label: t.nav.projects },
    { key: 'contact', label: t.nav.contact },
  ];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-ink-200/60 bg-white/70 backdrop-blur-xl dark:border-ink-800/60 dark:bg-ink-950/70'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-6">
        <button
          onClick={() => scrollTo('home')}
          className="group flex items-center gap-2 text-base font-bold tracking-tight"
        >
          <span className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
            <FlutterLogo className="h-7 w-7" />
          </span>
          <span className="font-display text-ink-900 dark:text-white">
            {lang === 'ar' ? 'أحمد' : 'Ahmed'}
          </span>
        </button>

        <div className="hidden items-center gap-0.5 md:flex">
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => scrollTo(item.key)}
              className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-300 ${
                active === item.key
                  ? 'text-brand-600 dark:text-brand-400'
                  : 'text-ink-500 hover:text-ink-900 dark:text-ink-400 dark:hover:text-white'
              }`}
            >
              {item.label}
              {active === item.key && (
                <span className="absolute inset-x-2.5 -bottom-px h-0.5 rounded-full bg-gradient-to-r from-brand-400 to-brand-600" />
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={toggleLang}
            className="flex h-8 items-center gap-1.5 rounded-lg border border-ink-200 px-2.5 py-1 text-xs font-semibold text-ink-600 transition-all hover:border-brand-400 hover:text-brand-600 dark:border-ink-700 dark:text-ink-300 dark:hover:border-brand-500 dark:hover:text-brand-400"
            aria-label="Toggle language"
          >
            <Languages className="h-3.5 w-3.5" />
            {lang === 'ar' ? 'EN' : 'ع'}
          </button>
          <button
            onClick={toggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-ink-200 text-ink-600 transition-all hover:border-brand-400 hover:text-brand-600 dark:border-ink-700 dark:text-ink-300 dark:hover:border-brand-500 dark:hover:text-brand-400"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
          <button
            onClick={() => setOpen(!open)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-ink-200 text-ink-600 dark:border-ink-700 dark:text-ink-300 md:hidden"
            aria-label="Menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          open ? 'max-h-72' : 'max-h-0'
        }`}
      >
        <div className={`flex flex-col gap-0.5 px-4 pb-3 ${isRTL ? 'items-end' : 'items-start'}`}>
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => scrollTo(item.key)}
              className={`w-full rounded-lg px-4 py-2.5 text-end text-sm font-medium transition-colors ${
                active === item.key
                  ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400'
                  : 'text-ink-500 hover:bg-ink-100 dark:text-ink-400 dark:hover:bg-ink-800/50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
