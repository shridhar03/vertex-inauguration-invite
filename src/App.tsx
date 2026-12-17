import React, { useCallback, useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { InvitationGate } from './components/InvitationGate';
import { LogoIntro } from './components/LogoIntro';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SaveTheDate } from './components/SaveTheDate';
import { TechShowcase } from './components/TechShowcase';
import { ClassOverview } from './components/ClassOverview';
import { EventAndVenue } from './components/EventAndVenue';
import { Footer } from './components/Footer';

const GATE_SESSION_KEY = 'vertex_inauguration_gate_opened_v2';

export const App: React.FC = () => {
  const [gateOpened, setGateOpened] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return sessionStorage.getItem(GATE_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });

  // Vertex logo loading animation, shown right after the invitation is opened
  const [showIntro, setShowIntro] = useState(false);
  // Remount the hero when the intro ends so its entrance animation plays in view
  const [heroKey, setHeroKey] = useState(0);
  const endIntro = useCallback(() => {
    setShowIntro(false);
    setHeroKey((k) => k + 1);
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    // Preload Python & Java SVG icons for instant hero display
    ['./tech-icons/python.svg', './tech-icons/java.svg'].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const handleOpenGate = () => {
    setGateOpened(true);
    setShowIntro(true);
    window.scrollTo(0, 0);
    try {
      sessionStorage.setItem(GATE_SESSION_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#141E38]">
      {/* Subtle Top Gold Scroll Progress Ribbon */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#C8962E] via-[#F3D678] to-[#C8962E]"
      />

      <InvitationGate isOpen={gateOpened} onOpen={handleOpenGate} />
      <LogoIntro show={showIntro} onDone={endIntro} />
      <Navbar />

      <main id="main-content">
        <HeroSection key={heroKey} />
        <SaveTheDate />
        <TechShowcase />
        <ClassOverview />
        <EventAndVenue />
      </main>

      <Footer />
    </div>
  );
};

export default App;
