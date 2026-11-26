import { useState, useCallback } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ActivitiesSection } from './components/ActivitiesSection';
import { MembershipsSection } from './components/MembershipsSection';
import { GallerySection } from './components/GallerySection';
import { CoachesSection } from './components/CoachesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';

export default function App() {
  const [selectedSubject, setSelectedSubject] = useState<string>('');

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleInquiry = useCallback(
    (subject: string) => {
      setSelectedSubject(subject);
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-zinc-900 flex flex-col">
        <Navbar onSelectCta={() => scrollToSection('abonnements')} />

        <main className="flex-1">
          <HeroSection
            onExplorePlans={() => scrollToSection('abonnements')}
            onContactClick={() => scrollToSection('contact')}
          />

          <AboutSection onLearnMoreClick={() => scrollToSection('activites')} />

          <ActivitiesSection onSelectActivity={(title) => handleInquiry(`Activité — ${title}`)} />

          <MembershipsSection onChoosePlan={(planName) => handleInquiry(planName)} />

          <GallerySection />

          <CoachesSection onContactCoach={(specialty) => handleInquiry(specialty)} />

          <ContactSection selectedSubject={selectedSubject} />
        </main>

        <Footer />

        <WhatsAppButton onFallbackContact={() => scrollToSection('contact')} />
      </div>
    </MotionConfig>
  );
}
