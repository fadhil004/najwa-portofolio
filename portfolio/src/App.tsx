import { useState } from 'react';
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

export default function App() {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const handleOpenFeaturedPrd = () => {
    setSelectedStudy(CASE_STUDIES[0]);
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
          onSelectStudy={setSelectedStudy}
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
