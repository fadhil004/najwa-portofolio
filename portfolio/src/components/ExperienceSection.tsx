import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Minus, Plus } from 'lucide-react';
import {
  EDUCATION,
  ORGANIZATIONAL_EXPERIENCE,
  WORK_EXPERIENCE,
  type LightboxItem,
  type TimelineEntry,
} from '../data/portfolioData';

type JourneyTab = 'work' | 'leadership' | 'education';

interface ExperienceSectionProps {
  onOpenLightbox: (items: LightboxItem[], index: number) => void;
}

const TABS: { id: JourneyTab; label: string; data: TimelineEntry[] }[] = [
  { id: 'work', label: 'Work', data: WORK_EXPERIENCE },
  { id: 'leadership', label: 'Leadership', data: ORGANIZATIONAL_EXPERIENCE },
  { id: 'education', label: 'Education', data: EDUCATION },
];

export function ExperienceSection({ onOpenLightbox }: ExperienceSectionProps) {
  const [activeTab, setActiveTab] = useState<JourneyTab>('work');
  const [expandedId, setExpandedId] = useState<string>(WORK_EXPERIENCE[0].id);

  const currentTab = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  const handleTabChange = (tabId: JourneyTab) => {
    setActiveTab(tabId);
    const next = TABS.find((t) => t.id === tabId);
    if (next && next.data[0]) {
      setExpandedId(next.data[0].id);
    }
  };

  return (
    <section
      id="journey"
      className="border-y border-[#E4D8CE] bg-[#F3ECE5]/60 px-4 py-16 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#E4D8CE] pb-5 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#85757C]">
              02 / Curriculum
            </p>
            <h2 className="mt-2 font-serif text-4xl tracking-tight text-[#1E1619] sm:text-5xl">
              Experience
            </h2>
          </div>

          <div
            className="flex gap-6"
            role="tablist"
            aria-label="Experience categories"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleTabChange(tab.id)}
                  className={`relative pb-1.5 text-[13px] font-medium transition-colors ${
                    active ? 'text-[#1E1619]' : 'text-[#85757C] hover:text-[#1E1619]'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <motion.span
                      layoutId="journey-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#8C2D4A]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline Ledger Rows */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="divide-y divide-[#E4D8CE] border-b border-[#E4D8CE]"
          >
            {currentTab.data.map((entry) => {
              const isExpanded = expandedId === entry.id;
              const photoCount = entry.photos?.length ?? 0;

              return (
                <div key={entry.id}>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? '' : entry.id)}
                    aria-expanded={isExpanded}
                    className="group grid w-full grid-cols-1 items-start gap-3 py-6 text-left transition-colors sm:grid-cols-12 sm:items-center sm:gap-6"
                  >
                    {/* Date */}
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#85757C] sm:col-span-3">
                      {entry.period}
                    </p>

                    {/* Role & Org */}
                    <div className="sm:col-span-5">
                      <h3 className="font-serif text-[26px] leading-tight text-[#1E1619] transition-colors group-hover:text-[#8C2D4A]">
                        {entry.role}
                      </h3>
                      <p className="mt-0.5 text-[13px] text-[#54474C]">
                        {entry.organization}
                      </p>
                    </div>

                    {/* Metric note & toggle */}
                    <div className="flex items-center justify-between gap-4 sm:col-span-4 sm:justify-end">
                      <div className="flex flex-wrap items-center gap-2.5 sm:justify-end">
                        <span className="font-mono text-[10.5px] text-[#8C2D4A]">
                          {entry.badge}
                        </span>
                        {photoCount > 0 && (
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#85757C]">
                            <Camera className="h-3 w-3" />
                            {photoCount}
                          </span>
                        )}
                      </div>

                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[#D8C9BF] bg-[#FAF6F2] text-[#1E1619] transition-colors group-hover:border-[#8C2D4A] group-hover:text-[#8C2D4A]">
                        {isExpanded ? (
                          <Minus className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-1 gap-6 pb-8 sm:grid-cols-12 sm:gap-6">
                          <div className="hidden sm:col-span-3 sm:block" />
                          <div className="sm:col-span-9">
                            <ul className="space-y-2.5">
                              {entry.highlights.map((bullet) => (
                                <li
                                  key={bullet}
                                  className="flex items-start gap-3 text-sm leading-[1.72] text-[#54474C]"
                                >
                                  <span className="mt-2.5 h-[1px] w-3 shrink-0 bg-[#8C2D4A]" />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>

                            {/* Matted Contact Sheet */}
                            {entry.photos && entry.photos.length > 0 && (
                              <div className="mt-6 flex flex-wrap gap-3">
                                {entry.photos.map((photo, pIdx) => (
                                  <button
                                    key={photo.src}
                                    type="button"
                                    onClick={() => onOpenLightbox(entry.photos!, pIdx)}
                                    className="paper-card paper-card-hover group w-36 rounded-sm p-1.5 text-left sm:w-40"
                                  >
                                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#F1E9E2]">
                                      <img
                                        src={photo.src}
                                        alt={photo.title}
                                        loading="lazy"
                                        decoding="async"
                                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                      />
                                    </div>
                                    <p className="mt-1.5 truncate px-0.5 font-mono text-[9.5px] text-[#54474C] group-hover:text-[#8C2D4A]">
                                      {photo.tag ?? photo.title}
                                    </p>
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
