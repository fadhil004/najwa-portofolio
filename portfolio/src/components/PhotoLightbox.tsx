import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Download, X } from 'lucide-react';
import type { LightboxItem } from '../data/portfolioData';

export interface LightboxState {
  items: LightboxItem[];
  index: number;
}

interface PhotoLightboxProps {
  state: LightboxState | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function PhotoLightbox({
  state,
  onClose,
  onNavigate,
}: PhotoLightboxProps) {
  useEffect(() => {
    if (!state) return;
    const total = state.items.length;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && total > 1) {
        onNavigate((state.index + 1) % total);
      } else if (e.key === 'ArrowLeft' && total > 1) {
        onNavigate((state.index - 1 + total) % total);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [state, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {state && state.items[state.index] && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#1E1619]/78 p-3 backdrop-blur-[3px] sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={state.items[state.index].title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-[#E4D8CE] bg-[#FAF6F2] shadow-2xl"
          >
            {/* Top bar */}
            <div className="flex items-center justify-between gap-3 border-b border-[#E4D8CE] px-5 py-3 sm:px-6">
              <div className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.12em]">
                {state.items[state.index].tag && (
                  <span className="text-[#8C2D4A]">
                    {state.items[state.index].tag}
                  </span>
                )}
                {state.items.length > 1 && (
                  <span className="text-[#85757C]">
                    {state.index + 1} / {state.items.length}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                {state.items[state.index].downloadUrl && (
                  <a
                    href={state.items[state.index].downloadUrl}
                    download
                    className="btn-outline-ink inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-medium"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Download PDF</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close viewer"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#E4D8CE] bg-white text-[#1E1619] transition-colors hover:border-[#8C2D4A] hover:text-[#8C2D4A]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Image stage */}
            <div className="relative flex min-h-[260px] flex-1 items-center justify-center bg-[#F1E9E2] p-3 sm:p-5">
              {state.items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(
                        (state.index - 1 + state.items.length) %
                          state.items.length
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#E4D8CE] bg-[#FAF6F2]/95 text-[#1E1619] shadow-md transition-colors hover:border-[#8C2D4A] hover:text-[#8C2D4A] sm:left-4"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate((state.index + 1) % state.items.length)
                    }
                    aria-label="Next image"
                    className="absolute right-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#E4D8CE] bg-[#FAF6F2]/95 text-[#1E1619] shadow-md transition-colors hover:border-[#8C2D4A] hover:text-[#8C2D4A] sm:right-4"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}

              <AnimatePresence mode="wait">
                <motion.img
                  key={state.items[state.index].src}
                  src={state.items[state.index].src}
                  alt={state.items[state.index].title}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="max-h-[68vh] w-auto max-w-full rounded-[2px] bg-white object-contain shadow-[0_12px_32px_-12px_rgba(30,22,25,0.3)]"
                />
              </AnimatePresence>
            </div>

            {/* Caption */}
            <div className="flex flex-col justify-between gap-1 border-t border-[#E4D8CE] bg-[#FAF6F2] px-5 py-3.5 sm:flex-row sm:items-baseline sm:px-6">
              <div>
                <h3 className="font-serif text-2xl text-[#1E1619]">
                  {state.items[state.index].title}
                </h3>
                <p className="text-xs text-[#54474C]">
                  {state.items[state.index].subtitle}
                </p>
              </div>
              {state.items[state.index].date && (
                <span className="shrink-0 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#85757C]">
                  {state.items[state.index].date}
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
