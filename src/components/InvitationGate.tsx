import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { VertexLogo } from './VertexLogo';
import { ParticleNetwork } from './motion/ParticleNetwork';
import { Magnetic, SplitText } from './motion/MotionKit';

interface InvitationGateProps {
  isOpen: boolean;
  onOpen: () => void;
}

export const InvitationGate: React.FC<InvitationGateProps> = ({ isOpen, onOpen }) => {
  const prefersReducedMotion = useReducedMotion();
  const [isOpening, setIsOpening] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpen();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onOpen]);

  const handleOpen = () => {
    if (isOpening) return;
    if (prefersReducedMotion) {
      onOpen();
      return;
    }
    setIsOpening(true);
    window.setTimeout(onOpen, 800);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.section
          key="gate"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gate-title"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden select-none"
        >
          {/* Left Royal Ivory Door */}
          <motion.div
            aria-hidden="true"
            animate={
              isOpening
                ? { x: '-102%', transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] } }
                : { x: '0%' }
            }
            className="absolute inset-y-0 left-0 w-1/2 bg-[#F6F1E7] paper-grid border-r-2 border-[#C8962E]/45"
          />

          {/* Right Royal Ivory Door */}
          <motion.div
            aria-hidden="true"
            animate={
              isOpening
                ? { x: '102%', transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] } }
                : { x: '0%' }
            }
            className="absolute inset-y-0 right-0 w-1/2 bg-[#F6F1E7] paper-grid border-l-2 border-[#C8962E]/45"
          />

          {/* Particle network drifting over the doors (fades as they open) */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: isOpening ? 0 : 1 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 z-[5]"
          >
            <ParticleNetwork density={0.8} />
          </motion.div>

          {/* Subtle Skip Link */}
          <button
            type="button"
            onClick={onOpen}
            className="absolute top-5 right-5 z-20 rounded-full border border-[#182458]/20 bg-white/85 px-3.5 py-1.5 text-xs font-medium text-[#182458] shadow-sm transition hover:bg-white cursor-pointer"
          >
            Skip
          </button>

          {/* Minimal Formal Invitation Envelope Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 30, scale: 0.94, filter: 'blur(12px)' }}
            animate={
              isOpening
                ? { opacity: 0, scale: 1.08, filter: 'blur(8px)', transition: { duration: 0.42 } }
                : {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    filter: 'blur(0px)',
                    transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
                  }
            }
            className="relative z-10 mx-4 w-full max-w-md rounded-3xl border border-[#C8962E]/45 bg-white px-7 py-10 sm:px-10 sm:py-12 text-center shadow-[0_24px_70px_-15px_rgba(24,36,88,0.18)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-2xl border border-[#C8962E]/25"
            />

            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B88622]">
              A New Beginning
            </p>

            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-5 flex justify-center"
            >
              <VertexLogo size="xl" showText={false} />
            </motion.div>

            <h1
              id="gate-title"
              className="mt-4 font-display text-2xl sm:text-3xl font-bold tracking-[0.14em] text-[#182458] uppercase"
            >
              <SplitText text={SITE_CONFIG.brand.name} onMount delay={0.45} stagger={0.035} />
            </h1>

            <p className="mt-1.5 font-editorial text-lg italic text-[#8A6418]">
              {SITE_CONFIG.brand.gateTagline}
            </p>

            <div className="mx-auto my-5 h-px w-24 bg-[#C8962E]/40" />

            <p className="text-sm leading-relaxed text-[#4A556E]">
              You are cordially invited to the Grand Inauguration Ceremony.
            </p>

            <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full bg-[#FAF8F4] border border-[#C8962E]/35 px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#182458]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#C8962E]" aria-hidden="true" />
                {SITE_CONFIG.event.displayDate}
              </span>
              <span className="text-[#C8962E]">•</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-[#C8962E]" aria-hidden="true" />
                {SITE_CONFIG.event.displayTime}
              </span>
            </div>

            <div className="mt-7">
              <Magnetic>
              <motion.button
                type="button"
                onClick={handleOpen}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#182458] px-7 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#223275] cursor-pointer"
              >
                <span>Open Invitation</span>
                <ArrowRight
                  className="h-4 w-4 text-[#F3D678] transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.button>
              </Magnetic>
            </div>
          </motion.div>
        </motion.section>
      )}
    </AnimatePresence>
  );
};
