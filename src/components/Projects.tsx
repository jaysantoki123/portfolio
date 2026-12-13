import { ArrowUpRight, Layers, Terminal } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Reveal, SectionLabel } from "./Reveal";
import { projects, personalInfo } from "../data";

const accents = [
  { bg: "bg-lime", mono: "EOF", kind: "mobile app", metric: "15+ APIs", role: "Backend & realtime" },
  { bg: "bg-lav", mono: "API", kind: "backend api", metric: "JWT + JPA", role: "Spring Boot & Auth" },
  { bg: "bg-sky", mono: "ATI", kind: "website", metric: "live site", role: "Full-stack & CMS" },
  { bg: "bg-blush", mono: "PG", kind: "web app", metric: "RBAC", role: "Security & APIs" },
];

const linkFor = (index: number) =>
  projects[index]?.subtitle === "akshartechindustries.com"
    ? "https://akshartechindustries.com"
    : undefined;

const ProjectVisual = ({
  index,
  mono,
  kind,
  metric,
  role,
}: {
  index: number;
  mono: string;
  kind: string;
  metric: string;
  role: string;
}) => {
  const accent = accents[index];
  return (
    <div className={`brut relative flex min-h-[230px] flex-col justify-between overflow-hidden rounded-[20px] ${accent.bg} p-4`}>
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, #0b0b0f 0, #0b0b0f 1px, transparent 1px, transparent 13px)",
        }}
      />
      <div className="relative flex items-center justify-between">
        <span className="rounded-full border border-ink/30 bg-white/40 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.14em] backdrop-blur-md">
          {kind}
        </span>
        <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/50">
          0{index + 1}/{String(projects.length).padStart(2, "0")}
        </span>
      </div>

      <div className="relative my-4 flex items-center justify-center">
        <div className="absolute h-28 w-28 rounded-full border-2 border-ink/25" />
        <div className="absolute h-36 w-36 rounded-full border border-ink/15" />
        <span className="relative font-display text-[64px] font-extrabold leading-none tracking-[-0.06em]">
          {mono}
        </span>
        <span className="absolute right-1 top-2 grid h-7 w-7 place-items-center rounded-full border-2 border-ink bg-white font-display text-sm font-bold">
          *
        </span>
      </div>

      <div className="relative flex items-end justify-between border-t border-ink/25 pt-2.5">
        <div>
          <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/50">focus</p>
          <p className="font-mono text-[9px] font-medium uppercase tracking-[0.06em]">{role}</p>
        </div>
        <span className="rounded-md border-2 border-ink bg-ink px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-lime">
          {metric}
        </span>
      </div>
    </div>
  );
};

export const Projects = () => {
  return (
    <section id="work" className="relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <SectionLabel>04 / selected work</SectionLabel>
            <h2 className="mt-3 font-display text-[13vw] font-extrabold leading-[0.86] tracking-[-0.045em] sm:text-[54px]">
              Things I've
              <br />
              <span className="bg-lime px-1.5">actually built.</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="glass grid h-14 w-14 place-items-center rounded-full font-display text-lg font-bold">
              {String(projects.length).padStart(2, "0")}
            </span>
            <p className="max-w-[190px] text-sm leading-snug text-ink/55">
              From a live company website to a realtime booking app.
            </p>
          </div>
        </Reveal>

        <div className="space-y-5">
          {projects.map((project, index) => {
            const href = linkFor(index);
            return (
              <Reveal key={project.title} delay={index * 0.05}>
                <article className="glass glass-hover sheen cursor-hover group relative overflow-hidden rounded-[30px] p-4 sm:p-6" data-cursor="view">
                  <div className="grid gap-5 md:grid-cols-[1fr_220px] lg:grid-cols-[1fr_250px] lg:gap-8">
                    <div className="flex flex-col">
                      <div className="mb-4 flex flex-wrap items-center gap-2">
                        <span className="brut-sm grid h-7 w-7 place-items-center rounded-md bg-ink font-mono text-[10px] text-lime">
                          0{index + 1}
                        </span>
                        <span className="tag">{project.period}</span>
                        {index === 0 && (
                          <span className="pill flex items-center gap-1.5 rounded-full border border-ink bg-lime px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.1em]">
                            <span className="h-1.5 w-1.5 rounded-full bg-ink" /> active build
                          </span>
                        )}
                        <span className="ml-auto hidden font-mono text-[9px] uppercase tracking-[0.14em] text-ink/35 sm:block">
                          {accents[index].role}
                        </span>
                      </div>

                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-display text-[28px] font-extrabold leading-[0.95] tracking-[-0.035em] sm:text-[36px]">
                            {project.title}
                          </h3>
                          <p className="mt-2 flex flex-wrap items-center gap-1.5 text-[13px] text-ink/60">
                            {project.subtitle}
                            {href && (
                              <a
                                href={href}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-0.5 font-mono text-[10px] uppercase tracking-wide underline decoration-2 underline-offset-2 hover:text-tangerine"
                              >
                                visit <ArrowUpRight className="h-3 w-3" />
                              </a>
                            )}
                          </p>
                        </div>
                        <ArrowUpRight className="mt-1 hidden h-6 w-6 shrink-0 text-ink/30 transition-all duration-300 group-hover:rotate-45 group-hover:text-ink md:block" />
                      </div>

                      <ul className="mt-4 space-y-2">
                        {project.description.map((point) => (
                          <li
                            key={point}
                            className="flex gap-2.5 text-[13px] leading-relaxed text-ink/70"
                          >
                            <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-sm border border-ink/40 bg-lime" />
                            {point}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-ink/12 bg-white/55 px-2 py-1 font-mono text-[8.5px] uppercase tracking-[0.06em] text-ink/70 backdrop-blur-md"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="order-first md:order-last">
                      <ProjectVisual
                        index={index}
                        mono={accents[index].mono}
                        kind={accents[index].kind}
                        metric={accents[index].metric}
                        role={accents[index].role}
                      />
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.08} className="mt-6 flex flex-col items-center justify-between gap-4 rounded-[26px] border-2 border-dashed border-ink/25 bg-white/35 p-5 backdrop-blur-xl sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-white">
              <Terminal className="h-4 w-4" />
            </span>
            <div>
              <p className="font-display text-base font-bold leading-tight">
                More experiments on GitHub.
              </p>
              <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink/45">
                side quests · practice · commits
              </p>
            </div>
          </div>
          <a
            href={`https://${personalInfo.github}`}
            target="_blank"
            rel="noreferrer"
            className="brut-sm press inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em]"
          >
            <FaGithub className="h-3.5 w-3.5" /> @jaysantoki123
            <Layers className="h-3.5 w-3.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
};
