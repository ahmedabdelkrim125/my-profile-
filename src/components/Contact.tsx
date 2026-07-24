import { useState } from 'react';
import { Phone, Mail, MapPin, Github, Linkedin, Facebook, Send, MessageCircle } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Reveal } from '@/components/Reveal';

export default function Contact() {
  const { t } = useApp();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const contacts = [
    { icon: Phone, label: t.contact.phone, value: '+20 155 746 9916', href: 'tel:+201557469916' },
    { icon: MessageCircle, label: 'WhatsApp', value: '+20 155 746 9916', href: 'https://wa.me/201557469916' },
    { icon: Mail, label: t.contact.email, value: 'ahmedabdelkrim125@gmail.com', href: 'mailto:ahmedabdelkrim125@gmail.com' },
    { icon: MapPin, label: t.contact.location, value: t.contact.locationVal, href: null as string | null },
  ];

  const socials = [
    { icon: Github, href: 'https://github.com/ahmedabdelkrim125', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/ahmed-abdelkrim166/', label: 'LinkedIn' },
    { icon: Facebook, href: 'https://www.facebook.com/ahmed85814A', label: 'Facebook' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:ahmedabdelkrim125@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mx-auto max-w-xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 dark:border-brand-500/20 dark:bg-brand-500/10 dark:text-brand-400">
              {t.contact.subtitle}
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
              {t.contact.title}
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-3 text-sm text-ink-600 dark:text-ink-400">{t.contact.description}</p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="space-y-3">
              {contacts.map(({ icon: Icon, label, value, href }) => {
                const content = (
                  <div className="group flex items-center gap-3 rounded-xl glass card-hover p-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 text-white shadow-md shadow-brand-500/20 transition-transform group-hover:scale-110">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-[0.7rem] font-medium text-ink-500 dark:text-ink-400">{label}</p>
                      <p className="text-sm font-semibold text-ink-800 dark:text-ink-100" dir="ltr">{value}</p>
                    </div>
                  </div>
                );
                return href ? (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={label}>{content}</div>
                );
              })}

              <div className="flex gap-2 pt-1.5">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-ink-200 text-ink-500 transition-all hover:-translate-y-1 hover:border-brand-400 hover:text-brand-600 dark:border-ink-700 dark:text-ink-400 dark:hover:border-brand-500 dark:hover:text-brand-400"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl glass p-5 sm:p-6"
            >
              <h3 className="mb-4 font-display text-base font-bold text-ink-900 dark:text-white">{t.contact.sendMessage}</h3>
              <div className="space-y-3">
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder={t.contact.namePlaceholder}
                  className="w-full rounded-lg border border-ink-200 bg-white/70 px-3.5 py-2.5 text-sm text-ink-800 outline-none transition-all placeholder:text-ink-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-400/20 dark:border-ink-700 dark:bg-ink-800/50 dark:text-white"
                />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder={t.contact.emailPlaceholder}
                  className="w-full rounded-lg border border-ink-200 bg-white/70 px-3.5 py-2.5 text-sm text-ink-800 outline-none transition-all placeholder:text-ink-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-400/20 dark:border-ink-700 dark:bg-ink-800/50 dark:text-white"
                />
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder={t.contact.messagePlaceholder}
                  className="w-full resize-none rounded-lg border border-ink-200 bg-white/70 px-3.5 py-2.5 text-sm text-ink-800 outline-none transition-all placeholder:text-ink-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-400/20 dark:border-ink-700 dark:bg-ink-800/50 dark:text-white"
                />
                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-brand-500 to-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-500/25 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-500/35"
                >
                  <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  {t.contact.send}
                </button>
                {sent && (
                  <p className="text-center text-xs font-medium text-teal-600 dark:text-teal-400">
                    {t.contact.sent}
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
