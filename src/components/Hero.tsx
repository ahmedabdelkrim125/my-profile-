// import { useEffect, useState } from 'react';
// import { ArrowDown, Github, Linkedin, Facebook, Eye, Hand, MapPin, Zap } from 'lucide-react';
// import { useApp } from '@/context/AppContext';
// import { Reveal } from '@/components/Reveal';
// import { FlutterLogo } from '@/components/TechIcons';
// import { getVisitorCount, trackVisitor } from '@/lib/supabase';
// import { Spotlight, OrbitingLogos, PulseRings, MorphBlob, MagneticButton, AnimatedCounter, Parallax } from '@/components/effects';

// function CyclingTypewriter({ titles, speed = 60, pause = 2200, deleteSpeed = 30 }: {
//   titles: string[];
//   speed?: number;
//   pause?: number;
//   deleteSpeed?: number;
// }) {
//   const [displayed, setDisplayed] = useState('');
//   const [titleIdx, setTitleIdx] = useState(0);
//   const [phase, setPhase] = useState<'typing' | 'pausing' | 'deleting'>('typing');

//   useEffect(() => {
//     const current = titles[titleIdx];
//     let timeout: ReturnType<typeof setTimeout>;

//     if (phase === 'typing') {
//       if (displayed.length < current.length) {
//         timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), speed);
//       } else {
//         timeout = setTimeout(() => setPhase('pausing'), pause);
//       }
//     } else if (phase === 'pausing') {
//       setPhase('deleting');
//     } else if (phase === 'deleting') {
//       if (displayed.length > 0) {
//         timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), deleteSpeed);
//       } else {
//         setTitleIdx((prev) => (prev + 1) % titles.length);
//         setPhase('typing');
//       }
//     }
//     return () => clearTimeout(timeout);
//   }, [displayed, phase, titleIdx, titles, speed, pause, deleteSpeed]);

//   return (
//     <span>
//       {displayed}
//       <span className="ms-0.5 inline-block h-[1em] w-0.5 align-middle bg-brand-400 animate-pulse" />
//     </span>
//   );
// }

// export default function Hero() {
//   const { t, lang } = useApp();
//   const [visitors, setVisitors] = useState<number | null>(null);
//   const isAr = lang === 'ar';

//   useEffect(() => {
//     trackVisitor({
//       user_agent: navigator.userAgent,
//       referrer: document.referrer || 'direct',
//       language: navigator.language,
//     });
//     getVisitorCount().then(setVisitors);
//   }, []);

//   const stats = [
//     { value: t.hero.experience, label: t.hero.expLabel },
//     { value: t.hero.apps, label: t.hero.appsLabel },
//     { value: t.hero.award, label: t.hero.awardLabel },
//   ];

//   const socials = [
//     { icon: Github, href: 'https://github.com/ahmedabdelkrim125', label: 'GitHub' },
//     { icon: Linkedin, href: 'https://www.linkedin.com/in/ahmed-abdelkrim166/', label: 'LinkedIn' },
//     { icon: Facebook, href: 'https://www.facebook.com/ahmed85814A', label: 'Facebook' },
//   ];

//   return (
//     <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-20">
//       <Spotlight />

//       {/* Floating morphing blobs */}
//       <MorphBlob className="-top-20 -start-20 h-72 w-72" color="brand" />
//       <MorphBlob className="-bottom-20 -end-20 h-80 w-80" color="accent" />
//       <div className="absolute top-1/4 start-1/3 h-40 w-40 rounded-full bg-brand-300/10 blur-3xl animate-float-slow" />

//       <div className="relative z-10 mx-auto w-full max-w-6xl px-5 py-10 sm:px-6">
//         <div className="grid items-center gap-10 lg:grid-cols-5">
//           {/* Left: Text content */}
//           <div className="lg:col-span-3">
//             <Reveal variant="fade">
//               <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 dark:border-brand-500/20 dark:bg-brand-500/10 dark:text-brand-400">
//                 <Hand className="h-3.5 w-3.5 animate-wave origin-bottom-left" />
//                 {t.hero.greeting}
//               </span>
//             </Reveal>

//             <Reveal delay={100}>
//               <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
//                 <span className="gradient-text-animated">{t.hero.name}</span>
//               </h1>
//             </Reveal>

