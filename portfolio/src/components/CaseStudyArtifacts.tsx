import { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Check, GitBranch, LayoutTemplate, Maximize2, Target } from 'lucide-react';
import {
  SARIMA_MODELS,
  type InteractiveWidgetType,
  type LightboxItem,
} from '../data/portfolioData';

const AYAKO_POSTER_ITEM: LightboxItem = {
  src: '/media/case-studies/ayako-ecommerce-poster.png',
  title: 'Ayako Ethnic Bag — E-Commerce Blueprint',
  subtitle: 'Summary, 12 customer + 9 admin features, design system, and Laravel MVC + MySQL architecture',
  tag: 'System Blueprint',
  date: 'July – Dec 2025',
};

const SARIMA_LIGHTBOX_ITEMS: LightboxItem[] = SARIMA_MODELS.map((m, i) => ({
  src: m.src,
  title: m.drugName,
  subtitle: `${m.modelSpec} · MAPE ${m.mape} — ${m.caption}`,
  tag: `Obat ${i + 1}`,
  date: 'Jan – Jun 2026',
}));

/* 1. Welcome Page — 2027 Optimization Strategy Wireframe */
function StrategyPreviewWidget() {
  const [ctrPriority, setCtrPriority] = useState(true);
  const [personalized, setPersonalized] = useState(true);
  const [smartDistribution, setSmartDistribution] = useState(false);

  const modules = [
    {
      id: 'hero-slot',
      label: ctrPriority ? 'High-CTR Featured Slot (Prioritized)' : 'Chronological Lead Slot',
      tag: ctrPriority ? 'CTR-Sorted' : 'Default',
      active: ctrPriority,
      order: ctrPriority ? 1 : 2,
    },
    {
      id: 'for-you',
      label: personalized ? 'Personalized Reader Shelf' : 'Static General Highlights',
      tag: personalized ? 'AI Ranked' : 'Broadcast',
      active: personalized,
      order: personalized ? 2 : 3,
    },
    {
      id: 'distribution',
      label: smartDistribution ? 'Balanced Cross-Channel Carousel' : 'Single-Channel Feed List',
      tag: smartDistribution ? 'Multi-Channel' : 'Siloed',
      active: smartDistribution,
      order: smartDistribution ? 3 : 4,
    },
  ].sort((a, b) => a.order - b.order);

  const enabledCount = [ctrPriority, personalized, smartDistribution].filter(Boolean).length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E4D8CE] pb-3">
        <div>
          <h4 className="font-serif text-2xl text-[#1E1619]">
            2027 Welcome Page Strategy Wireframe
          </h4>
          <p className="mt-0.5 text-xs text-[#54474C]">
            Toggle recommendations to see how page module priority shifts.
          </p>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#85757C]">
          Illustrative Preview
        </span>
      </div>

      {/* Switches */}
      <div className="grid gap-2.5 sm:grid-cols-3">
        {[
          {
            label: 'CTR Prioritization',
            active: ctrPriority,
            toggle: () => setCtrPriority((v) => !v),
            desc: 'Elevate high-intent stories',
          },
          {
            label: 'Personalized Recs',
            active: personalized,
            toggle: () => setPersonalized((v) => !v),
            desc: 'Tailor modules by reader',
          },
          {
            label: 'Content Distribution',
            active: smartDistribution,
            toggle: () => setSmartDistribution((v) => !v),
            desc: 'Balance channel exposure',
          },
        ].map((ctrl) => (
          <button
            key={ctrl.label}
            type="button"
            onClick={ctrl.toggle}
            aria-pressed={ctrl.active}
            className={`rounded-md border p-3 text-left transition-colors ${
              ctrl.active
                ? 'border-[#8C2D4A] bg-[#F3E2E4]/55'
                : 'border-[#E4D8CE] bg-white hover:border-[#C6A9A0]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#1E1619]">{ctrl.label}</span>
              <span
                className={`h-4 w-7 rounded-full p-0.5 transition-colors ${
                  ctrl.active ? 'bg-[#8C2D4A]' : 'bg-[#D6CBC4]'
                }`}
              >
                <span
                  className={`block h-3 w-3 rounded-full bg-white transition-transform ${
                    ctrl.active ? 'translate-x-3' : 'translate-x-0'
                  }`}
                />
              </span>
            </div>
            <p className="mt-1 text-[11px] text-[#54474C]">{ctrl.desc}</p>
          </button>
        ))}
      </div>

      {/* Wireframe board */}
      <div className="rounded-md border border-[#E4D8CE] bg-white p-4">
        <div className="mb-3 flex items-center justify-between border-b border-[#E4D8CE] pb-2.5 text-xs text-[#54474C]">
          <span className="inline-flex items-center gap-2 font-medium text-[#1E1619]">
            <LayoutTemplate className="h-3.5 w-3.5 text-[#8C2D4A]" />
            Module Stack Order
          </span>
          <span className="font-mono text-[10px] text-[#8C2D4A]">
            {enabledCount}/3 active
          </span>
        </div>

        <div className="space-y-2">
          {modules.map((mod, idx) => (
            <motion.div
              key={mod.id}
              layout
              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
              className={`flex items-center justify-between rounded-sm border px-3.5 py-3 ${
                mod.active
                  ? 'border-[#C6A9A0] bg-[#FAF6F2]'
                  : 'border-dashed border-[#D6CBC4] bg-[#FAF6F2]/50 opacity-75'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] text-[#85757C]">
                  0{idx + 1}
                </span>
                <span className="text-xs font-medium text-[#1E1619] sm:text-[13px]">
                  {mod.label}
                </span>
              </div>
              <span
                className={`font-mono text-[9.5px] uppercase tracking-[0.1em] ${
                  mod.active ? 'text-[#2E5D50]' : 'text-[#85757C]'
                }`}
              >
                {mod.tag}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 2. Rekomendit — Channel Evaluation Lens */
function ChannelLensWidget() {
  const [lens, setLens] = useState<'distribution' | 'performance' | 'optimization'>('distribution');

  const data = {
    distribution: {
      title: 'Traffic Distribution',
      subtitle: 'Mapping where XXX K+ affiliate clicks (Jan–Oct 2026) enter Rekomendit',
      items: [
        { label: 'Detikcom Core Channels', note: 'Primary editorial discovery & internal referral surface', score: 90 },
        { label: 'Partner Media Channels', note: 'Secondary cross-media traffic amplification', score: 68 },
        { label: 'Direct & Repeat Touchpoints', note: 'High-intent returning readers exploring recommendations', score: 54 },
      ],
      takeaway: 'Separates high-volume entry channels from under-exposed placements to focus roadmap effort.',
    },
    performance: {
      title: 'Channel Performance',
      subtitle: 'Comparing click efficiency and engagement intent across surfaces',
      items: [
        { label: 'Contextual Article Slots', note: 'Strong alignment between reader intent and product link', score: 86 },
        { label: 'Navigation & Hub Entries', note: 'Broad reach; benefits from sharper visual framing', score: 71 },
        { label: 'Cross-Channel Promos', note: 'Variable click quality requiring creative/copy tuning', score: 59 },
      ],
      takeaway: 'Moves stakeholder reviews from raw click totals to intent-aware channel prioritization.',
    },
    optimization: {
      title: 'Optimization Levers',
      subtitle: 'Product actions derived from the 10-month affiliate audit',
      items: [
        { label: 'Placement Relevance Tuning', note: 'Prioritize best-fit editorial surfaces for top products', score: 92 },
        { label: 'Clearer User Flows', note: 'Reduce friction between reading content and affiliate click', score: 80 },
        { label: 'Reporting Cadence', note: 'Standardize Looker Studio & GA4 views for faster decisions', score: 76 },
      ],
      takeaway: 'Turns performance diagnostics directly into scoped PRDs and stakeholder next steps.',
    },
  }[lens];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E4D8CE] pb-3">
        <div>
          <h4 className="font-serif text-2xl text-[#1E1619]">
            Channel Evaluation Framework
          </h4>
          <p className="mt-0.5 text-xs text-[#54474C]">
            Switch lenses to inspect how the XXX K+ click audit was structured.
          </p>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#2E5D50]">
          Qualitative Model
        </span>
      </div>

      <div className="flex flex-wrap gap-5 border-b border-[#E4D8CE]">
        {[
          { id: 'distribution', label: 'Distribution' },
          { id: 'performance', label: 'Performance' },
          { id: 'optimization', label: 'Optimization' },
        ].map((tab) => {
          const active = lens === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setLens(tab.id as typeof lens)}
              className={`border-b-2 pb-2.5 text-xs font-medium transition-colors ${
                active
                  ? 'border-[#2E5D50] text-[#1E1619]'
                  : 'border-transparent text-[#85757C] hover:text-[#1E1619]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="rounded-md border border-[#E4D8CE] bg-white p-5">
        <div className="mb-1 flex items-center gap-2 text-sm font-semibold text-[#1E1619]">
          <Target className="h-4 w-4 text-[#2E5D50]" />
          <span>{data.title}</span>
        </div>
        <p className="mb-4 text-xs text-[#54474C]">{data.subtitle}</p>

        <div className="space-y-4">
          {data.items.map((item, idx) => (
            <div key={item.label} className="space-y-1">
              <div className="flex items-center justify-between text-xs font-medium text-[#1E1619]">
                <span>{item.label}</span>
                <span className="font-mono text-[10px] text-[#2E5D50]">P0{idx + 1}</span>
              </div>
              <p className="text-[11px] text-[#54474C]">{item.note}</p>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#ECE6DF]">
                <motion.div
                  key={`${lens}-${item.label}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${item.score}%` }}
                  transition={{ duration: 0.55, delay: idx * 0.06 }}
                  className="h-full rounded-full bg-[#2E5D50]"
                />
              </div>
            </div>
          ))}
        </div>

        <p className="mt-5 border-t border-[#E4D8CE] pt-3 text-xs leading-relaxed text-[#54474C]">
          <strong className="text-[#1E1619]">Takeaway:</strong> {data.takeaway}
        </p>
      </div>
    </div>
  );
}

/* 3. Ayako Ethnic Bag — Waterfall SDLC Stepper + Real Blueprint */
function SdlcStepperWidget({
  onOpenLightbox,
}: {
  onOpenLightbox: (items: LightboxItem[], index: number) => void;
}) {
  const [stepIndex, setStepIndex] = useState(0);

  const stages = [
    {
      num: '01',
      title: 'Requirements',
      summary: 'Partnered directly with business owners to replace manual workflows with clear digital goals.',
      deliverables: ['Stakeholder interview notes', 'As-is vs. to-be order workflow', 'Business objective alignment'],
    },
    {
      num: '02',
      title: 'Scope & Roadmap',
      summary: 'Translated owner needs into structured scope boundaries, functional specs, and release timing.',
      deliverables: ['Functional requirements spec', 'System scope matrix', '6-month product roadmap'],
    },
    {
      num: '03',
      title: 'Architecture & UML',
      summary: 'Modeled core e-commerce entities and flows so developers and designers shared one blueprint.',
      deliverables: ['System architecture diagram', 'UML use-case & activity models', 'Data flow definitions'],
    },
    {
      num: '04',
      title: 'UI/UX & Launch',
      summary: 'Planned intuitive storefront experiences and coordinated sprint deliverables through on-time launch.',
      deliverables: ['UI/UX wireframes & planning', 'Sprint milestone tracking', 'On-time production deployment'],
    },
  ];

  const current = stages[stepIndex];

  return (
    <div className="space-y-5">
      <div className="border-b border-[#E4D8CE] pb-3">
        <h4 className="font-serif text-2xl text-[#1E1619]">
          Waterfall SDLC Walkthrough
        </h4>
        <p className="mt-0.5 text-xs text-[#54474C]">
          Step through each phase from owner discovery to on-time deployment.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {stages.map((stage, i) => {
          const active = i === stepIndex;
          return (
            <button
              key={stage.num}
              type="button"
              onClick={() => setStepIndex(i)}
              className={`rounded-md border p-3 text-left transition-colors ${
                active
                  ? 'border-[#8C2D4A] bg-[#F3E2E4]/55'
                  : 'border-[#E4D8CE] bg-white hover:border-[#C6A9A0]'
              }`}
            >
              <span className="font-mono text-[10px] text-[#8C2D4A]">
                {stage.num}
              </span>
              <p className="mt-0.5 text-xs font-semibold text-[#1E1619]">{stage.title}</p>
            </button>
          );
        })}
      </div>

      <motion.div
        key={current.num}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="rounded-md border border-[#E4D8CE] bg-white p-5"
      >
        <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#8C2D4A]">
          <GitBranch className="h-3.5 w-3.5" />
          <span>Phase {current.num} · {current.title}</span>
        </div>
        <p className="mt-2.5 text-sm leading-relaxed text-[#54474C]">{current.summary}</p>
        <ul className="mt-4 divide-y divide-[#E4D8CE]/70 border-t border-[#E4D8CE]">
          {current.deliverables.map((del) => (
            <li
              key={del}
              className="flex items-center gap-2.5 py-2.5 text-xs font-medium text-[#1E1619]"
            >
              <Check className="h-3.5 w-3.5 shrink-0 text-[#8C2D4A]" />
              <span>{del}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Real Project Blueprint & Design System */}
      <div className="space-y-2.5 border-t border-[#E4D8CE] pt-4">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#85757C]">
            Project Blueprint · System Scope &amp; Laravel MVC
          </p>
          <span className="font-mono text-[10px] text-[#8C2D4A]">
            Tap to enlarge
          </span>
        </div>

        <button
          type="button"
          onClick={() => onOpenLightbox([AYAKO_POSTER_ITEM], 0)}
          className="paper-card paper-card-hover group relative block w-full overflow-hidden rounded-md p-2 text-left"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F1E9E2]">
            <img
              src={AYAKO_POSTER_ITEM.src}
              alt={AYAKO_POSTER_ITEM.title}
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="pointer-events-none absolute top-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#E4D8CE] bg-[#FAF6F2]/92 text-[#1E1619] opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
              <Maximize2 className="h-3.5 w-3.5" />
            </span>
          </div>
          <div className="mt-2.5 flex items-center justify-between gap-2 px-1 text-xs">
            <span className="font-medium text-[#1E1619] group-hover:text-[#8C2D4A]">
              Inspect full poster (12 customer + 9 admin features, design system, MVC)
            </span>
            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.1em] text-[#85757C]">
              Fullscreen
            </span>
          </div>
        </button>
      </div>
    </div>
  );
}

/* 4. SARIMA Forecasting — Real Thesis Plots + 5-Stage Pipeline */
function SarimaPipelineWidget({
  onOpenLightbox,
}: {
  onOpenLightbox: (items: LightboxItem[], index: number) => void;
}) {
  const [modelIdx, setModelIdx] = useState(0);
  const [step, setStep] = useState(0);

  const activeModel = SARIMA_MODELS[modelIdx];

  const pipeline = [
    {
      name: 'Extraction',
      detail: 'Consolidated historical clinic dispensing and stock records spanning 40,000+ medical inventory units at Puskesmas Mandiangin.',
    },
    {
      name: 'Cleaning',
      detail: 'Resolved missing values, normalized unit formatting, and structured consistent time-series intervals for reliable modeling.',
    },
    {
      name: 'Stationarity',
      detail: 'Tested temporal stability and seasonal structure to ensure the series met statistical assumptions before fitting SARIMA.',
    },
    {
      name: 'Diagnostics',
      detail: 'Tuned seasonal and autoregressive parameters and inspected residuals to validate model fit and forecast dependability.',
    },
    {
      name: 'Rp10M+ Plan',
      detail: 'Translated statistical forecasts into actionable inventory budgets and procurement schedules for healthcare stakeholders.',
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E4D8CE] pb-3">
        <div>
          <h4 className="font-serif text-2xl text-[#1E1619]">
            Thesis Forecast Plots &amp; Pipeline
          </h4>
          <p className="mt-0.5 text-xs text-[#54474C]">
            Real Python SARIMA outputs across three priority medicines (Jan 2023–Jun 2026).
          </p>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8C2D4A]">
          Actual Thesis Charts
        </span>
      </div>

      {/* Real Model Switcher */}
      <div className="flex flex-wrap gap-2">
        {SARIMA_MODELS.map((model, idx) => {
          const active = idx === modelIdx;
          return (
            <button
              key={model.id}
              type="button"
              onClick={() => setModelIdx(idx)}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? 'border-[#8C2D4A] bg-[#8C2D4A] text-[#FAF6F2]'
                  : 'border-[#E4D8CE] bg-white text-[#54474C] hover:border-[#C6A9A0] hover:text-[#1E1619]'
              }`}
            >
              {model.label}
            </button>
          );
        })}
      </div>

      {/* Actual Matplotlib Forecast Chart */}
      <div className="paper-card rounded-md p-2.5">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1">
          <span className="font-mono text-[10.5px] font-medium text-[#1E1619]">
            {activeModel.modelSpec}
          </span>
          <span className="rounded-sm bg-[#F3E2E4] px-2 py-0.5 font-mono text-[10px] font-medium text-[#8C2D4A]">
            MAPE {activeModel.mape}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onOpenLightbox(SARIMA_LIGHTBOX_ITEMS, modelIdx)}
          className="group relative block w-full overflow-hidden rounded-sm border border-[#E4D8CE] bg-white focus:outline-none focus:ring-2 focus:ring-[#8C2D4A]/40"
          aria-label={`Inspect ${activeModel.drugName} forecast chart fullscreen`}
        >
          <img
            src={activeModel.src}
            alt={activeModel.drugName}
            className="h-auto w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
          />
          <span className="pointer-events-none absolute top-2 right-2 inline-flex items-center gap-1 rounded-sm border border-[#E4D8CE] bg-[#FAF6F2]/95 px-2 py-1 font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#1E1619] opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
            <Maximize2 className="h-3 w-3" />
            Zoom
          </span>
        </button>

        <p className="mt-2 px-1 text-[11.5px] leading-relaxed text-[#54474C]">
          {activeModel.caption}
        </p>
      </div>

      {/* 5-Stage Pipeline Steps */}
      <div className="space-y-3 border-t border-[#E4D8CE] pt-4">
        <div className="flex flex-wrap gap-1.5">
          {pipeline.map((p, idx) => {
            const active = step === idx;
            return (
              <button
                key={p.name}
                type="button"
                onClick={() => setStep(idx)}
                className={`rounded-sm border px-2.5 py-1 font-mono text-[10.5px] transition-colors ${
                  active
                    ? 'border-[#8C2D4A] bg-[#F3E2E4]/70 text-[#1E1619]'
                    : 'border-[#E4D8CE] bg-white text-[#54474C] hover:border-[#C6A9A0]'
                }`}
              >
                0{idx + 1} {p.name}
              </button>
            );
          })}
        </div>

        <div className="rounded-md border border-[#E4D8CE] bg-white px-4 py-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#1E1619]">
            <Activity className="h-3.5 w-3.5 text-[#8C2D4A]" />
            <span>Stage 0{step + 1}: {pipeline[step].name}</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[#54474C]">
            {pipeline[step].detail}
          </p>
        </div>
      </div>
    </div>
  );
}

export function CaseStudyInteractiveArtifact({
  type,
  onOpenLightbox,
}: {
  type: InteractiveWidgetType;
  onOpenLightbox: (items: LightboxItem[], index: number) => void;
}) {
  switch (type) {
    case 'strategy-preview':
      return <StrategyPreviewWidget />;
    case 'channel-lens':
      return <ChannelLensWidget />;
    case 'sdlc-stepper':
      return <SdlcStepperWidget onOpenLightbox={onOpenLightbox} />;
    case 'sarima-pipeline':
      return <SarimaPipelineWidget onOpenLightbox={onOpenLightbox} />;
  }
}
