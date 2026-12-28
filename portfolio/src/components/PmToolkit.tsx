import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { PM_PHASES, SKILL_CATEGORIES } from '../data/portfolioData';

export function PmToolkit() {
  const [selectedPhaseId, setSelectedPhaseId] = useState<string | null>('discover');

  const selectedPhase = PM_PHASES.find((p) => p.id === selectedPhaseId) ?? null;

  return (
    <section
      id="pm-craft"
      className="border-y border-[#E4D8CE] bg-[#F3ECE5]/55 px-4 py-16 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#E4D8CE] pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#85757C]">
              04 / Process &amp; Tools
            </p>
            <h2 className="mt-2 font-serif text-4xl tracking-tight text-[#1E1619] sm:text-5xl">
              How I Work
            </h2>
          </div>

          {selectedPhaseId && (
            <button
              type="button"
              onClick={() => setSelectedPhaseId(null)}
              className="inline-flex w-fit items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#54474C] underline decoration-[#C6A9A0] underline-offset-4 transition-colors hover:text-[#8C2D4A]"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Show all skills</span>
            </button>
          )}
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: 4 clickable indexed rows */}
          <div className="divide-y divide-[#E4D8CE] border-b border-[#E4D8CE] lg:col-span-5">
            {PM_PHASES.map((phase) => {
              const active = selectedPhaseId === phase.id;
              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => setSelectedPhaseId(active ? null : phase.id)}
                  aria-pressed={active}
                  className={`group flex w-full items-start gap-4 border-l-2 py-5 pl-4 text-left transition-colors ${
                    active
                      ? 'border-[#8C2D4A] bg-white/70'
                      : 'border-transparent hover:border-[#C6A9A0] hover:bg-white/35'
                  }`}
                >
                  <span
                    className={`mt-1 font-mono text-[11px] ${
                      active ? 'text-[#8C2D4A]' : 'text-[#85757C]'
                    }`}
                  >
                    {phase.step}
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl leading-tight text-[#1E1619] group-hover:text-[#8C2D4A]">
                      {phase.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#54474C]">{phase.tagline}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Active Phase Spec + Skills Matrix */}
          <div className="space-y-6 lg:col-span-7">
            <div className="paper-card rounded-lg p-6">
              {selectedPhase ? (
                <>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#8C2D4A]">
                    Phase {selectedPhase.step} · {selectedPhase.title}
                  </p>
                  <p className="mt-2.5 text-sm leading-[1.75] text-[#1E1619]">
                    {selectedPhase.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-[#E4D8CE] pt-4">
                    {selectedPhase.artifacts.map((art) => (
                      <span
                        key={art}
                        className="rounded-sm border border-[#E4D8CE] bg-[#FAF6F2] px-2.5 py-1 font-mono text-[10.5px] text-[#54474C]"
                      >
                        {art}
                      </span>
                    ))}
                  </div>
                </>
              ) : (
                <p className="text-sm leading-relaxed text-[#54474C]">
                  Select any phase on the left to highlight the matching skills, tools, and artifacts used at that stage of product delivery.
                </p>
              )}
            </div>

            {/* 4-Category Skills Index */}
            <div className="grid gap-5 sm:grid-cols-2">
              {SKILL_CATEGORIES.map((category) => (
                <div
                  key={category.id}
                  className="border-t border-[#E4D8CE] pt-3.5"
                >
                  <h3 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#85757C]">
                    {category.label}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {category.items.map((skill) => {
                      const matched =
                        !selectedPhase ||
                        selectedPhase.matchedSkills.includes(skill);
                      return (
                        <span
                          key={skill}
                          className={`rounded-sm border px-2.5 py-1 text-xs transition-all duration-200 ${
                            matched && selectedPhase
                              ? 'border-[#8C2D4A]/45 bg-[#F3E2E4]/75 font-medium text-[#1E1619]'
                              : matched
                                ? 'border-[#E4D8CE] bg-white text-[#1E1619]'
                                : 'border-[#E4D8CE]/60 bg-transparent text-[#9B8D92] opacity-55'
                          }`}
                        >
                          {skill}
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