//             <Reveal delay={200} variant="left">
//               <div className="mt-3 font-display text-xl font-bold text-ink-700 dark:text-ink-200 sm:text-2xl">
//                 <CyclingTypewriter titles={t.hero.titles} />
//               </div>
//             </Reveal>

//             <Reveal delay={300} variant="right">
//               <div className="mt-2 inline-flex items-center gap-2 text-base font-semibold text-brand-600 dark:text-brand-400">
//                 <FlutterLogo className="h-4 w-4 transition-transform hover:scale-125 hover:rotate-12" />
//                 {t.hero.subtitle}
//                 <span className="mx-1 h-3.5 w-px bg-ink-300 dark:bg-ink-600" />
//                 <MapPin className="h-3.5 w-3.5 text-ink-400" />
//                 <span className="text-xs text-ink-500 dark:text-ink-400">{isAr ? 'مدينة السادس من أكتوبر، مصر' : '6th of October City, Egypt'}</span>
//               </div>
//             </Reveal>

//             <Reveal delay={400}>
//               <p className="mt-5 max-w-lg text-sm leading-relaxed text-ink-600 dark:text-ink-400 sm:text-base">
//                 {t.hero.description}
//               </p>
//             </Reveal>

//             <Reveal delay={500} variant="scale">
//               <div className="mt-7 flex flex-wrap gap-3">
//                 <MagneticButton
//                   onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
//                   className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-500/25 transition-all hover:shadow-lg hover:shadow-brand-500/35"
//                 >
//                   <span className="relative z-10 flex items-center gap-1.5">
//                     {t.hero.cta}
//                     <ArrowDown className="h-3.5 w-3.5 -rotate-90 transition-transform group-hover:translate-x-1" />
//                   </span>
//                   <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-brand-600 to-accent-500 transition-transform duration-500 group-hover:translate-x-0" />
//                 </MagneticButton>

//                 <MagneticButton
//                   onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
//                   className="group rounded-xl border border-ink-300 px-5 py-2.5 text-sm font-semibold text-ink-700 transition-all hover:border-brand-400 hover:text-brand-600 dark:border-ink-700 dark:text-ink-300 dark:hover:border-brand-500 dark:hover:text-brand-400"
//                 >
//                   {t.hero.ctaContact}
//                 </MagneticButton>
//               </div>
//             </Reveal>

//             <Reveal delay={600}>
//               <div className="mt-6 flex items-center gap-4">
//                 <div className="flex gap-2.5">
//                   {socials.map(({ icon: Icon, href, label }, i) => (
//                     <a
//                       key={label}
//                       href={href}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       aria-label={label}
//                       className="group flex h-9 w-9 items-center justify-center rounded-lg border border-ink-200 text-ink-500 transition-all hover:-translate-y-1 hover:border-brand-400 hover:text-brand-600 hover:shadow-md hover:shadow-brand-500/20 dark:border-ink-700 dark:text-ink-400 dark:hover:border-brand-500 dark:hover:text-brand-400"
//                       style={{ animation: `scaleIn 0.4s cubic-bezier(0.16,1,0.3,1) ${600 + i * 80}ms both` }}
//                     >
//                       <Icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6" />
//                     </a>
//                   ))}
//                 </div>
//                 {visitors !== null && visitors > 0 && (
//                   <div className="flex items-center gap-1.5 text-xs text-ink-500 dark:text-ink-400 animate-fade-in">
//                     <Eye className="h-3.5 w-3.5 animate-pulse" />
//                     <AnimatedCounter target={visitors} duration={2000} />
//                     <span className="opacity-60">·</span>
//                     <span>{isAr ? 'زيارة' : 'visits'}</span>
//                   </div>
//                 )}
//               </div>
//             </Reveal>
//           </div>

//           {/* Right: Profile photo with orbiting logos */}
//           <div className="lg:col-span-2">
//             <Parallax speed={0.05}>
//               <div className="relative mx-auto aspect-square max-w-[340px]">
//                 {/* Pulse rings behind */}
//                 <PulseRings />

//                 {/* Orbiting tech logos */}
//                 <OrbitingLogos />

//                 {/* Rotating gradient ring */}
//                 <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-brand-400 via-brand-500 to-accent-500 opacity-30 blur-md animate-spin-slow" />

