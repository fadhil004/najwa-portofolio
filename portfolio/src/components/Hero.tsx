import { motion } from 'framer-motion';
import { track } from '@vercel/analytics';
import { ArrowDownRight, Download, ExternalLink } from 'lucide-react';
import { PROFILE, type LightboxItem } from '../data/portfolioData';
import {
  HeroBackgroundDoodles,
  PeekingDeskCat,
  WashiTape,
} from './HeroPlayfulAccents';

interface HeroProps {
  onOpenLightbox: (items: LightboxItem[], index: number) => void;
}

const HERO_PHOTOS: LightboxItem[] = [
  {
    src: '/media/photos/najwa-detikcom-portrait.jpg',
    title: 'Najwa Sabila Satari — Detikcom',
    subtitle: 'Associate Product Manager · Maganghub Kemnaker Batch 2, Jakarta',
    tag: 'Portrait',
    date: '2026',
  },
  {
    src: '/media/photos/najwa-detikcom-badge.jpg',
    title: 'Associate Product Manager Pass',
    subtitle: 'Transmedia / Detikcom · Maganghub Kemnaker Batch 2',
    tag: 'ID Pass',
    date: 'Sept 2026',
  },
];

export function Hero({ onOpenLightbox }: HeroProps) {
  return (
    <section
      id="about"
      className="relative overflow-x-clip px-4 pt-12 pb-16 sm:px-6 md:pt-16 md:pb-20 lg:pt-20 lg:pb-24"
    >
      <HeroBackgroundDoodles />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left editorial column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#85757C]">
            {PROFILE.role} · {PROFILE.location}
          </p>

          <h1 className="mt-4 font-serif text-[52px] leading-[0.98] font-normal tracking-[-0.015em] text-[#1E1619] sm:text-7xl lg:text-[82px]">
            Najwa Sabila
            <br />
            Satari
          </h1>

          <p className="mt-4 font-serif text-2xl italic leading-snug text-[#8C2D4A] sm:text-[30px]">
            Product analytics, PRDs, and digital growth at{' '}
            <span className="relative inline-block whitespace-nowrap">
              Detikcom.
              <svg
                viewBox="0 0 130 12"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 left-0 h-2.5 w-full overflow-visible"
              >
                <motion.path
                  d="M2 8 C32 3, 78 2, 128 6"
                  stroke="#D49DA9"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
            </span>
          </p>

          <p className="mt-6 max-w-xl text-[15px] leading-[1.78] text-[#54474C] sm:text-base">
            I graduated in Computer Science from Universitas Riau with a 3.95 GPA.
            Today I work on Welcome Page optimization (XX M+ page views) and
            Rekomendit affiliate analysis (XXX K+ clicks), turning performance data
            and business goals into structured PRDs, user flows, and Figma
            wireframes for Engineering, Data, and AI teams.
          </p>

          {/* Streamlined Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#case-studies"
              className="btn-claret inline-flex h-[44px] items-center gap-2 rounded-md px-5 text-[13px] font-medium"
            >
              <span>Read Case Studies</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <div className="inline-flex items-center gap-2">
              <a
                href={PROFILE.cvPath}
                target="_blank"
                rel="noreferrer"
                onClick={() => track('cv_view', { location: 'hero' })}
                className="btn-outline-ink inline-flex h-[44px] items-center gap-2 rounded-md px-5 text-[13px] font-medium"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>View CV</span>
              </a>
              <a
                href={PROFILE.cvPath}
                download="Najwa-Sabila-Satari-CV.pdf"
                onClick={() => track('cv_download', { location: 'hero' })}
                aria-label="Download CV PDF"
                title="Download CV PDF"
                className="btn-outline-ink inline-flex h-[44px] w-[44px] items-center justify-center rounded-md"
              >
                <Download className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Crisp factual ledger */}
          <dl className="mt-12 grid max-w-xl grid-cols-1 gap-4 border-t border-[#E4D8CE] pt-6 sm:grid-cols-3 sm:gap-6">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#85757C]">
                Current Role
              </dt>
              <dd className="mt-1 text-[13px] font-medium text-[#1E1619]">
                Detikcom (Maganghub)
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#85757C]">
                Education
              </dt>
              <dd className="mt-1 text-[13px] font-medium text-[#1E1619]">
                B.S. Computer Science, 3.95
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#85757C]">
                Focus
              </dt>
              <dd className="mt-1 text-[13px] font-medium text-[#1E1619]">
                Analytics · PRDs · AI &amp; Data
              </dd>
            </div>
          </dl>
        </motion.div>

        {/* Right matted gallery portrait */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-6 w-full max-w-[400px] lg:col-span-5 lg:mt-0 lg:max-w-none"
        >
          <div className="paper-card relative rounded-sm p-3 pb-4">
            <WashiTape />
            <PeekingDeskCat />

            <button
              type="button"
              onClick={() => onOpenLightbox(HERO_PHOTOS, 0)}
              className="group relative block aspect-[4/5] w-full overflow-hidden bg-[#F1E9E2] focus:outline-none focus:ring-2 focus:ring-[#8C2D4A]/40"
              aria-label="Open full portrait of Najwa Sabila Satari at Detikcom"
            >
              <img
                src={HERO_PHOTOS[0].src}
                alt="Najwa Sabila Satari at Detikcom HQ, Jakarta"
                className="h-full w-full object-cover object-[center_20%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </button>

            <div className="mt-3 flex items-center justify-between px-1 font-mono text-[10.5px] text-[#85757C]">
              <span>Detikcom HQ, Jakarta — 2026</span>
              <span className="uppercase tracking-[0.12em]">Fig. 01</span>
            </div>
          </div>

          {/* Tucked static Polaroid ID pass (physical paper accent on desktop) */}
          <button
            type="button"
            onClick={() => onOpenLightbox(HERO_PHOTOS, 1)}
            className="paper-card group absolute -bottom-6 -left-5 hidden w-28 rotate-[-3deg] rounded-sm p-1.5 pb-2.5 text-left transition-transform duration-300 hover:rotate-0 hover:scale-105 sm:block lg:-left-10"
            aria-label="Inspect Detikcom Associate Product Manager ID badge"
          >
            <div className="aspect-[3/4] w-full overflow-hidden bg-[#F1E9E2]">
              <img
                src={HERO_PHOTOS[1].src}
                alt="Detikcom APM ID pass"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <p className="mt-1.5 text-center font-mono text-[9px] uppercase tracking-[0.1em] text-[#54474C] group-hover:text-[#8C2D4A]">
              APM Pass
            </p>
          </button>

          {/* Compact mobile-only APM Pass strip */}
          <button
            type="button"
            onClick={() => onOpenLightbox(HERO_PHOTOS, 1)}
            className="paper-card mt-3 flex w-full items-center gap-3 rounded-sm p-2 text-left sm:hidden"
            aria-label="Inspect Detikcom Associate Product Manager ID badge"
          >
            <div className="h-12 w-10 shrink-0 overflow-hidden bg-[#F1E9E2]">
              <img
                src={HERO_PHOTOS[1].src}
                alt="Detikcom APM ID pass"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-[#1E1619]">
                Detikcom APM Pass
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#85757C]">
                Tap to inspect
              </p>
            </div>
            <ExternalLink className="mr-1 h-3.5 w-3.5 shrink-0 text-[#85757C]" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
