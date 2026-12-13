import { ArrowUpRight, Brain, Code2, Database, GraduationCap, Layout, Mail, Server, Shield, Wrench } from "lucide-react";
import { Reveal, SectionLabel } from "./Reveal";
import { personalInfo, skills } from "../data";

const chips = (list: string[]) => (
  <div className="flex flex-wrap gap-1.5">
    {list.map((item) => (
      <span key={item} className="tag">
        {item}
      </span>
    ))}
  </div>
);

const SkillCard = ({
  title,
  icon: Icon,
  items,
  tone,
  note,
}: {
  title: string;
  icon: typeof Layout;
  items: string[];
  tone: string;
  note: string;
}) => (
  <div className="glass glass-hover sheen group h-full rounded-[26px] p-5">
    <div className="mb-4 flex items-start justify-between">
      <span className={`brut-sm grid h-9 w-9 place-items-center rounded-[10px] ${tone}`}>
        <Icon className="h-4 w-4" />
      </span>
      <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink/35">
        {String(items.length).padStart(2, "0")}
      </span>
    </div>
    <h3 className="font-display text-lg font-bold leading-none tracking-tight">{title}</h3>
    <p className="mb-3 mt-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink/45">
      {note}
    </p>
    {chips(items)}
  </div>
);

export const BentoGrid = () => {
  return (
    <section id="toolkit" className="relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-10 flex flex-col justify-between gap-5 sm:mb-12 sm:flex-row sm:items-end">
          <div>
            <SectionLabel>02 / capabilities</SectionLabel>
            <h2 className="mt-3 max-w-lg font-display text-[13vw] font-extrabold leading-[0.86] tracking-[-0.045em] sm:text-[52px]">
              The toolkit,
              <br />
              <span className="outline-type">stacked.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-ink/60">
            A pragmatic mix of frontend craft and backend fundamentals — chosen to build
            reliable products, not just demos.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {/* ABOUT */}
          <Reveal className="sm:col-span-2 lg:col-span-4 lg:row-span-2">
            <div className="glass sheen relative h-full overflow-hidden rounded-[30px] p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between">
                <span className="tag !bg-ink !text-paper !border-ink">
                  <span className="h-1.5 w-1.5 rounded-full bg-lime" /> about me
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/35">
                  01 / about
                </span>
              </div>
              <h3 className="max-w-md font-display text-3xl font-extrabold leading-[0.95] tracking-[-0.035em] sm:text-[40px]">
                Full-stack,
                <br />
                <span className="bg-lime px-1.5">end to end.</span>
              </h3>
              <p className="mt-5 max-w-xl text-[14.5px] leading-relaxed text-ink/70">
                {personalInfo.summary}
              </p>

              <div className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-4">
                {[
                  { k: "04", v: "PROJECTS BUILT" },
                  { k: "01", v: "LIVE WEBSITE" },
                  { k: "1st", v: "TECHFUSION '25" },
                  { k: "06", v: "MONTHS REACT INTERNSHIP" },
                ].map((s) => (
                  <div key={s.v} className="bg-white/55 p-3.5 backdrop-blur-xl">
                    <p className="font-display text-2xl font-extrabold leading-none tracking-tight">
                      {s.k}
                    </p>
                    <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.12em] text-ink/50">
                      {s.v}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink/50">
                <span className="flex items-center gap-1.5">
                  <GraduationCap className="h-3.5 w-3.5" /> B.Tech CE · RK University
                </span>
                <span className="flex items-center gap-1.5">
                  <Shield className="h-3.5 w-3.5" /> security-minded
                </span>
              </div>
            </div>
          </Reveal>

          {/* CGPA brutalist card */}
          <Reveal delay={0.06} className="lg:col-span-2">
            <div className="brut relative h-full overflow-hidden rounded-[26px] bg-lime p-6">
              <div
                className="absolute inset-0 opacity-[0.13]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(45deg, #0b0b0f 0, #0b0b0f 1px, transparent 1px, transparent 11px)",
                }}
              />
              <div className="relative flex h-full flex-col justify-between">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink/60">
                    academic record
                  </span>
                  <GraduationCap className="h-4 w-4" />
                </div>
                <div className="py-5">
                  <p className="font-display text-[64px] font-extrabold leading-[0.8] tracking-[-0.06em]">
                    8.86
                  </p>
                  <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/60">
                    cgpa · semester 5
                  </p>
                </div>
                <div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <span
                        key={n}
                        className={`h-2.5 flex-1 rounded-sm border border-ink/30 ${
                          n <= 5 ? "bg-ink" : "bg-white/40"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-2 font-mono text-[8.5px] uppercase tracking-[0.12em] text-ink/55">
                    5 of 8 semesters · diploma 9.09
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Currently learning */}
          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="glass-dark relative h-full overflow-hidden rounded-[26px] p-6 text-paper">
              <div className="mb-5 flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-paper/50">
                  currently learning
                </span>
                <span className="h-2 w-2 rounded-full bg-lime" />
              </div>
              <div className="space-y-3">
                {["Java", "Spring Boot", "System Design"].map((name) => (
                  <div
                    key={name}
                    className="flex items-center justify-between border-b border-white/10 pb-2.5 font-mono text-[10px] uppercase tracking-[0.1em] last:border-b-0 last:pb-0"
                  >
                    <span>{name}</span>
                    <span className="text-lime">IN PROGRESS</span>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-[11px] leading-relaxed text-paper/55">
                Growing toward backend engineering & application security.
              </p>
            </div>
          </Reveal>

          {/* Skills */}
          <Reveal delay={0.04} className="sm:col-span-1 lg:col-span-2">
            <SkillCard
              title="Frontend"
              icon={Layout}
              items={skills.frontend}
              tone="bg-sky"
              note="interfaces that feel easy"
            />
          </Reveal>
          <Reveal delay={0.08} className="sm:col-span-1 lg:col-span-2">
            <SkillCard
              title="Backend"
              icon={Server}
              items={skills.backend}
              tone="bg-blush"
              note="APIs, auth & business logic"
            />
          </Reveal>
          <Reveal delay={0.12} className="sm:col-span-1 lg:col-span-2">
            <SkillCard
              title="Data"
              icon={Database}
              items={skills.database}
              tone="bg-lav"
              note="relational modelling"
            />
          </Reveal>

          {/* Tools */}
          <Reveal delay={0.1} className="sm:col-span-1 lg:col-span-2">
            <div className="glass sheen h-full rounded-[26px] p-5">
              <div className="mb-4 flex items-start justify-between">
                <span className="brut-sm grid h-9 w-9 place-items-center rounded-[10px] bg-white">
                  <Wrench className="h-4 w-4" />
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink/35">
                  daily
                </span>
              </div>
              <h3 className="font-display text-lg font-bold leading-none tracking-tight">
                Tools & workflow
              </h3>
              <p className="mb-3 mt-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink/45">
                version, test, build
              </p>
              <div className="space-y-1.5">
                {skills.tools.map((tool, i) => (
                  <div
                    key={tool}
                    className="flex items-center justify-between rounded-lg border border-white/70 bg-white/45 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] backdrop-blur-xl"
                  >
                    <span>{tool}</span>
                    <span className="text-ink/35">0{i + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Core concepts */}
          <Reveal delay={0.04} className="sm:col-span-2 lg:col-span-4">
            <div className="brut relative h-full overflow-hidden rounded-[26px] bg-ink p-6 text-paper">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-lime/10 blur-2xl" />
              <div className="relative mb-5 flex items-start justify-between">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-paper/45">
                    applied in projects
                  </p>
                  <h3 className="mt-2 flex items-center gap-2.5 font-display text-2xl font-bold tracking-tight">
                    <Brain className="h-5 w-5 text-lime" /> Core concepts
                  </h3>
                </div>
                <Code2 className="h-4 w-4 text-paper/35" />
              </div>
              <div className="relative flex flex-wrap gap-1.5">
                {skills.concepts.map((concept, i) => (
                  <span
                    key={concept}
                    className={`rounded-full border px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.08em] ${
                      i === 0 || i === 1
                        ? "border-lime bg-lime text-ink"
                        : "border-white/15 bg-white/5 text-paper/80"
                    }`}
                  >
                    {concept}
                  </span>
                ))}
              </div>
              <p className="relative mt-5 border-t border-white/10 pt-4 font-mono text-[9px] uppercase tracking-[0.1em] text-paper/40">
                languages: Java · JavaScript ES6+ · PHP
              </p>
            </div>
          </Reveal>

          {/* Languages + CTA */}
          <Reveal delay={0.14} className="sm:col-span-1 lg:col-span-3">
            <div className="glass h-full rounded-[26px] p-5">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink/45">
                spoken languages
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {["English", "Hindi", "Gujarati"].map((l) => (
                  <span key={l} className="brut-sm rounded-full bg-white/70 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.06em]">
                    {l}
                  </span>
                ))}
              </div>
              <div className="hairline my-4" />
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink/45">
                good to know
              </p>
              <ul className="mt-2 space-y-1.5 text-[12px] leading-snug text-ink/70">
                <li>· Detail-obsessed, deadline-friendly.</li>
                <li>· Comfortable owning front + back.</li>
                <li>· Learns fast, documents clearly.</li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.18} className="sm:col-span-1 lg:col-span-3">
            <a
              href={`mailto:${personalInfo.email}`}
              className="brut press group flex h-full flex-col justify-between rounded-[26px] bg-tangerine p-5 text-paper"
            >
              <div className="flex items-start justify-between">
                <span className="grid h-9 w-9 place-items-center rounded-[10px] border-2 border-ink bg-paper text-ink">
                  <Mail className="h-4 w-4" />
                </span>
                <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
              </div>
              <div className="mt-8">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-paper/75">
                  open to opportunities
                </p>
                <p className="mt-1.5 font-display text-[26px] font-extrabold leading-[0.95] tracking-tight">
                  Need someone
                  <br />
                  who builds?
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-paper px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-ink">
                  let's talk
                </span>
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
