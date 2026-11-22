import {
  Boxes, Database, Cloud, Layers, Smartphone, Palette, Code2,
  Workflow, Webhook, Plug, Shapes, Network, Component, PanelsTopLeft,
  MonitorSmartphone, Languages, Scaling, DatabaseZap,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Reveal, useInView } from '@/components/Reveal';
import {
  FlutterLogo, DartLogo, FirebaseLogo, GitLogo, FigmaLogo,
  GitHubActionsLogo, FastlaneLogo, PostmanLogo,
} from '@/components/TechIcons';

interface SkillItem {
  key: string;
  level: number;
  logo?: 'flutter' | 'dart' | 'firebase' | 'git' | 'figma' | 'githubActions' | 'fastlane' | 'postman';
  icon?: typeof Code2;
}

const skillGroups: { cat: 'core' | 'architecture' | 'firebase' | 'devops' | 'design'; icon: typeof Code2; items: SkillItem[] }[] = [
  {
    cat: 'core',
    icon: Smartphone,
    items: [
      { key: 'flutter', level: 92, logo: 'flutter' },
      { key: 'dart', level: 90, logo: 'dart' },
      { key: 'oop', level: 88, icon: Boxes },
      { key: 'git', level: 85, logo: 'git' },
    ],
  },
  {
    cat: 'architecture',
    icon: Layers,
    items: [
      { key: 'mvvm', level: 87, icon: PanelsTopLeft },
      { key: 'cleanArch', level: 82, icon: Layers },
      { key: 'bloc', level: 88, icon: Workflow },
      { key: 'designPatterns', level: 80, icon: Shapes },
      { key: 'ood', level: 82, icon: Component },
      { key: 'repoPattern', level: 80, icon: DatabaseZap },
    ],
  },
  {
    cat: 'firebase',
    icon: Database,
    items: [
      { key: 'firebaseAuth', level: 85, logo: 'firebase' },
      { key: 'firestore', level: 82, logo: 'firebase' },
      { key: 'fcm', level: 80, logo: 'firebase' },
      { key: 'restApi', level: 85, icon: Webhook },
      { key: 'dio', level: 83, icon: Network },
      { key: 'retrofit', level: 78, icon: Plug },
    ],
  },
  {
    cat: 'devops',
    icon: Cloud,
    items: [
      { key: 'githubActions', level: 72, logo: 'githubActions' },
      { key: 'fastlane', level: 70, logo: 'fastlane' },
      { key: 'postman', level: 85, logo: 'postman' },
    ],
  },
  {
    cat: 'design',
    icon: Palette,
    items: [
      { key: 'figma', level: 78, logo: 'figma' },
      { key: 'responsive', level: 88, icon: MonitorSmartphone },
      { key: 'rtl', level: 90, icon: Languages },
      { key: 'screenutil', level: 88, icon: Scaling },
    ],
  },
];

function SkillLogo({ item }: { item: SkillItem }) {
  const cls = 'h-4 w-4 transition-transform group-hover:scale-125';
  if (item.logo === 'flutter') return <FlutterLogo className={cls} />;
  if (item.logo === 'dart') return <DartLogo className={cls} />;
  if (item.logo === 'firebase') return <FirebaseLogo className={cls} />;
  if (item.logo === 'git') return <GitLogo className={cls} />;
  if (item.logo === 'figma') return <FigmaLogo className={cls} />;
  if (item.logo === 'githubActions') return <GitHubActionsLogo className={cls} />;
  if (item.logo === 'fastlane') return <FastlaneLogo className={cls} />;
  if (item.logo === 'postman') return <PostmanLogo className={cls} />;
  if (item.icon) {
    const Icon = item.icon;
    return <Icon className={`${cls} text-brand-500`} />;
  }
  return null;
}

function SkillBar({ item, label, inView, delay }: { item: SkillItem; label: string; inView: boolean; delay: number }) {
  return (
    <div className="group">
      <div className="mb-1.5 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <SkillLogo item={item} />
          <span className="text-xs font-medium text-ink-700 dark:text-ink-300">{label}</span>
        </div>
        <span className="font-display text-[0.65rem] font-bold text-ink-400 dark:text-ink-500">{item.level}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-ink-200 dark:bg-ink-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-600 transition-all duration-1000 ease-out"
          style={{ width: inView ? `${item.level}%` : '0%', transitionDelay: `${delay}ms` }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const { t } = useApp();
  const { ref, inView } = useInView<HTMLDivElement>(0.1);

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mx-auto max-w-xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 dark:border-brand-500/20 dark:bg-brand-500/10 dark:text-brand-400">
              {t.skills.subtitle}
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
              {t.skills.title}
            </h2>
          </Reveal>
        </div>

        <div ref={ref} className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, gi) => {
            const GroupIcon = group.icon;
            const spanClass = gi === 1 ? 'lg:col-span-2' : '';
            return (
              <Reveal key={group.cat} delay={gi * 100} className={spanClass}>
                <div className="glass card-hover h-full rounded-xl p-5">
                  <div className="mb-4 flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 text-white shadow-md shadow-brand-500/20">
                      <GroupIcon className="h-4 w-4" />
                    </div>
                    <h3 className="font-display text-base font-bold text-ink-900 dark:text-white">
                      {t.skills.categories[group.cat]}
                    </h3>
                  </div>
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    {group.items.map((item, ii) => (
                      <SkillBar
                        key={item.key}
                        item={item}
                        label={t.skills.items[item.key as keyof typeof t.skills.items]}
                        inView={inView}
                        delay={gi * 100 + ii * 60}
                      />
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
