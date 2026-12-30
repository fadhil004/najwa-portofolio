import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const CAT_QUIPS = [
  'psst—check out the case studies!',
  'powered by PRDs & iced coffee',
  '3.95 GPA & always curious',
  'tap the APM pass below~',
  'data in, thoughtful product out',
];

interface HeartBurst {
  id: number;
  x: number;
  delay: number;
}

export function HeroBackgroundDoodles() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Drifting paper plane & delicate dashed loop (upper-right) */}
      <svg
        viewBox="0 0 380 140"
        fill="none"
        className="absolute top-3 right-[-20px] hidden w-[340px] opacity-60 md:block lg:top-5 lg:right-[2%] lg:w-[390px]"
      >
        <motion.path
          d="M12 112 C72 118, 92 48, 152 52 C196 55, 198 102, 160 100 C130 98, 140 50, 214 38 C268 30, 304 42, 338 28"
          stroke="#C6A9A0"
          strokeWidth="1.25"
          strokeDasharray="4 6"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.7 }}
          transition={{ duration: 1.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* Tiny paper plane softly gliding at end of path */}
        <motion.g
          initial={{ x: 0, y: 0, rotate: -14, opacity: 0 }}
          animate={{
            x: [0, 8, 2, -4, 0],
            y: [0, -6, 2, -3, 0],
            rotate: [-14, -8, -16, -11, -14],
            opacity: 1,
          }}
          transition={{
            opacity: { duration: 0.6, delay: 1.3 },
            x: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
            y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
            rotate: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
          }}
          transform="translate(332, 12)"
        >
          <path
            d="M2 14 L28 4 L18 24 L13 15 L2 14 Z"
            fill="#FFFDFB"
            stroke="#8C2D4A"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path
            d="M28 4 L13 15"
            stroke="#8C2D4A"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </motion.g>
      </svg>

      {/* Gently swaying botanical sprig (bottom-left margin) */}
      <motion.svg
        viewBox="0 0 130 220"
        fill="none"
        style={{ originX: '20%', originY: '95%' }}
        animate={{ rotate: [-2.2, 2.2, -2.2] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-0 left-[-16px] hidden w-[112px] opacity-[0.16] sm:block lg:left-4 lg:w-[128px]"
      >
        <path
          d="M24 214 C28 164, 48 118, 72 56 C78 40, 84 26, 90 12"
          stroke="#8C2D4A"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M36 170 C18 156, 12 136, 22 124 C34 134, 42 152, 36 170 Z"
          stroke="#8C2D4A"
          strokeWidth="1.4"
          fill="#E5B3BE"
          fillOpacity="0.3"
        />
        <path
          d="M44 150 C64 148, 80 134, 84 118 C68 122, 52 134, 44 150 Z"
          stroke="#8C2D4A"
          strokeWidth="1.4"
          fill="#E5B3BE"
          fillOpacity="0.3"
        />
        <path
          d="M54 114 C36 102, 28 84, 34 68 C48 78, 56 96, 54 114 Z"
          stroke="#8C2D4A"
          strokeWidth="1.4"
          fill="#E5B3BE"
          fillOpacity="0.25"
        />
        <path
          d="M64 90 C84 86, 98 72, 102 56 C86 60, 72 72, 64 90 Z"
          stroke="#8C2D4A"
          strokeWidth="1.4"
          fill="#E5B3BE"
          fillOpacity="0.25"
        />
        <path
          d="M78 48 C66 36, 62 20, 70 10 C80 20, 84 34, 78 48 Z"
          stroke="#8C2D4A"
          strokeWidth="1.4"
          fill="#E5B3BE"
          fillOpacity="0.35"
        />
        <circle cx="91" cy="11" r="3" fill="#8C2D4A" fillOpacity="0.45" />
      </motion.svg>

      {/* Slowly turning editorial daisy doodle (mid-bottom) */}
      <motion.svg
        viewBox="0 0 64 64"
        fill="none"
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        className="absolute bottom-8 left-[46%] hidden h-11 w-11 opacity-[0.3] lg:block"
      >
        <g stroke="#B8939A" strokeWidth="1.3">
          <ellipse cx="32" cy="14" rx="5.5" ry="10" />
          <ellipse cx="32" cy="50" rx="5.5" ry="10" />
          <ellipse cx="14" cy="32" rx="10" ry="5.5" />
          <ellipse cx="50" cy="32" rx="10" ry="5.5" />
          <ellipse
            cx="19"
            cy="19"
            rx="5.5"
            ry="10"
            transform="rotate(-45 19 19)"
          />
          <ellipse
            cx="45"
            cy="45"
            rx="5.5"
            ry="10"
            transform="rotate(-45 45 45)"
          />
          <ellipse
            cx="45"
            cy="19"
            rx="5.5"
            ry="10"
            transform="rotate(45 45 19)"
          />
          <ellipse
            cx="19"
            cy="45"
            rx="5.5"
            ry="10"
            transform="rotate(45 19 45)"
          />
        </g>
        <circle cx="32" cy="32" r="5" fill="#E5B3BE" fillOpacity="0.55" stroke="#8C2D4A" strokeWidth="1.1" />
      </motion.svg>
    </div>
  );
}

export function WashiTape() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-3.5 left-1/2 z-20 h-7 w-28 -translate-x-1/2 rotate-[-2.5deg] border-x border-[#D49DA9]/55 shadow-[0_2px_6px_rgba(30,22,25,0.08)]"
      style={{
        backgroundColor: 'rgba(229, 179, 190, 0.56)',
        backgroundImage:
          'repeating-linear-gradient(-45deg, rgba(255,255,255,0.34) 0px, rgba(255,255,255,0.34) 4px, transparent 4px, transparent 10px)',
      }}
    />
  );
}

