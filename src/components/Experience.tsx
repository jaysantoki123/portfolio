import { ArrowUpRight, Briefcase, MapPin, Zap, ShieldCheck, GitBranch } from "lucide-react";
import { Reveal, SectionLabel } from "./Reveal";
import { experience, personalInfo } from "../data";

const principles = [
  {
    icon: Zap,
    title: "Build the useful bit first",
    body: "Small, working increments over big-bang rewrites. Then iterate with feedback.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by default",
    body: "JWT, RBAC, rate limits and server-side validation are part of the feature, not an afterthought.",
  },
  {
    icon: GitBranch,
    title: "Readable beats clever",
    body: "Clear naming, reusable components and APIs a teammate can pick up without a call.",
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <SectionLabel>03 / experience</SectionLabel>
            <h2 className="mt-3 font-display text-[13vw] font-extrabold leading-[0.86] tracking-[-0.045em] sm:text-[54px] lg:text-[58px]">
              Where I've
              <br />
              <span className="relative inline-block">
                <span className="absolute inset-x-0 bottom-[10%] top-[18%] -z-10 -rotate-[1deg] bg-sky" />
                worked.
              </span>
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink/65">
              Real teams, real deadlines. I like being the person who can take a feature from
              database schema to the last pixel.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-8">
            <div className="glass rounded-[24px] p-5">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink/50">
                  currently
                </p>
                <span className="pulse-dot h-2 w-2 rounded-full bg-ink" />
              </div>
              <p className="mt-2 font-display text-xl font-bold leading-tight tracking-tight">
                Open to full-stack roles & ambitious teams
              </p>
              <a
                href={`mailto:${personalInfo.email}`}
                className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] underline decoration-2 underline-offset-4 hover:text-tangerine"
              >
                {personalInfo.email} <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="relative">
          <div className="absolute bottom-4 left-[19px] top-4 w-px bg-ink/15" />
          <div className="space-y-4">
            {experience.map((exp, index) => (
              <Reveal key={exp.role} delay={index * 0.08} className="relative pl-12">
                <span className="brut-sm absolute left-0 top-5 grid h-10 w-10 place-items-center rounded-full bg-lime">
                  <Briefcase className="h-4 w-4" />
                </span>

                <article className="glass sheen relative overflow-hidden rounded-[26px] p-6">
                  <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="tag !bg-ink !text-paper !border-ink">
                        <span className="h-1.5 w-1.5 rounded-full bg-lime" /> internship
                      </span>
                      <h3 className="mt-3 font-display text-2xl font-extrabold leading-none tracking-tight sm:text-[28px]">
                        {exp.role}
                      </h3>
                      <p className="mt-2 font-medium text-ink/70">
                        {exp.company} <span className="text-ink/30">/</span>{" "}
                        <span className="text-ink/50">{exp.location}</span>
                      </p>
                    </div>
                    <span className="brut-sm rounded-full bg-white px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em]">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="space-y-2.5">
                    {exp.description.map((point) => (
                      <li key={point} className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink/75">
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-sm bg-ink" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-white/70 pt-4">
                    <span className="mr-1 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40">
                      stack
                    </span>
                    {exp.technologies.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}

            <Reveal delay={0.12} className="relative pl-12">
              <span className="brut-sm absolute left-0 top-5 grid h-10 w-10 place-items-center rounded-full bg-sky">
                <MapPin className="h-4 w-4" />
              </span>
              <div className="glass rounded-[26px] border-dashed p-6">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink/45">
                  what I bring
                </p>
                <p className="mt-2 font-display text-xl font-bold leading-snug tracking-tight">
                  Strong fundamentals, honest communication, zero drama.
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-ink/60">
                  Diploma in Computer Engineering (9.09 CGPA) → B.Tech CE (8.86 CGPA). Currently
                  building with Java and Spring Boot in public.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.16} className="mt-4">
            <div className="brut relative overflow-hidden rounded-[26px] bg-ink p-6 text-paper">
              <div className="mb-5 flex items-center justify-between">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-paper/45">
                  how i work
                </p>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-lime">
                  3 rules
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {principles.map(({ icon: Icon, title, body }, i) => (
                  <div key={title}>
                    <div className="mb-2 flex items-center gap-2">
                      <Icon className="h-4 w-4 text-lime" />
                      <span className="font-mono text-[9px] text-paper/35">0{i + 1}</span>
                    </div>
                    <h4 className="font-display text-[15px] font-bold leading-tight tracking-tight">
                      {title}
                    </h4>
                    <p className="mt-1.5 text-[11.5px] leading-relaxed text-paper/55">{body}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
