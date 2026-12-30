import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Link2, X } from 'lucide-react';
import {
  CASE_STUDIES,
  type CaseStudy,
  type CaseStudyCategory,
  type LightboxItem,
} from '../data/portfolioData';
import { CaseStudyInteractiveArtifact } from './CaseStudyArtifacts';

const CATEGORIES: CaseStudyCategory[] = [
  'All',
  'Product Growth',
  '0→1 Delivery',
  'Data & AI',
];

interface CaseStudiesProps {
  selectedStudy: CaseStudy | null;
  onSelectStudy: (study: CaseStudy | null) => void;
  onOpenLightbox: (items: LightboxItem[], index: number) => void;
  isLightboxOpen: boolean;
}

type DrawerTab = 'brief' | 'artifact' | 'outcomes';

function CaseStudyVisualPlate({ study }: { study: CaseStudy }) {
  if (study.id === 'ayako-ecommerce') {
    return (
      <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden border-b border-[#E4D8CE] bg-[#F1E9E2]">
        <img
          src="/media/case-studies/ayako-ecommerce-poster.png"
          alt="Ayako Ethnic Bag blueprint preview"
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (study.id === 'sarima-forecasting') {
    return (
      <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden border-b border-[#E4D8CE] bg-white p-2.5">
        <img
          src="/media/case-studies/sarima-parasetamol.png"
          alt="SARIMA Parasetamol forecast chart preview"
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className="flex aspect-[16/9] w-full shrink-0 flex-col justify-between border-b border-[#E4D8CE] bg-[#F3ECE5]/80 p-4">
      <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#54474C]">
        <span>Multi-Channel Audit</span>
        <span className="text-[#2E5D50]">XXX K+ Clicks</span>
      </div>
      <div className="space-y-2">
        {[
          { label: 'Core Channels', width: '90%' },
          { label: 'Partner Media', width: '68%' },
          { label: 'Direct Touchpoints', width: '52%' },
        ].map((bar) => (
          <div key={bar.label} className="space-y-1">
            <span className="block font-mono text-[9px] text-[#85757C]">
              {bar.label}
            </span>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E3DAD2]">
              <div
                className="h-full rounded-full bg-[#2E5D50]"
                style={{ width: bar.width }}
              />
            </div>
          </div>
        ))}
      </div>
      <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#85757C]">
        10-Month Scope · Jan–Oct 2026
      </span>
    </div>
  );
}

function CaseStudyDrawer({
  study,
  onClose,
  onSelectStudy,
  onOpenLightbox,
  isLightboxOpen,
}: {
  study: CaseStudy;
  onClose: () => void;
  onSelectStudy: (study: CaseStudy) => void;
  onOpenLightbox: (items: LightboxItem[], index: number) => void;
  isLightboxOpen: boolean;
}) {
  const [tab, setTab] = useState<DrawerTab>('brief');
  const [copiedLink, setCopiedLink] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  const currentIdx = CASE_STUDIES.findIndex((c) => c.id === study.id);
  const prevStudy =
    CASE_STUDIES[(currentIdx - 1 + CASE_STUDIES.length) % CASE_STUDIES.length];
  const nextStudy = CASE_STUDIES[(currentIdx + 1) % CASE_STUDIES.length];

  const handleCopyLink = async () => {
    const shareUrl = `${window.location.origin}/?case=${study.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareUrl;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  useEffect(() => {
    setTab('brief');
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [study.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isLightboxOpen) onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, isLightboxOpen]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="fixed inset-0 z-50 flex justify-end bg-[#1E1619]/45 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
    >
      <motion.aside
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-2xl flex-col border-l border-[#E4D8CE] bg-[#FAF6F2] shadow-2xl"
      >
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E4D8CE] px-6 pt-6 pb-5 sm:px-8">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#8C2D4A]">
              Case Study {study.number} · {study.period}
            </p>
            <h3
              id="dossier-title"
              className="mt-1.5 font-serif text-3xl leading-tight text-[#1E1619] sm:text-4xl"
            >
              {study.title}
            </h3>
            <p className="mt-1 text-xs font-medium text-[#54474C]">
              {study.role} — {study.org}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className="btn-outline-ink inline-flex h-9 items-center gap-1.5 rounded-md px-3 text-xs font-medium"
              aria-label="Copy direct link to this case study"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#2E5D50]" />
                  <span className="hidden sm:inline">Copied</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Copy link</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study drawer"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#E4D8CE] bg-white text-[#1E1619] transition-colors hover:border-[#8C2D4A] hover:text-[#8C2D4A]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Metrics ledger */}
        <div className="grid grid-cols-3 divide-x divide-[#E4D8CE] border-b border-[#E4D8CE] bg-[#F3ECE5]/55 px-6 py-3.5 sm:px-8">
          {study.metrics.map((m) => (
            <div key={m.label} className="px-3 first:pl-0 last:pr-0">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#85757C]">
                {m.label}
              </p>
              <p className="mt-0.5 font-serif text-2xl text-[#1E1619]">{m.value}</p>
            </div>
          ))}
        </div>

        {/* Underline tabs */}
        <div className="flex gap-6 border-b border-[#E4D8CE] px-6 sm:px-8">
          {[
            { id: 'brief', label: 'Brief' },
            { id: 'artifact', label: 'Interactive Lab' },
            { id: 'outcomes', label: 'Outcomes' },
          ].map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as DrawerTab)}
                className={`relative py-3 text-[13px] font-medium transition-colors ${
                  active ? 'text-[#1E1619]' : 'text-[#85757C] hover:text-[#1E1619]'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="drawer-tab-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#8C2D4A]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div ref={bodyRef} className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
          <AnimatePresence mode="wait">
            {tab === 'brief' && (
              <motion.div
                key="brief"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="space-y-6"
              >
                <div className="border-l-2 border-[#8C2D4A] pl-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#85757C]">
                    Summary
                  </p>
                  <p className="mt-1.5 text-sm leading-[1.75] text-[#1E1619]">
                    {study.summary}
                  </p>
                </div>

                <div>
                  <h4 className="font-serif text-xl text-[#1E1619]">
                    Problem &amp; Context
                  </h4>
                  <p className="mt-1.5 text-sm leading-[1.75] text-[#54474C]">
                    {study.challenge}
                  </p>
                </div>

                <div>
                  <h4 className="font-serif text-xl text-[#1E1619]">
                    Approach
                  </h4>
                  <ul className="mt-2.5 divide-y divide-[#E4D8CE]/75 border-t border-[#E4D8CE]">
                    {study.approach.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 py-3 text-sm leading-relaxed text-[#54474C]"
                      >
                        <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#8C2D4A]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {study.artifacts && study.artifacts.length > 0 && (
                  <div className="border-t border-[#E4D8CE] pt-5">
                    <div className="mb-3 flex items-center justify-between">
                      <h4 className="font-serif text-xl text-[#1E1619]">
                        Visual Proof
                      </h4>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#85757C]">
                        Click to enlarge
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {study.artifacts.map((art, idx) => (
                        <button
                          key={art.src}
                          type="button"
                          onClick={() => onOpenLightbox(study.artifacts!, idx)}
                          className="paper-card paper-card-hover group w-40 rounded-sm p-1.5 text-left"
                        >
                          <div className="aspect-[16/10] w-full overflow-hidden bg-[#F1E9E2]">
                            <img
                              src={art.src}
                              alt={art.title}
                              loading="lazy"
                              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                          <p className="mt-1.5 truncate px-0.5 font-mono text-[9.5px] text-[#54474C] group-hover:text-[#8C2D4A]">
                            {art.tag ?? art.title}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {tab === 'artifact' && (
              <motion.div
                key="artifact"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
              >
                <CaseStudyInteractiveArtifact
                  type={study.interactiveType}
                  onOpenLightbox={onOpenLightbox}
                />
              </motion.div>
            )}

            {tab === 'outcomes' && (
              <motion.div
                key="outcomes"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="space-y-6"
              >
                <div>
                  <h4 className="font-serif text-xl text-[#1E1619]">
                    Key Outcomes
                  </h4>
                  <ul className="mt-2.5 divide-y divide-[#E4D8CE] border-t border-[#E4D8CE]">
                    {study.outcomes.map((out) => (
                      <li
                        key={out}
                        className="flex items-start gap-3 py-3 text-sm leading-relaxed text-[#1E1619]"
                      >
                        <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#2E5D50]" />
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-serif text-xl text-[#1E1619]">
                    Deliverables
                  </h4>
                  <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                    {study.deliverables.map((del) => (
                      <div
                        key={del}
                        className="rounded-sm border border-[#E4D8CE] bg-white px-3.5 py-2.5 text-xs font-medium text-[#1E1619]"
                      >
                        {del}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-serif text-xl text-[#1E1619]">
                    Tools &amp; Methods
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {study.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-sm border border-[#E4D8CE] bg-[#F3ECE5] px-2.5 py-1 font-mono text-[11px] text-[#54474C]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sticky Previous / Next dossier footer */}
        <div className="flex items-center justify-between gap-4 border-t border-[#E4D8CE] bg-[#F3ECE5]/75 px-6 py-3.5 sm:px-8">
          <button
            type="button"
            onClick={() => onSelectStudy(prevStudy)}
            className="group flex min-w-0 items-center gap-2 text-left transition-colors hover:text-[#8C2D4A]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-[#85757C] transition-transform group-hover:-translate-x-0.5 group-hover:text-[#8C2D4A]" />
            <div className="min-w-0">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#85757C]">
                Previous · {prevStudy.number}
              </p>
              <p className="truncate text-xs font-medium text-[#1E1619] group-hover:text-[#8C2D4A]">
                {prevStudy.title.split('—')[0].trim()}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectStudy(nextStudy)}
            className="group flex min-w-0 items-center gap-2 text-right transition-colors hover:text-[#8C2D4A]"
          >
            <div className="min-w-0">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#85757C]">
                Next · {nextStudy.number}
              </p>
              <p className="truncate text-xs font-medium text-[#1E1619] group-hover:text-[#8C2D4A]">
                {nextStudy.title.split('—')[0].trim()}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#85757C] transition-transform group-hover:translate-x-0.5 group-hover:text-[#8C2D4A]" />
          </button>
        </div>
      </motion.aside>
    </motion.div>
  );
}

export function CaseStudies({
  selectedStudy,
  onSelectStudy,
  onOpenLightbox,
  isLightboxOpen,
}: CaseStudiesProps) {
  const [filter, setFilter] = useState<CaseStudyCategory>('All');

  const filtered =
    filter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.category === filter);

  const showLead = filter === 'All' && filtered.length > 0;
  const leadStudy = showLead ? filtered[0] : null;
  const gridStudies = showLead ? filtered.slice(1) : filtered;

  return (
    <section id="case-studies" className="px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Header + minimal underline filter bar */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#E4D8CE] pb-5 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#85757C]">
              01 / Selected Work
            </p>
            <h2 className="mt-2 font-serif text-4xl tracking-tight text-[#1E1619] sm:text-5xl">
              Case Studies
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-5"
            role="tablist"
            aria-label="Filter case studies"
          >
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`relative pb-1.5 text-[13px] font-medium transition-colors ${
                    active ? 'text-[#1E1619]' : 'text-[#85757C] hover:text-[#1E1619]'
                  }`}
                >
                  {cat}
                  {active && (
                    <motion.span
                      layoutId="work-filter-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#8C2D4A]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Lead Feature Card */}
        {leadStudy && (
          <motion.button
            layout
            type="button"
            onClick={() => onSelectStudy(leadStudy)}
            className="paper-card paper-card-hover group mb-6 grid w-full grid-cols-1 overflow-hidden rounded-lg text-left lg:grid-cols-12"
          >
            <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.12em]">
                  <span className="text-[#8C2D4A]">Featured · {leadStudy.number}</span>
                  <span className="text-[#C6A9A0]">/</span>
                  <span className="text-[#85757C]">{leadStudy.tag}</span>
                </div>
                <h3 className="mt-4 font-serif text-3xl leading-[1.1] text-[#1E1619] transition-colors group-hover:text-[#8C2D4A] sm:text-4xl">
                  {leadStudy.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-[1.75] text-[#54474C]">
                  {leadStudy.summary}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-[#E4D8CE] pt-5">
                <div className="flex flex-wrap gap-6 sm:gap-8">
                  {leadStudy.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#85757C]">
                        {m.label}
                      </p>
                      <p className="mt-0.5 font-serif text-2xl text-[#1E1619]">
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#8C2D4A] transition-transform duration-200 group-hover:translate-x-1">
                  Open Dossier
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </div>

            {/* Subtle editorial mini wireframe plate */}
            <div className="flex flex-col justify-between border-t border-[#E4D8CE] bg-[#F3ECE5]/65 p-7 sm:p-9 lg:col-span-5 lg:border-t-0 lg:border-l">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#85757C]">
                <span>2027 Optimization Levers</span>
                <span>{leadStudy.period}</span>
              </div>

              <div className="my-6 space-y-2.5">
                {[
                  { num: '01', text: 'CTR-based content prioritization' },
                  { num: '02', text: 'Personalized reader recommendations' },
                  { num: '03', text: 'Improved content distribution' },
                ].map((lever) => (
                  <div
                    key={lever.num}
                    className="flex items-center gap-3 rounded-sm border border-[#E4D8CE] bg-white px-4 py-3 text-xs font-medium text-[#1E1619]"
                  >
                    <span className="font-mono text-[10px] text-[#8C2D4A]">
                      {lever.num}
                    </span>
                    <span>{lever.text}</span>
                  </div>
                ))}
              </div>

              <p className="font-mono text-[10px] text-[#85757C]">
                Artifacts: PRDs · User flows · Figma wireframes · Eng/Data/AI handoff
              </p>
            </div>
          </motion.button>
        )}

        {/* Secondary architectural grid */}
        <motion.div
          layout
          className={`grid gap-6 ${
            gridStudies.length === 1
              ? 'md:grid-cols-1'
              : gridStudies.length === 2
                ? 'md:grid-cols-2'
                : 'md:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {gridStudies.map((study) => (
              <motion.button
                key={study.id}
                layout
                type="button"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28 }}
                onClick={() => onSelectStudy(study)}
                className="paper-card paper-card-hover group flex h-full flex-col justify-between overflow-hidden rounded-lg text-left"
              >
                <CaseStudyVisualPlate study={study} />

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#85757C]">
                      <span className="truncate">{study.tag}</span>
                      <span className="flex shrink-0 items-center gap-2">
                        {study.artifactBadge && (
                          <span className="text-[#8C2D4A]">{study.artifactBadge}</span>
                        )}
                        <span>{study.number}</span>
                      </span>
                    </div>

                    <h3 className="mt-4 font-serif text-[26px] leading-snug text-[#1E1619] transition-colors group-hover:text-[#8C2D4A]">
                      {study.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#54474C]">
                      {study.subtitle}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#E4D8CE] pt-4">
                    <div className="mb-4 grid grid-cols-2 gap-3">
                      {study.metrics.slice(0, 2).map((m) => (
                        <div key={m.label}>
                          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#85757C]">
                            {m.label}
                          </p>
                          <p className="mt-0.5 font-serif text-xl text-[#1E1619]">
                            {m.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs font-medium text-[#8C2D4A]">
                      <span className="font-mono text-[10px] text-[#85757C]">
                        {study.period}
                      </span>
                      <span className="inline-flex items-center gap-1 transition-transform duration-200 group-hover:translate-x-0.5">
                        Inspect
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Slide-over Dossier Drawer */}
      <AnimatePresence>
        {selectedStudy && (
          <CaseStudyDrawer
            study={selectedStudy}
            onClose={() => onSelectStudy(null)}
            onSelectStudy={(next) => onSelectStudy(next)}
            onOpenLightbox={onOpenLightbox}
            isLightboxOpen={isLightboxOpen}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
