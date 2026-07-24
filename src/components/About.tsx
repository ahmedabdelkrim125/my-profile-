import {
  Award,
  BookOpen,
  Flame,
  Handshake,
  MapPin,
  Palette,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Reveal } from "@/components/Reveal";

const featureIcons = [Handshake, Palette, Flame];

export default function About() {
  const { t } = useApp();

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mx-auto max-w-xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-200 bg-accent-50 px-3 py-1 text-xs font-medium text-accent-700 dark:border-accent-500/20 dark:bg-accent-500/10 dark:text-accent-400">
              {t.about.subtitle}
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
              {t.about.title}
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-2 text-sm font-semibold text-brand-600 dark:text-brand-400">
              {t.about.tagline}
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {[t.about.p1, t.about.p2, t.about.p3].map((p, i) => (
              <Reveal key={i} delay={i * 100}>
                <p className="text-sm leading-relaxed text-ink-600 dark:text-ink-400 sm:text-base">
                  {p}
                </p>
              </Reveal>
            ))}

            <Reveal delay={350}>
              <div className="grid gap-3 sm:grid-cols-3 pt-2">
                {t.about.features.map((f, i) => {
                  const Icon = featureIcons[i];
                  return (
                    <div
                      key={f.title}
                      className="glass card-hover group rounded-xl p-4"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 text-white shadow-lg shadow-brand-500/20 transition-transform group-hover:scale-110 group-hover:rotate-6">
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </div>
                      <h3 className="mt-2.5 text-sm font-bold text-ink-900 dark:text-white">
                        {f.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-ink-500 dark:text-ink-400">
                        {f.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>

          <div className="space-y-4">
            <Reveal delay={150}>
              <div className="glass card-hover rounded-xl p-5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-400 to-brand-500 text-white shadow-lg">
                    <BookOpen className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-display text-base font-bold text-ink-900 dark:text-white">
                    {t.about.edu}
                  </h3>
                </div>
                <p className="mt-3 text-xs font-semibold text-ink-700 dark:text-ink-200">
                  {t.about.eduDegree}
                </p>
                <p className="mt-1.5 text-[0.7rem] text-ink-500 dark:text-ink-400">
                  {t.about.eduYear}
                </p>
              </div>
            </Reveal>

            <Reveal delay={250}>
              <div className="relative overflow-hidden rounded-xl border border-amber-200/60 bg-gradient-to-br from-amber-50 to-orange-50 p-5 dark:border-amber-500/20 dark:from-amber-500/10 dark:to-orange-500/10">
                <div className="absolute -end-6 -top-6 h-20 w-20 rounded-full bg-amber-400/20 blur-2xl" />
                <div className="relative flex items-center gap-2.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-500/20">
                    <Award className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-display text-base font-bold text-ink-900 dark:text-white">
                    {t.about.award}
                  </h3>
                </div>
                <p className="relative mt-3 text-xs font-bold text-ink-800 dark:text-ink-100">
                  {t.about.awardTitle}
                </p>
                <p className="relative mt-0.5 text-[0.7rem] text-ink-600 dark:text-ink-400">
                  {t.about.awardSub}
                </p>
              </div>
            </Reveal>

            <Reveal delay={350}>
              <div className="glass flex items-center gap-2 rounded-xl p-3.5">
                <MapPin className="h-4 w-4 text-brand-500" />
                <span className="text-xs text-ink-600 dark:text-ink-400">
                  {t.contact.locationVal}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
