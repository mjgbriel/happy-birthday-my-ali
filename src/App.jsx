import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Heart } from 'lucide-react';
import { loadSiteConfig, saveSiteConfig, resetSiteConfig } from './config/siteConfig';
import { useMediaAssets } from './hooks/useMediaAssets';
import { triggerRomanticConfetti } from './utils/confettiEffects';
import { FloatingAmbientEffects, InteractiveCursorEffect } from './components/AmbientEffects';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PhotoGallery from './components/PhotoGallery';
import VideoCinema from './components/VideoCinema';
import LoveTimeline from './components/LoveTimeline';
import LoveLetter from './components/LoveLetter';
import InteractiveSurprises from './components/InteractiveSurprises';
import FinalSurprise from './components/FinalSurprise';
import MusicPlayer from './components/MusicPlayer';
import PersonalizeModal from './components/PersonalizeModal';

export default function App() {
  const [config, setConfig] = useState(loadSiteConfig);
  const [isRevealed, setIsRevealed] = useState(false);
  const [heartBurstCount, setHeartBurstCount] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [personalizeOpen, setPersonalizeOpen] = useState(false);

  const { photos, videos, music, updatePhotoCaption, addSessionFiles } = useMediaAssets();

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 480);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const updateConfig = (next) => {
    setConfig(next);
    saveSiteConfig(next);
  };

  const triggerCelebration = (intensity = 'normal') => {
    triggerRomanticConfetti(intensity);
    setHeartBurstCount((c) => c + 1);
  };

  const handleOpenSurprise = () => {
    setIsRevealed(true);
    triggerCelebration('grand');
    window.setTimeout(() => {
      document.getElementById('memories')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 520);
  };

  const handleUpdateMilestone = (id, updates) => {
    const nextMilestones = config.timelineMilestones.map((item) =>
      item.id === id ? { ...item, ...updates } : item
    );
    updateConfig({ ...config, timelineMilestones: nextMilestones });
  };

  const handleUpdateLetter = (loveLetter) => {
    updateConfig({ ...config, loveLetter });
  };

  const handleUpdateStartDate = (relationshipStartDate) => {
    updateConfig({ ...config, relationshipStartDate });
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Ambient Floating Hearts, Sparkles & Interactive Cursor */}
      <FloatingAmbientEffects burstTrigger={heartBurstCount} />
      <InteractiveCursorEffect />

      {/* Top Navigation */}
      <Navbar
        girlfriendName={config.girlfriendName}
        onOpenPersonalize={() => setPersonalizeOpen(true)}
        onCelebrate={() => triggerCelebration('normal')}
      />

      {/* Main Content */}
      <main>
        <HeroSection
          config={config}
          isRevealed={isRevealed}
          onOpenSurprise={handleOpenSurprise}
        />

        <PhotoGallery
          photos={photos}
          onUpdateCaption={updatePhotoCaption}
          onUploadPreview={addSessionFiles}
        />

        <VideoCinema
          title={config.videoSectionTitle}
          videos={videos}
          onUploadPreview={addSessionFiles}
        />

        <LoveTimeline
          milestones={config.timelineMilestones}
          onUpdateMilestone={handleUpdateMilestone}
        />

        <LoveLetter
          letterText={config.loveLetter}
          senderName={config.senderName}
          girlfriendName={config.girlfriendName}
          onUpdateLetter={handleUpdateLetter}
        />

        <InteractiveSurprises
          config={config}
          onUpdateStartDate={handleUpdateStartDate}
          onTriggerSurprise={() => triggerCelebration('normal')}
        />

        <FinalSurprise
          config={config}
          onGrandSurprise={() => triggerCelebration('grand')}
        />
      </main>

      {/* Romantic Footer */}
      <footer className="relative z-20 bg-[#18040b] py-6 text-center text-xs text-rose-200/70">
        <p className="inline-flex items-center gap-1.5">
          Made with <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" /> for{' '}
          {config.girlfriendName} • A Journey of Us
        </p>
      </footer>

      {/* Floating Background Music Player (Never autoplays) */}
      <MusicPlayer tracks={music} defaultMusic={config.defaultMusic} />

      {/* Back To Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.7, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 16 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="fixed bottom-4 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full rose-gold-gradient text-white shadow-lg shadow-rose-900/30 transition hover:scale-110 sm:bottom-6 sm:right-6"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Personalization Modal */}
      <PersonalizeModal
        isOpen={personalizeOpen}
        config={config}
        onClose={() => setPersonalizeOpen(false)}
        onSave={updateConfig}
        onReset={() => {
          const fresh = resetSiteConfig();
          setConfig(fresh);
          return fresh;
        }}
      />
    </div>
  );
}
