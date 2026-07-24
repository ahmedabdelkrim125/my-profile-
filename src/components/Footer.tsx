import { Heart, Github, Linkedin, Facebook, Quote } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Reveal } from '@/components/Reveal';
import { FlutterLogo } from '@/components/TechIcons';

export default function Footer() {
  const { t, lang } = useApp();
  const year = new Date().getFullYear();

  const socials = [
    { icon: Github, href: 'https://github.com/ahmedabdelkrim125', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/ahmed-abdelkrim166/', label: 'LinkedIn' },
    { icon: Facebook, href: 'https://www.facebook.com/ahmed85814A', label: 'Facebook' },
  ];

  return (
    <footer className="relative border-t border-ink-200/60 dark:border-ink-800/60">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal>
          <div className="py-12 text-center sm:py-16">
            <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 text-white shadow-md shadow-brand-500/25">
              <Quote className="h-5 w-5" />
            </div>
            <p className="mx-auto max-w-lg font-display text-lg font-bold leading-relaxed text-ink-800 dark:text-ink-100 sm:text-xl">
              "{t.footer.quote}"
            </p>
            <p className="mt-3 text-sm font-medium text-ink-500 dark:text-ink-400">
              — {t.footer.quoteAuthor}
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col items-center justify-between gap-5 border-t border-ink-200/60 py-6 dark:border-ink-800/60 sm:flex-row">
          <div className="flex items-center gap-2">
            <FlutterLogo className="h-7 w-7" />
            <span className="font-display text-sm font-bold text-ink-900 dark:text-white">
              {lang === 'ar' ? 'أحمد عبدالكريم' : 'Ahmed Abdelkrim'}
            </span>
          </div>

          <div className="flex gap-2">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-ink-200 text-ink-500 transition-all hover:-translate-y-1 hover:border-brand-400 hover:text-brand-600 dark:border-ink-700 dark:text-ink-400 dark:hover:border-brand-500 dark:hover:text-brand-400"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-ink-200/60 py-5 dark:border-ink-800/60 sm:flex-row">
          <p className="text-xs text-ink-500 dark:text-ink-400">
            © {year} {lang === 'ar' ? 'أحمد عبدالكريم' : 'Ahmed Abdelkrim'}. {t.footer.rights}
          </p>
          <p className="flex items-center gap-1.5 text-xs text-ink-500 dark:text-ink-400">
            {t.footer.builtWith} <Heart className="h-3 w-3 fill-rose-500 text-rose-500" />
          </p>
        </div>
      </div>
    </footer>
  );
}