//                 {/* Photo container */}
//                 <div
//                   className="absolute inset-6 overflow-hidden rounded-[2rem] border-2 border-white/50 bg-white/30 backdrop-blur-xl dark:border-white/10 dark:bg-white/5"
//                   style={{ animation: 'floatY 6s ease-in-out infinite' }}
//                 >
//                   <img
//                     src="/project-images/profile.png"
//                     alt={t.hero.name}
//                     className="h-full w-full object-cover"
//                   />
//                   {/* Gradient overlay at bottom */}
//                   <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-900/40 to-transparent" />

//                   {/* Floating badge */}
//                   <div className="absolute -bottom-3 -end-3 flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 shadow-lg transition-transform hover:scale-110 dark:bg-ink-800">
//                     <Zap className="h-4 w-4 text-accent-500 animate-pulse" />
//                     <span className="text-xs font-bold text-ink-700 dark:text-ink-200">Flutter</span>
//                   </div>

//                   {/* Online indicator */}
//                   <div className="absolute top-3 start-3 flex items-center gap-1.5 rounded-full bg-emerald-500/90 px-2.5 py-1 text-[0.65rem] font-bold text-white shadow-md backdrop-blur-sm">
//                     <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
//                     {isAr ? 'متاح' : 'Available'}
//                   </div>
//                 </div>
//               </div>
//             </Parallax>
//           </div>
//         </div>

//         {/* Stats row */}
//         <Reveal delay={700}>
//           <div className="mt-12 grid grid-cols-3 gap-3 sm:max-w-md">
//             {stats.map((s, i) => (
//               <div
//                 key={s.label}
//                 className="glass card-hover group rounded-xl p-3 text-center"
//                 style={{ animation: `counterPop 0.6s cubic-bezier(0.16,1,0.3,1) ${700 + i * 150}ms both` }}
//               >
//                 <div className="font-display text-lg font-extrabold text-ink-900 transition-colors group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400 sm:text-xl">
//                   {s.value}
//                 </div>
//                 <div className="mt-0.5 text-[0.65rem] font-medium text-ink-500 dark:text-ink-400 sm:text-xs">
//                   {s.label}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </Reveal>
//       </div>

//       {/* Scroll indicator */}
//       <button
//         onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
//         className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-ink-400 transition-colors hover:text-brand-500"
//         aria-label={t.hero.scrollDown}
//       >
//         <span className="text-[0.65rem] font-medium">{t.hero.scrollDown}</span>
//         <div className="flex h-8 w-5 justify-center rounded-full border border-ink-300 pt-1 dark:border-ink-600">
//           <span className="h-1.5 w-1 rounded-full bg-brand-400" style={{ animation: 'scrollIndicator 1.8s ease-in-out infinite' }} />
//         </div>
//       </button>
//     </section>
//   );
// }
import { useEffect, useState } from "react";
import {
  ArrowDown,
  Github,
  Linkedin,
  Facebook,
  Eye,
  Hand,
  MapPin,
  Zap,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Reveal } from "@/components/Reveal";
import { FlutterLogo } from "@/components/TechIcons";
import { getVisitorCount, trackVisitor } from "@/lib/supabase";
import {
  Spotlight,
  OrbitingLogos,
  PulseRings,
  MorphBlob,
  MagneticButton,
  AnimatedCounter,
  Parallax,
} from "@/components/effects";

