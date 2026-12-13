import { Award, GraduationCap, Medal, Trophy, MapPin } from "lucide-react";
import { Reveal, SectionLabel } from "./Reveal";
import { achievements, education } from "../data";

export const Extras = () => {
  return (
    <section id="education" className="relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <SectionLabel>05 / proof & credentials</SectionLabel>
            <h2 className="mt-3 font-display text-[13vw] font-extrabold leading-[0.86] tracking-[-0.045em] sm:text-[54px]">
              The <span className="outline-type">receipts.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-ink/60">
            Consistent academics, one trophy, and a hackathon where sleep was optional.
          </p>
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          {/* education */}
          <Reveal>
            <div className="glass sheen h-full rounded-[30px] p-6 sm:p-7">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="brut-sm grid h-10 w-10 place-items-center rounded-[11px] bg-sky">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold leading-none tracking-tight">
                      Education
                    </h3>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/45">
                      computer engineering
                    </p>
                  </div>
                </div>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink/35">
                  03 records
                </span>
              </div>

              <div className="space-y-2.5">
                {education.map((edu, i) => (
                  <div
                    key={edu.degree}
                    className="group relative overflow-hidden rounded-2xl border border-white/75 bg-white/45 p-4 backdrop-blur-xl transition-colors hover:bg-white/70"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-md border-2 border-ink bg-paper font-mono text-[9px]">
                          0{i + 1}
                        </span>
                        <div>
                          <h4 className="font-display text-[15px] font-bold leading-tight tracking-tight sm:text-base">
                            {edu.degree}
                          </h4>
                          <p className="mt-1 flex flex-wrap items-center gap-1.5 text-[12px] text-ink/55">
                            <MapPin className="h-3 w-3" /> {edu.institution}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full border border-ink/15 bg-white/70 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.08em]">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-2.5 inline-block rounded-md bg-ink px-2 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-lime">
                      {edu.grade}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/70 pt-4">
                <span className="tag">RK University</span>
                <span className="tag">Gyanganga Education Zone</span>
                <span className="tag">Rajkot, Gujarat</span>
              </div>
            </div>
          </Reveal>

          {/* achievements */}
          <div className="flex flex-col gap-4">
            <Reveal delay={0.06}>
              <div className="brut relative overflow-hidden rounded-[30px] bg-lime p-6 sm:p-7">
                <div
                  className="absolute inset-0 opacity-[0.12]"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(45deg, #0b0b0f 0, #0b0b0f 1px, transparent 1px, transparent 12px)",
                  }}
                />
                <div className="relative">
                  <div className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-paper">
                      <Trophy className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border-2 border-ink bg-ink px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-lime">
                      {achievements[0].year}
                    </span>
                  </div>
                  <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.18em] text-ink/60">
                    1st place · innovation competition
                  </p>
                  <h3 className="mt-2 font-display text-[27px] font-extrabold leading-[0.95] tracking-tight">
                    TechFusion
                    <br />
                    2025 Winner.
                  </h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-ink/70">
                    {achievements[0].description}
                  </p>
                  <div className="mt-4 flex items-center gap-1.5 border-t border-ink/25 pt-3 font-mono text-[9px] uppercase tracking-[0.1em] text-ink/60">
                    <Medal className="h-3.5 w-3.5" /> {achievements[0].organization}
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="flex-1">
              <div className="glass sheen flex h-full flex-col rounded-[30px] p-6">
                <div className="mb-4 flex items-start justify-between">
                  <span className="brut-sm grid h-10 w-10 place-items-center rounded-[11px] bg-lav">
                    <Award className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40">
                    {achievements[1].year}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold leading-tight tracking-tight">
                  {achievements[1].title}
                </h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-ink/65">
                  {achievements[1].description}
                </p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                  <span className="tag">hackathon</span>
                  <span className="tag">India HQ</span>
                  <span className="tag">team player</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
