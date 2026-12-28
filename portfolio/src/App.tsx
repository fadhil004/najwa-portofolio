import { useCallback, useEffect, useState } from 'react';
import { track } from '@vercel/analytics';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ImpactMetrics } from './components/ImpactMetrics';
import { CaseStudies } from './components/CaseStudies';
import { ExperienceSection } from './components/ExperienceSection';
import { MomentsGallery } from './components/MomentsGallery';
import { PmToolkit } from './components/PmToolkit';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactSection } from './components/ContactSection';
import { PhotoLightbox, type LightboxState } from './components/PhotoLightbox';
import {
  CASE_STUDIES,
  type CaseStudy,
  type LightboxItem,
} from './data/portfolioData';

function getCaseStudyFromUrl(): CaseStudy | null {
  const params = new URLSearchParams(window.location.search);
  const queryId = params.get('case');
  if (queryId) {
    return CASE_STUDIES.find((c) => c.id === queryId) ?? null;
  }

  const hash = window.location.hash;
  if (hash.startsWith('#case/')) {
    const hashId = hash.slice('#case/'.length);
    return CASE_STUDIES.find((c) => c.id === hashId) ?? null;
  }

  return null;
}

export default function App() {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(() =>
    getCaseStudyFromUrl()
  );
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setSelectedStudy(getCaseStudyFromUrl());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleSelectStudy = useCallback((study: CaseStudy | null) => {
    setSelectedStudy(study);
    const url = new URL(window.location.href);
    if (study) {
      url.searchParams.set('case', study.id);
      if (url.hash.startsWith('#case/')) url.hash = '';
      track('case_study_open', { id: study.id, title: study.title });
    } else {
      url.searchParams.delete('case');
      if (url.hash.startsWith('#case/')) url.hash = '';
    }
    window.history.pushState({}, '', `${url.pathname}${url.search}${url.hash}`);
  }, []);

  const handleOpenFeaturedPrd = () => {
    handleSelectStudy(CASE_STUDIES[0]);
  };

  const handleOpenLightbox = (items: LightboxItem[], index: number) => {
    setLightbox({ items, index });
  };

  return (
    <div className="min-h-screen bg-[#FAF6F2] text-[#1E1619]">
      <Navbar />
      <main>
        <Hero
          onOpenFeaturedPrd={handleOpenFeaturedPrd}
          onOpenLightbox={handleOpenLightbox}
        />
        <ImpactMetrics />
        <CaseStudies
          selectedStudy={selectedStudy}
          onSelectStudy={handleSelectStudy}
          onOpenLightbox={handleOpenLightbox}
          isLightboxOpen={Boolean(lightbox)}
        />
        <ExperienceSection onOpenLightbox={handleOpenLightbox} />
        <MomentsGallery onOpenLightbox={handleOpenLightbox} />
        <PmToolkit />
        <AchievementsSection onOpenLightbox={handleOpenLightbox} />
        <ContactSection />
      </main>

      <PhotoLightbox
        state={lightbox}
        onClose={() => setLightbox(null)}
        onNavigate={(nextIndex) =>
          setLightbox((prev) => (prev ? { ...prev, index: nextIndex } : null))
        }
      />
    </div>
  );
}