function CyclingTypewriter({
  titles,
  speed = 60,
  pause = 2200,
  deleteSpeed = 30,
}: {
  titles: string[];
  speed?: number;
  pause?: number;
  deleteSpeed?: number;
}) {
  const [displayed, setDisplayed] = useState("");
  const [titleIdx, setTitleIdx] = useState(0);
  const [phase, setPhase] = useState<"typing" | "pausing" | "deleting">(
    "typing",
  );

  useEffect(() => {
    const current = titles[titleIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (phase === "typing") {
      if (displayed.length < current.length) {
        timeout = setTimeout(
          () => setDisplayed(current.slice(0, displayed.length + 1)),
          speed,
        );
      } else {
        timeout = setTimeout(() => setPhase("pausing"), pause);
      }
    } else if (phase === "pausing") {
      setPhase("deleting");
    } else if (phase === "deleting") {
      if (displayed.length > 0) {
        timeout = setTimeout(
          () => setDisplayed(displayed.slice(0, -1)),
          deleteSpeed,
        );
      } else {
        setTitleIdx((prev) => (prev + 1) % titles.length);
        setPhase("typing");
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, phase, titleIdx, titles, speed, pause, deleteSpeed]);

  return (
    <span>
      {displayed}
      <span className="ms-0.5 inline-block h-[1em] w-0.5 align-middle bg-brand-400 animate-pulse" />
    </span>
  );
}

export default function Hero() {
  const { t, lang } = useApp();
  const [visitors, setVisitors] = useState<number | null>(null);
  const isAr = lang === "ar";

  useEffect(() => {
    trackVisitor({
      user_agent: navigator.userAgent,
      referrer: document.referrer || "direct",
      language: navigator.language,
    });
    getVisitorCount().then(setVisitors);
  }, []);

  const stats = [
    { value: t.hero.experience, label: t.hero.expLabel },
    { value: t.hero.apps, label: t.hero.appsLabel },
    { value: t.hero.award, label: t.hero.awardLabel },
  ];

  const socials = [
    {
      icon: Github,
      href: "https://github.com/ahmedabdelkrim125",
      label: "GitHub",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/ahmed-abdelkrim166/",
      label: "LinkedIn",
    },
    {
      icon: Facebook,
      href: "https://www.facebook.com/ahmed85814A",
      label: "Facebook",
    },
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
    >
      <Spotlight />

      {/* Floating morphing blobs */}
      <MorphBlob className="-top-20 -start-20 h-72 w-72" color="brand" />
      <MorphBlob className="-bottom-20 -end-20 h-80 w-80" color="accent" />
      <div className="absolute top-1/4 start-1/3 h-40 w-40 rounded-full bg-brand-300/10 blur-3xl animate-float-slow" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 py-10 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-5">
          {/* Left: Text content */}
          <div className="lg:col-span-3">
            <Reveal variant="fade">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 dark:border-brand-500/20 dark:bg-brand-500/10 dark:text-brand-400">
                <Hand className="h-3.5 w-3.5 animate-wave origin-bottom-left" />
                {t.hero.greeting}
              </span>
            </Reveal>

            <Reveal delay={100}>
              <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                <span className="gradient-text-animated">{t.hero.name}</span>
              </h1>
            </Reveal>

            <Reveal delay={200} variant="left">
              <div className="mt-3 font-display text-xl font-bold text-ink-700 dark:text-ink-200 sm:text-2xl">
                <CyclingTypewriter titles={t.hero.titles} />
              </div>
            </Reveal>

            <Reveal delay={300} variant="right">
              <div className="mt-2 inline-flex items-center gap-2 text-base font-semibold text-brand-600 dark:text-brand-400">
                <FlutterLogo className="h-4 w-4 transition-transform hover:scale-125 hover:rotate-12" />
                {t.hero.subtitle}
                <span className="mx-1 h-3.5 w-px bg-ink-300 dark:bg-ink-600" />
                <MapPin className="h-3.5 w-3.5 text-ink-400" />
                <span className="text-xs text-ink-500 dark:text-ink-400">
                  {isAr
                    ? "مدينة السادس من أكتوبر، مصر"
                    : "6th of October City, Egypt"}
                </span>
              </div>
            </Reveal>

            <Reveal delay={400}>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-ink-600 dark:text-ink-400 sm:text-base">
                {t.hero.description}
              </p>
            </Reveal>

            <Reveal delay={500} variant="scale">
              <div className="mt-7 flex flex-wrap gap-3">
                <MagneticButton
                  onClick={() =>
                    document
                      .getElementById("projects")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-500/25 transition-all hover:shadow-lg hover:shadow-brand-500/35"
                >
                  <span className="relative z-10 flex items-center gap-1.5">
                    {t.hero.cta}
                    <ArrowDown className="h-3.5 w-3.5 -rotate-90 transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-brand-600 to-accent-500 transition-transform duration-500 group-hover:translate-x-0" />
                </MagneticButton>

                <MagneticButton
                  onClick={() =>
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="group rounded-xl border border-ink-300 px-5 py-2.5 text-sm font-semibold text-ink-700 transition-all hover:border-brand-400 hover:text-brand-600 dark:border-ink-700 dark:text-ink-300 dark:hover:border-brand-500 dark:hover:text-brand-400"
                >
                  {t.hero.ctaContact}
                </MagneticButton>
              </div>
            </Reveal>

            <Reveal delay={600}>
              <div className="mt-6 flex items-center gap-4">
                <div className="flex gap-2.5">
                  {socials.map(({ icon: Icon, href, label }, i) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="group flex h-9 w-9 items-center justify-center rounded-lg border border-ink-200 text-ink-500 transition-all hover:-translate-y-1 hover:border-brand-400 hover:text-brand-600 hover:shadow-md hover:shadow-brand-500/20 dark:border-ink-700 dark:text-ink-400 dark:hover:border-brand-500 dark:hover:text-brand-400"
                      style={{
                        animation: `scaleIn 0.4s cubic-bezier(0.16,1,0.3,1) ${600 + i * 80}ms both`,
                      }}
                    >
                      <Icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6" />
                    </a>
                  ))}
                </div>
                {visitors !== null && visitors > 0 && (
                  <div className="flex items-center gap-1.5 text-xs text-ink-500 dark:text-ink-400 animate-fade-in">
                    <Eye className="h-3.5 w-3.5 animate-pulse" />
                    <AnimatedCounter target={visitors} duration={2000} />
                    <span className="opacity-60">·</span>
                    <span>{isAr ? "زيارة" : "visits"}</span>
                  </div>
                )}
              </div>
            </Reveal>
          </div>

          {/* Right: Profile photo with orbiting logos */}
          <div className="lg:col-span-2">
            <Parallax speed={0.05}>
              <div className="relative mx-auto aspect-square max-w-[420px] sm:max-w-[460px]">
                {/* Pulse rings behind */}
                <PulseRings />

                {/* Orbiting tech logos */}
                <OrbitingLogos />

                {/* Rotating gradient ring */}
                <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-brand-400 via-brand-500 to-accent-500 opacity-30 blur-md animate-spin-slow" />

                {/* Photo container */}
                <div
                  className="absolute inset-6 overflow-hidden rounded-[2rem] border-2 border-white/50 bg-white/30 backdrop-blur-xl dark:border-white/10 dark:bg-white/5"
                  style={{ animation: "floatY 6s ease-in-out infinite" }}
                >
                  <img
                    src={`${import.meta.env.BASE_URL}project-images/profile.png`}
                    alt={t.hero.name}
                    className="h-full w-full object-cover"
                  />
                  {/* Gradient overlay at bottom */}
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-900/40 to-transparent" />

                  {/* Floating badge */}
                  <div className="absolute bottom-4 end-4 flex items-center gap-2 rounded-2xl bg-white px-5 py-3 shadow-2xl transition-transform hover:scale-105 dark:bg-ink-800">
                    <Zap className="h-5 w-5 text-accent-500 animate-pulse" />
                    <span className="text-base font-semibold text-ink-700 dark:text-ink-200">
                      Flutter
                    </span>
                  </div>

                  {/* Online indicator */}
                  <div className="absolute top-3 start-3 flex items-center gap-1.5 rounded-full bg-emerald-500/90 px-2.5 py-1 text-[0.65rem] font-bold text-white shadow-md backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                    {isAr ? "متاح" : "Available"}
                  </div>
                </div>
              </div>
            </Parallax>
          </div>
        </div>

        {/* Stats row */}
        <Reveal delay={700}>
          <div className="mt-12 grid grid-cols-3 gap-3 sm:max-w-md">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className="glass card-hover group rounded-xl p-3 text-center"
                style={{
                  animation: `counterPop 0.6s cubic-bezier(0.16,1,0.3,1) ${700 + i * 150}ms both`,
                }}
              >
                <div className="font-display text-lg font-extrabold text-ink-900 transition-colors group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400 sm:text-xl">
                  {s.value}
                </div>
                <div className="mt-0.5 text-[0.65rem] font-medium text-ink-500 dark:text-ink-400 sm:text-xs">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() =>
          document
            .getElementById("about")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-ink-400 transition-colors hover:text-brand-500"
        aria-label={t.hero.scrollDown}
      >
        <span className="text-[0.65rem] font-medium">{t.hero.scrollDown}</span>
        <div className="flex h-8 w-5 justify-center rounded-full border border-ink-300 pt-1 dark:border-ink-600">
          <span
            className="h-1.5 w-1 rounded-full bg-brand-400"
            style={{ animation: "scrollIndicator 1.8s ease-in-out infinite" }}
          />
        </div>
      </button>
    </section>
  );
}
