import { Github, ExternalLink, Award, Clock, Star, Lock } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Reveal } from "@/components/Reveal";
import { useTilt } from "@/components/effects";

interface Project {
  id: string;
  image: string;
  github?: string;
  playStore?: string;
  status?: "coming-soon";
  award?: boolean;
  confidential?: boolean;
}

const projects: Project[] = [
  {
    id: "alamashi",
    image: `${import.meta.env.BASE_URL}project-images/d7f763234516587.68c4ab6fa94ff_(1).jpg`,
    github: "https://github.com/ahmedabdelkrim125/alamashi",
  },
  {
    id: "hadayek",
    image: `${import.meta.env.BASE_URL}project-images/back.png`,
    github: "https://github.com/ahmedabdelkrim125/Hadayek-App",
  },
  {
    id: "yallaKora",
    image: `${import.meta.env.BASE_URL}project-images/kora.png`,
    github: "https://github.com/ahmedabdelkrim125/YALLA-KORA",
  },
  {
    id: "sanad",
    image: `${import.meta.env.BASE_URL}project-images/Sanad.png`,
    award: true,
  },
  {
    id: "warraq",
    image: `${import.meta.env.BASE_URL}project-images/ورّاق.png`,
    status: "coming-soon" as const,
  },
  {
    id: "freelance",
    image: `${import.meta.env.BASE_URL}project-images/project.png`,
    confidential: true,
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { t, lang } = useApp();
  const item = t.projects.items[project.id as keyof typeof t.projects.items];
  const { ref, transform, glarePos, handleMove, handleLeave } =
    useTilt<HTMLDivElement>(6);

  return (
    <Reveal delay={index * 80} variant="scale">
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="group flex h-full flex-col overflow-hidden rounded-2xl glass card-hover"
        style={{ transform, transition: "transform 0.3s ease-out" }}
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={project.image}
            alt={item.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/85 via-ink-900/20 to-transparent" />

          {/* Glare effect */}
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.15), transparent 50%)`,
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
          <p className="text-xs leading-relaxed text-ink-600 dark:text-ink-400">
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
            {item.tags.map((tag, ti) => (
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
    </Reveal>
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