export function PeekingDeskCat() {
  const [quipIndex, setQuipIndex] = useState<number | null>(null);
  const [hearts, setHearts] = useState<HeartBurst[]>([]);
  const timerRef = useRef<number | null>(null);
  const burstIdRef = useRef(0);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handlePet = () => {
    setQuipIndex((prev) => (prev === null ? 0 : (prev + 1) % CAT_QUIPS.length));

    const batchId = burstIdRef.current;
    burstIdRef.current += 3;
    const newHearts: HeartBurst[] = [
      { id: batchId, x: -16, delay: 0 },
      { id: batchId + 1, x: 4, delay: 0.08 },
      { id: batchId + 2, x: 20, delay: 0.16 },
    ];
    setHearts((prev) => [...prev, ...newHearts]);

    window.setTimeout(() => {
      setHearts((prev) =>
        prev.filter((h) => !newHearts.some((nh) => nh.id === h.id))
      );
    }, 1100);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setQuipIndex(null);
    }, 5500);
  };

  return (
    <div className="absolute -top-[42px] right-4 z-30 flex flex-col items-end sm:right-6">
      {/* Speech bubble */}
      <AnimatePresence mode="wait">
        {quipIndex !== null && (
          <motion.div
            key={quipIndex}
            initial={{ opacity: 0, y: 6, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            role="status"
            className="pointer-events-none relative mb-1.5 max-w-[200px] rounded-md border border-[#D8C9BF] bg-[#FFFDFB] px-3 py-1.5 text-center font-mono text-[10px] leading-snug text-[#1E1619] shadow-[0_6px_16px_-6px_rgba(68,32,44,0.18)]"
          >
            {CAT_QUIPS[quipIndex]}
            <span
              aria-hidden="true"
              className="absolute right-6 -bottom-[5px] h-2 w-2 rotate-45 border-r border-b border-[#D8C9BF] bg-[#FFFDFB]"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rising tiny blush hearts */}
      <div className="pointer-events-none relative h-0 w-0" aria-hidden="true">
        <AnimatePresence>
          {hearts.map((heart) => (
            <motion.svg
              key={heart.id}
              viewBox="0 0 16 16"
              initial={{ opacity: 0, y: 0, x: heart.x - 36, scale: 0.6 }}
              animate={{ opacity: [0, 1, 0], y: -38, scale: [0.6, 1.05, 0.8] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, delay: heart.delay, ease: 'easeOut' }}
              className="absolute -top-2 left-0 h-3.5 w-3.5"
            >
              <path
                d="M8 13.5 C8 13.5 2 9.6 2 5.4 C2 3.5 3.4 2.2 5.1 2.2 C6.4 2.2 7.4 2.9 8 3.9 C8.6 2.9 9.6 2.2 10.9 2.2 C12.6 2.2 14 3.5 14 5.4 C14 9.6 8 13.5 8 13.5 Z"
                fill="#E5B3BE"
                stroke="#8C2D4A"
                strokeWidth="1"
              />
            </motion.svg>
          ))}
        </AnimatePresence>
      </div>

      {/* Peeking stationery line-art cat button */}
      <motion.button
        type="button"
        onClick={handlePet}
        whileHover={{ y: -3, rotate: 2 }}
        whileTap={{ scale: 0.95, y: 1 }}
        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
        aria-label="Say hi to the desk cat"
        title="Psst—click me!"
        className="group relative block h-[48px] w-[72px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C2D4A]/40 focus-visible:ring-offset-2"
      >
        <svg viewBox="0 0 88 58" fill="none" className="h-full w-full overflow-visible">
          {/* Left & Right Ears */}
          <path
            d="M18 32 L14 11 C13.5 8.5 16.5 7 18.5 8.8 L32 20"
            fill="#FFFDFB"
            stroke="#1E1619"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M20 26 L18 14.5 L27.5 21.5"
            fill="#F2C4CE"
            opacity="0.85"
          />
          <path
            d="M70 32 L74 11 C74.5 8.5 71.5 7 69.5 8.8 L56 20"
            fill="#FFFDFB"
            stroke="#1E1619"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M68 26 L70 14.5 L60.5 21.5"
            fill="#F2C4CE"
            opacity="0.85"
          />

          {/* Rounded head */}
          <path
            d="M16 48 C15 28, 26 18, 44 18 C62 18, 73 28, 72 48 Z"
            fill="#FFFDFB"
            stroke="#1E1619"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          {/* Tiny forehead tufts */}
          <path
            d="M40 18.5 L42.5 23 M45 18.3 L45.8 22.8"
            stroke="#C6A9A0"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {/* Rosy cheeks */}
          <ellipse cx="26.5" cy="39.5" rx="4.5" ry="2.6" fill="#E5B3BE" opacity="0.65" />
          <ellipse cx="61.5" cy="39.5" rx="4.5" ry="2.6" fill="#E5B3BE" opacity="0.65" />

          {/* Periodic blinking eyes */}
          <motion.g
            style={{ originX: '44px', originY: '34.5px' }}
            animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
            transition={{
              duration: 4.6,
              times: [0, 0.88, 0.92, 0.96, 1],
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <circle cx="33" cy="34.5" r="2.6" fill="#1E1619" />
            <circle cx="32.2" cy="33.6" r="0.8" fill="#FFFDFB" />
            <circle cx="55" cy="34.5" r="2.6" fill="#1E1619" />
            <circle cx="54.2" cy="33.6" r="0.8" fill="#FFFDFB" />
          </motion.g>

          {/* Cute nose & mouth */}
          <path
            d="M42.2 38.2 L45.8 38.2 L44 40.3 Z"
            fill="#8C2D4A"
          />
          <path
            d="M40.2 42 C41.5 43.8, 43.4 43.4, 44 41.2 C44.6 43.4, 46.5 43.8, 47.8 42"
            stroke="#1E1619"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Tiny whiskers */}
          <path
            d="M17 37.5 L10 36 M17.5 41.2 L10.5 42.2 M71 37.5 L78 36 M70.5 41.2 L77.5 42.2"
            stroke="#85757C"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {/* Little paws resting right on the mat rim */}
          <ellipse
            cx="28"
            cy="49.5"
            rx="6.2"
            ry="4.2"
            fill="#FFFDFB"
            stroke="#1E1619"
            strokeWidth="1.7"
          />
          <ellipse
            cx="60"
            cy="49.5"
            rx="6.2"
            ry="4.2"
            fill="#FFFDFB"
            stroke="#1E1619"
            strokeWidth="1.7"
          />
          <path
            d="M26 50.5 V52.5 M29.5 50.5 V52.5 M58 50.5 V52.5 M61.5 50.5 V52.5"
            stroke="#C6A9A0"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </svg>
      </motion.button>
    </div>
  );
}
