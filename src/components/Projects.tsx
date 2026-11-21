import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Github, ExternalLink, Award, Clock, Star, Lock, Layers, X, ArrowLeft, ArrowRight } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Reveal } from "@/components/Reveal";
import { useTilt } from "@/components/effects";
import ImageStack from "@/components/ImageStack";

interface Project {
  id: string;
  image: string;
  github?: string;
  playStore?: string;
  status?: "coming-soon";
  award?: boolean;
  confidential?: boolean;
  details?: boolean;
}

const projects: Project[] = [
  {
    id: "mevet",
    image: `${import.meta.env.BASE_URL}project-images/mevet/board_01.webp`,
    details: true,
  },
  {
    id: "alamashi",
    image: `${import.meta.env.BASE_URL}project-images/d7f763234516587.68c4ab6fa94ff_(1).jpg`,
    github: "https://github.com/ahmedabdelkrim125/alamashi",
  },
  {
    id: "hadayek",
    image: `${import.meta.env.BASE_URL}project-images/back.webp`,
    github: "https://github.com/ahmedabdelkrim125/Hadayek-App",
  },
  {
    id: "yallaKora",
    image: `${import.meta.env.BASE_URL}project-images/kora.webp`,
    github: "https://github.com/ahmedabdelkrim125/YALLA-KORA",
  },
  {
    id: "sanad",
    image: `${import.meta.env.BASE_URL}project-images/Sanad.webp`,
    award: true,
  },
  {
    id: "warraq",
    image: `${import.meta.env.BASE_URL}project-images/warraq.webp`,
    status: "coming-soon" as const,
  },
  {
    id: "freelance",
    image: `${import.meta.env.BASE_URL}project-images/project.webp`,
    confidential: true,
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { t, lang } = useApp();
  const item = t.projects.items[
    project.id as keyof typeof t.projects.items
  ] as { name: string; type: string; desc: string; tags: string[]; award?: string };
  const { ref, handleMove, handleLeave } = useTilt<HTMLDivElement>(6);
  const [open, setOpen] = useState(false);

  return (
    <Reveal delay={index * 80} variant="scale">
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        onClick={project.details ? () => setOpen(true) : undefined}
        onKeyDown={
          project.details
            ? (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setOpen(true))
            : undefined
        }
        role={project.details ? "button" : undefined}
        tabIndex={project.details ? 0 : undefined}
        className={`group flex h-full flex-col overflow-hidden rounded-2xl glass card-hover ${
          project.details ? "cursor-pointer" : ""
        }`}
        style={{ transition: "transform 0.3s ease-out" }}
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={project.image}
            alt={item.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/85 via-ink-900/20 to-transparent" />

          {/* Glare effect */}
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: `radial-gradient(circle at var(--gx, 50%) var(--gy, 50%), rgba(255,255,255,0.15), transparent 50%)`,
            }}
          />

          {project.award && (
            <div className="absolute top-3 end-3 flex items-center gap-1 rounded-full bg-amber-400/90 px-2.5 py-1 text-[0.65rem] font-bold text-ink-900 shadow-md backdrop-blur-sm animate-fade-in">
              <Award className="h-3.5 w-3.5" />
              {lang === "ar" ? "جائزة" : "Award"}
            </div>
          )}

          {project.status === "coming-soon" && (
            <div className="absolute top-3 end-3 flex items-center gap-1 rounded-full bg-brand-500/90 px-2.5 py-1 text-[0.65rem] font-bold text-white shadow-md backdrop-blur-sm animate-fade-in">
              <Clock className="h-3.5 w-3.5" />
              {t.projects.comingSoon}
            </div>
          )}

          {project.confidential && (
            <div className="absolute top-3 end-3 flex items-center gap-1 rounded-full bg-ink-900/80 px-2.5 py-1 text-[0.65rem] font-bold text-white shadow-md backdrop-blur-sm animate-fade-in">
              <Lock className="h-3.5 w-3.5" />
              {lang === "ar" ? "سري" : "Confidential"}
            </div>
          )}

          <div className="absolute bottom-0 inset-x-0 p-4">
            <p className="text-[0.7rem] font-medium text-brand-300">
              {item.type}
            </p>
            <h3 className="mt-0.5 font-display text-lg font-bold text-white">
              {item.name}
            </h3>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-4">
          <p className={`text-xs leading-relaxed text-ink-600 dark:text-ink-400 ${project.details ? "line-clamp-4" : ""}`}>
            {item.desc}
          </p>

          {item.award && (
            <div className="mt-3 flex items-center gap-1.5 rounded-lg bg-amber-50 px-2.5 py-1.5 dark:bg-amber-500/10">
              <Star className="h-3.5 w-3.5 text-amber-500 animate-pulse" />
              <span className="text-[0.7rem] font-semibold text-amber-700 dark:text-amber-400">
                {item.award}
              </span>
            </div>
          )}

          <div className="mt-3 flex flex-wrap gap-1.5">
            {item.tags.slice(0, 6).map((tag, ti) => (
              <span
                key={tag}
                className="rounded-full border border-ink-200 bg-ink-50 px-2 py-0.5 text-[0.65rem] font-medium text-ink-600 transition-all hover:border-brand-400 hover:text-brand-600 dark:border-ink-700 dark:bg-ink-800/50 dark:text-ink-400"
                style={{
                  animation: `scaleIn 0.4s cubic-bezier(0.16,1,0.3,1) ${ti * 50}ms both`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-auto pt-4 flex gap-2">
            {project.details && (
              <span className="flex items-center gap-1.5 rounded-lg bg-brand-500 px-3.5 py-2 text-xs font-semibold text-white transition-all group-hover:-translate-y-0.5 group-hover:shadow-lg">
                <Layers className="h-3.5 w-3.5" />
                {t.projects.viewDetails}
              </span>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn flex items-center gap-1.5 rounded-lg bg-ink-900 px-3.5 py-2 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg dark:bg-white dark:text-ink-900"
              >
                <Github className="h-3.5 w-3.5 transition-transform group-hover/btn:rotate-12" />
                {t.projects.viewGithub}
              </a>
            )}
            {project.playStore && (
              <a
                href={project.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-lg border border-ink-300 px-3.5 py-2 text-xs font-semibold text-ink-700 transition-all hover:-translate-y-0.5 hover:border-brand-400 dark:border-ink-700 dark:text-ink-300"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                {t.projects.viewStore}
              </a>
            )}
            {project.status === "coming-soon" && (
              <span className="flex items-center gap-1.5 rounded-lg border border-dashed border-ink-300 px-3.5 py-2 text-xs font-semibold text-ink-500 dark:border-ink-700 dark:text-ink-400">
                <Clock className="h-3.5 w-3.5 animate-pulse" />
                {t.projects.comingSoon}
              </span>
            )}
            {project.confidential && (
              <span className="flex items-center gap-1.5 rounded-lg border border-ink-300 px-3.5 py-2 text-xs font-semibold text-ink-500 dark:border-ink-700 dark:text-ink-400">
                <Lock className="h-3.5 w-3.5" />
                {lang === "ar" ? "مشروع سري" : "Private Project"}
              </span>
            )}
          </div>
        </div>
      </div>
      {open && <MeVetPage onClose={() => setOpen(false)} />}
    </Reveal>
  );
}


/* ─── MeVet: full details page with stacked image gallery ─── */
// Put your Behance case-study URL here (button is hidden while empty)
const MEVET_BEHANCE_URL = "";

const mevetImages = Array.from({ length: 9 }, (_, i) =>
  `${import.meta.env.BASE_URL}project-images/mevet/board_${String(i + 1).padStart(2, "0")}.webp`,
);

function BehanceIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M8.5 11.2c1.1-.5 1.7-1.3 1.7-2.6 0-2.5-1.9-3.3-4.2-3.3H0v13.4h6.3c2.5 0 4.7-1.2 4.7-3.9 0-1.7-.9-3-2.5-3.6zM3 7.6h2.6c1 0 1.7.4 1.7 1.4s-.7 1.5-1.8 1.5H3V7.6zm2.9 8.4H3v-3.3h3c1.2 0 2 .5 2 1.6 0 1.2-1 1.7-2.1 1.7zM15.5 8.3c-3 0-4.9 2.2-4.9 5s1.8 5 5 5c2.4 0 4-1.1 4.6-3.3h-2.4c-.2.5-.9 1-2 1-1.4 0-2.2-.8-2.3-2.3h7.1c.2-3.2-1.5-5.4-4.1-5.4zm-2.2 4.1c.1-1.2.9-2 2.2-2s1.9.7 2 2h-4.2zM13.5 5.7h5.4v1.4h-5.4z" />
    </svg>
  );
}

function MeVetPage({ onClose }: { onClose: () => void }) {
  const { t, isRTL } = useApp();
  const item = t.projects.items.mevet;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const Back = isRTL ? ArrowRight : ArrowLeft;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] overflow-y-auto bg-ink-50 dark:bg-ink-950"
      onClick={(e) => e.stopPropagation()}
      role="dialog"
      aria-modal="true"
      aria-label={item.name}
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* Top bar */}
      <div className="sticky top-0 z-20 border-b border-ink-200 bg-white/85 backdrop-blur-xl dark:border-white/10 dark:bg-ink-900/85">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-ink-700 transition hover:bg-ink-100 dark:text-ink-200 dark:hover:bg-white/10"
          >
            <Back className="h-4 w-4" />
            {t.projects.backLabel}
          </button>
          <span className="font-display text-base font-bold text-ink-900 dark:text-white">
            {item.name}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.projects.close}
            className="rounded-full border border-ink-200 p-2 text-ink-700 transition hover:bg-ink-100 dark:border-white/10 dark:text-white dark:hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8">
        {/* Title */}
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold text-brand-500">{item.type}</p>
          <h1 className="mt-2 font-display text-4xl font-extrabold text-ink-900 dark:text-white sm:text-5xl">
            {item.name}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-600 dark:text-ink-300">
            {item.desc}
          </p>
          {MEVET_BEHANCE_URL && (
            <a
              href={MEVET_BEHANCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0057ff] px-5 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              <BehanceIcon className="h-5 w-5" />
              {t.projects.viewBehance}
            </a>
          )}
        </header>

        {/* Big gallery */}
        <div className="mx-auto mt-6 max-w-5xl">
          <ImageStack
            images={mevetImages.map((src, i) => ({ src, alt: `${item.name} ${i + 1}` }))}
            prevLabel={t.projects.prev}
            nextLabel={t.projects.next}
            isRTL={isRTL}
          />
        </div>

        {/* Problem / Solution */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <section className="rounded-2xl border border-red-200 bg-red-50 p-6 sm:p-8 dark:border-red-500/20 dark:bg-red-500/10">
            <h2 className="font-display text-2xl font-bold text-red-700 dark:text-red-400">
              {t.projects.problemLabel}
            </h2>
            <p className="mt-3 text-base leading-loose text-ink-700 dark:text-ink-200 sm:text-lg">
              {item.problem}
            </p>
          </section>
          <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8 dark:border-emerald-500/20 dark:bg-emerald-500/10">
            <h2 className="font-display text-2xl font-bold text-emerald-700 dark:text-emerald-400">
              {t.projects.solutionLabel}
            </h2>
            <p className="mt-3 text-base leading-loose text-ink-700 dark:text-ink-200 sm:text-lg">
              {item.solution}
            </p>
          </section>
        </div>

        {/* Key features */}
        <section className="mt-14">
          <h2 className="text-center font-display text-3xl font-extrabold text-ink-900 dark:text-white">
            {t.projects.featuresLabel}
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {item.features.map((f, i) => (
              <div
                key={f.title}
                className="rounded-2xl border border-ink-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/10 font-display text-lg font-bold text-brand-500">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold text-ink-900 dark:text-white">{f.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-ink-600 dark:text-ink-300">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech stack */}
        <section className="mt-14">
          <h2 className="text-center font-display text-3xl font-extrabold text-ink-900 dark:text-white">
            {t.projects.stackLabel}
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {item.stackGroups.map((g) => (
              <div
                key={g.title}
                className="rounded-2xl border border-ink-200 bg-white p-6 dark:border-white/10 dark:bg-white/5"
              >
                <h3 className="text-base font-bold text-brand-500">{g.title}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-ink-200 bg-ink-50 px-3.5 py-1.5 text-sm font-medium text-ink-700 dark:border-ink-700 dark:bg-ink-800/60 dark:text-ink-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>,
    document.body,
  );
}

export default function Projects() {
  const { t } = useApp();

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mx-auto max-w-xl text-center">
          <Reveal variant="scale">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-200 bg-accent-50 px-3 py-1 text-xs font-medium text-accent-700 dark:border-accent-500/20 dark:bg-accent-500/10 dark:text-accent-400">
              {t.projects.subtitle}
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
              <span className="gradient-text">{t.projects.title}</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
