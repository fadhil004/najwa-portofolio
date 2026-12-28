import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { track } from '@vercel/analytics';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATE_VAULT,
  CERTIFICATIONS,
  type CertificateCategory,
  type LightboxItem,
} from '../data/portfolioData';

const VAULT_CATEGORIES: CertificateCategory[] = [
  'All',
  'Credentials',
  'Awards',
  'Leadership',
  'Competitions',
];

interface AchievementsSectionProps {
  onOpenLightbox: (items: LightboxItem[], index: number) => void;
}

const LETIN_PHOTO: LightboxItem = {
  src: '/media/photos/letin-awards.jpg',
  title: 'Best Paper & Silver Medal — LETIN 5',
  subtitle: 'National Essay Competition LETIN 5 · Universitas Bung Hatta, Padang',
  tag: 'National Award',
  date: 'June 2025',
};

export function AchievementsSection({ onOpenLightbox }: AchievementsSectionProps) {
  const [vaultFilter, setVaultFilter] = useState<CertificateCategory>('All');
  const [showAllVault, setShowAllVault] = useState(false);

  const filteredVault =
    vaultFilter === 'All'
      ? CERTIFICATE_VAULT
      : CERTIFICATE_VAULT.filter((c) => c.category === vaultFilter);

  const visibleVault =
    vaultFilter === 'All' && !showAllVault
      ? filteredVault.slice(0, 8)
      : filteredVault;

  const vaultAsLightbox: LightboxItem[] = filteredVault.map((c) => ({
    src: c.src,
    title: c.title,
    subtitle: c.issuer,
    tag: c.category,
    date: c.date,
    downloadUrl: c.downloadUrl,
  }));

  return (
    <section id="honors" className="px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#E4D8CE] pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#85757C]">
              05 / Recognition
            </p>
            <h2 className="mt-2 font-serif text-4xl tracking-tight text-[#1E1619] sm:text-5xl">
              Honors &amp; Certificate Archive
            </h2>
          </div>
          <p className="font-mono text-[11px] text-[#85757C]">
            {ACHIEVEMENTS.length} awards · {CERTIFICATE_VAULT.length} documents
          </p>
        </div>

        {/* Top split: LETIN print + Honors & Core Certifications ledgers */}
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => onOpenLightbox([LETIN_PHOTO], 0)}
              className="paper-card paper-card-hover group block w-full rounded-sm p-2.5 pb-4 text-left"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#F1E9E2]">
                <img
                  src={LETIN_PHOTO.src}
                  alt={LETIN_PHOTO.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[center_58%] transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3 px-1">
                <p className="font-serif text-xl text-[#1E1619] group-hover:text-[#8C2D4A]">
                  Best Paper &amp; Silver Medal
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#85757C]">
                  LETIN 5 · Padang, June 2025
                </p>
              </div>
            </button>
          </div>

          <div className="space-y-10 lg:col-span-8">
            {/* Honors ledger */}
            <div>
              <h3 className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#8C2D4A]">
                Awards &amp; Scholarship
              </h3>
              <div className="mt-3 divide-y divide-[#E4D8CE] border-y border-[#E4D8CE]">
                {ACHIEVEMENTS.map((item) => {
                  const clickable = Boolean(item.certSrc);
                  return (
                    <div
                      key={item.id}
                      onClick={
                        clickable
                          ? () =>
                              onOpenLightbox(
                                [
                                  {
                                    src: item.certSrc!,
                                    title: `${item.title} — ${item.event}`,
                                    subtitle: 'Award Certificate',
                                    tag: 'Award',
                                    date: item.date,
                                  },
                                ],
                                0
                              )
                          : undefined
                      }
                      className={`grid grid-cols-1 items-baseline gap-1 py-3.5 sm:grid-cols-12 sm:gap-4 ${
                        clickable
                          ? 'group cursor-pointer transition-colors hover:bg-[#F3ECE5]/55'
                          : ''
                      }`}
                    >
                      <p className="font-serif text-xl text-[#1E1619] group-hover:text-[#8C2D4A] sm:col-span-4">
                        {item.title}
                      </p>
                      <p className="text-[13px] text-[#54474C] sm:col-span-6">
                        {item.event}
                      </p>
                      <p className="flex items-center gap-1.5 font-mono text-[10.5px] text-[#85757C] sm:col-span-2 sm:justify-end">
                        <span>{item.date}</span>
                        {clickable && <ArrowUpRight className="h-3.5 w-3.5 text-[#8C2D4A]" />}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Core certifications ledger */}
            <div>
              <h3 className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#2E5D50]">
                Featured Certifications
              </h3>
              <div className="mt-3 divide-y divide-[#E4D8CE] border-y border-[#E4D8CE]">
                {CERTIFICATIONS.map((cert) => {
                  const clickable = Boolean(cert.certSrc);
                  return (
                    <div
                      key={cert.id}
                      onClick={
                        clickable
                          ? () =>
                              onOpenLightbox(
                                [
                                  {
                                    src: cert.certSrc!,
                                    title: cert.title,
                                    subtitle: cert.issuer,
                                    tag: cert.code,
                                    date: cert.year,
                                    downloadUrl: cert.downloadUrl,
                                  },
                                ],
                                0
                              )
                          : undefined
                      }
                      className={`grid grid-cols-1 items-baseline gap-1 py-3.5 sm:grid-cols-12 sm:gap-4 ${
                        clickable
                          ? 'group cursor-pointer transition-colors hover:bg-[#F3ECE5]/55'
                          : ''
                      }`}
                    >
                      <p className="font-serif text-xl text-[#1E1619] group-hover:text-[#8C2D4A] sm:col-span-5">
                        {cert.title}
                      </p>
                      <p className="text-[13px] text-[#54474C] sm:col-span-5">
                        {cert.issuer}
                        {clickable && (
                          <span className="ml-2 font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#8C2D4A]">
                            View
                          </span>
                        )}
                      </p>
                      <p className="font-mono text-[10.5px] text-[#85757C] sm:col-span-2 sm:text-right">
                        {cert.year}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Certificate Archive (18 Unique Documents) */}
        <div className="mt-16 border-t border-[#E4D8CE] pt-12">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#85757C]">
                Complete Archive · {CERTIFICATE_VAULT.length} Documents
              </p>
              <h3 className="mt-1.5 font-serif text-3xl text-[#1E1619]">
                Certificate Vault
              </h3>
            </div>

            <div
              className="flex flex-wrap gap-5 border-b border-[#E4D8CE] pb-2 lg:border-b-0 lg:pb-0"
              role="tablist"
              aria-label="Filter certificates by category"
            >
              {VAULT_CATEGORIES.map((cat) => {
                const count =
                  cat === 'All'
                    ? CERTIFICATE_VAULT.length
                    : CERTIFICATE_VAULT.filter((c) => c.category === cat).length;
                const active = vaultFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setVaultFilter(cat)}
                    className={`relative pb-1.5 text-[13px] font-medium transition-colors ${
                      active ? 'text-[#1E1619]' : 'text-[#85757C] hover:text-[#1E1619]'
                    }`}
                  >
                    {cat}{' '}
                    <span className="font-mono text-[10px] text-[#85757C]">
                      {count}
                    </span>
                    {active && (
                      <motion.span
                        layoutId="vault-underline"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#8C2D4A]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            layout
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {visibleVault.map((cert, idx) => (
                <motion.button
                  key={cert.id}
                  layout
                  type="button"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.24 }}
                  onClick={() => {
                    track('certificate_view', { title: cert.title });
                    onOpenLightbox(vaultAsLightbox, idx);
                  }}
                  className="paper-card paper-card-hover group flex flex-col overflow-hidden rounded-md text-left"
                >
                  <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden border-b border-[#E4D8CE] bg-[#F1E9E2]">
                    <img
                      src={cert.src}
                      alt={cert.title}
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                        cert.orientation === 'portrait'
                          ? 'object-[center_20%]'
                          : 'object-center'
                      }`}
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-2 p-3.5">
                    <div>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#85757C]">
                        {cert.category} · {cert.date}
                      </p>
                      <h4 className="mt-1 line-clamp-2 text-[13px] font-semibold leading-snug text-[#1E1619] group-hover:text-[#8C2D4A]">
                        {cert.title}
                      </h4>
                    </div>
                    <p className="truncate text-[11px] text-[#54474C]">
                      {cert.issuer}
                    </p>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>

          {vaultFilter === 'All' && filteredVault.length > 8 && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllVault((prev) => !prev)}
                className="btn-outline-ink inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-[13px] font-medium"
              >
                {showAllVault ? (
                  <>
                    <span>Show fewer</span>
                    <ChevronUp className="h-4 w-4" />
                  </>
                ) : (
                  <>
                    <span>Show all {CERTIFICATE_VAULT.length} certificates</span>
                    <ChevronDown className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
