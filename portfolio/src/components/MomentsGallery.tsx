import { motion } from 'framer-motion';
import {
  MOMENTS_GALLERY,
  type LightboxItem,
  type MomentItem,
} from '../data/portfolioData';

interface MomentsGalleryProps {
  onOpenLightbox: (items: LightboxItem[], index: number) => void;
}

function PrintCard({
  moment,
  index,
  onOpen,
  aspectClass,
}: {
  moment: MomentItem;
  index: number;
  onOpen: () => void;
  aspectClass: string;
}) {
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.42, delay: Math.min(index * 0.04, 0.25) }}
      onClick={onOpen}
      className="paper-card paper-card-hover group flex h-full flex-col rounded-sm p-2.5 pb-4 text-left focus:outline-none focus:ring-2 focus:ring-[#8C2D4A]/40"
    >
      <div className={`w-full overflow-hidden bg-[#F1E9E2] ${aspectClass}`}>
        <img
          src={moment.src}
          alt={moment.title}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: moment.objectPosition ?? 'center center' }}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>

      <div className="mt-3 flex flex-1 flex-col justify-between px-1">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-serif text-xl leading-snug text-[#1E1619] transition-colors group-hover:text-[#8C2D4A]">
              {moment.title}
            </h3>
            <span className="shrink-0 font-mono text-[9.5px] text-[#85757C]">
              0{index + 1}
            </span>
          </div>
          <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-[#54474C]">
            {moment.subtitle}
          </p>
        </div>

        <p className="mt-3 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#85757C]">
          {moment.tag} · {moment.date}
        </p>
      </div>
    </motion.button>
  );
}

export function MomentsGallery({ onOpenLightbox }: MomentsGalleryProps) {
  const portraits = MOMENTS_GALLERY.map((item, index) => ({ item, index })).filter(
    ({ item }) => item.orientation === 'portrait'
  );
  const landscapes = MOMENTS_GALLERY.map((item, index) => ({ item, index })).filter(
    ({ item }) => item.orientation === 'landscape'
  );

  return (
    <section id="moments" className="px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#E4D8CE] pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#85757C]">
              03 / Field Notes
            </p>
            <h2 className="mt-2 font-serif text-4xl tracking-tight text-[#1E1619] sm:text-5xl">
              Moments in Motion
            </h2>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-[#54474C] sm:text-right">
            Seven photographs from Detikcom, Bank Indonesia, national awards, and campus milestones. Select any print to view full size.
          </p>
        </div>

        {/* Band 1: 4-column Portrait Prints */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {portraits.map(({ item, index }) => (
            <PrintCard
              key={item.id}
              moment={item}
              index={index}
              aspectClass="aspect-[3/4]"
              onOpen={() => onOpenLightbox(MOMENTS_GALLERY, index)}
            />
          ))}
        </div>

        {/* Band 2: 3-column Landscape Prints */}
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
          {landscapes.map(({ item, index }) => (
            <PrintCard
              key={item.id}
              moment={item}
              index={index}
              aspectClass="aspect-[16/10]"
              onOpen={() => onOpenLightbox(MOMENTS_GALLERY, index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
