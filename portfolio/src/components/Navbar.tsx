import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { track } from '@vercel/analytics';
import { Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'case-studies', label: 'Work' },
  { id: 'journey', label: 'Experience' },
  { id: 'moments', label: 'Moments' },
  { id: 'pm-craft', label: 'Process' },
  { id: 'honors', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [activeId, setActiveId] = useState('about');
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 right-0 left-0 z-40 border-b border-[#E4D8CE] bg-[#FAF6F2]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Wordmark */}
        <a
          href="#about"
          className="font-serif text-2xl tracking-tight text-[#1E1619] transition-colors hover:text-[#8C2D4A]"
        >
          Najwa Sabila S
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setActiveId(link.id)}
                className={`relative py-1 text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#1E1619]'
                    : 'text-[#85757C] hover:text-[#1E1619]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute right-0 -bottom-[2px] left-0 h-[1.5px] bg-[#8C2D4A]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.cvPath}
            download="Najwa-Sabila-Satari-CV.pdf"
            onClick={() => track('cv_download', { location: 'navbar' })}
            className="btn-claret inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-medium tracking-wide"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume PDF</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E4D8CE] bg-white text-[#1E1619] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Ultra-thin scroll progress rule */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-[#8C2D4A]"
      />

      {/* Mobile menu sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#E4D8CE] bg-[#FAF6F2] lg:hidden"
            aria-label="Mobile"
          >
            <div className="divide-y divide-[#E4D8CE]/70 px-4 py-2">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => {
                      setActiveId(link.id);
                      setMobileOpen(false);
                    }}
                    className={`block py-3 text-sm font-medium ${
                      isActive ? 'text-[#8C2D4A]' : 'text-[#54474C]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
