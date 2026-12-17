import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Calendar, Clock, MapPin, ArrowDown } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { VertexLogo } from './VertexLogo';
import { ParticleNetwork } from './motion/ParticleNetwork';
import { DrawDivider, Magnetic, MeshGradient, SplitText, TiltCard } from './motion/MotionKit';

const TECH_PILLS = [
  { label: 'Python', icon: './tech-icons/python.svg' },
  { label: 'Java', icon: './tech-icons/java.svg' },
  { label: 'AI & Data Science' },
  { label: 'Full-Stack & Cloud' },
];

export const HeroSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  // Smooth parallax: card drifts up and softens as the hero scrolls away
  const cardY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReducedMotion ? '0%' : '-12%']);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.9], [1, prefersReducedMotion ? 1 : 0.35]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReducedMotion ? '0%' : '18%']);

  return (
    <section
      id="invitation"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden py-16 sm:py-20 paper-grid"
    >
      {/* Animated mesh gradient + particle network with rotating 3D vertex structure */}
      <motion.div aria-hidden="true" style={{ y: bgY }} className="absolute inset-0">
        <MeshGradient />
        <ParticleNetwork polyhedron centerY={0.5} />
      </motion.div>

      <motion.div style={{ y: cardY, opacity: cardOpacity }} className="relative z-10 mx-auto w-full max-w-3xl px-4 sm:px-6">
        <TiltCard
          max={4}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 40, scale: 0.96, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="invitation-card relative rounded-3xl px-6 py-10 sm:px-12 sm:py-14 text-center"
          style={{ background: 'rgba(255,255,255,0.82)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)' }}
        >
          {/* Classic Double Hairline Invitation Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 sm:inset-4 rounded-2xl border border-[#C8962E]/25"
          />

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8, letterSpacing: '0.6em' }}
            animate={{ opacity: 1, y: 0, letterSpacing: '0.28em' }}
            transition={{ duration: 1.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B88622]"
          >
            {SITE_CONFIG.event.eyebrow}
          </motion.p>

          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="mt-5 flex justify-center"
          >
            <VertexLogo size="lg" showText={false} />
          </motion.div>

          <p className="mt-4 font-editorial text-xl sm:text-2xl italic text-[#556078]">
            <SplitText text="Grand Inauguration of" by="word" onMount delay={0.5} />
          </p>

          <h1 className="mt-1 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#182458]">
            <SplitText text={SITE_CONFIG.brand.name} onMount delay={0.8} stagger={0.04} />
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-2.5 text-sm sm:text-base font-medium text-[#B88622]"
          >
            {SITE_CONFIG.brand.tagline}
          </motion.p>

          <div className="mx-auto my-6 flex items-center justify-center">
            <DrawDivider />
          </div>

          <p className="mx-auto max-w-xl text-sm sm:text-base leading-relaxed text-[#424D66]">
            With great joy, we invite you to celebrate the inauguration of{' '}
            <strong className="text-[#182458]">Vertex Technologies</strong> — a modern institute
            for practical IT training, programming, and software development.
          </p>

          {/* Highlighted Date & Time Ribbon */}
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
            className="mt-7 inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-2xl border border-[#C8962E]/45 bg-[#FAF8F4] px-5 py-3.5 shadow-xs"
          >
            <span className="inline-flex items-center gap-2 font-display text-sm sm:text-base font-bold text-[#182458]">
              <Calendar className="h-4 w-4 text-[#B88622]" aria-hidden="true" />
              {SITE_CONFIG.event.displayDate}
            </span>
            <span className="hidden sm:inline text-[#C8962E]">|</span>
            <span className="inline-flex items-center gap-1.5 font-display text-sm sm:text-base font-bold text-[#8A6418]">
              <Clock className="h-4 w-4 text-[#B88622]" aria-hidden="true" />
              {SITE_CONFIG.event.displayTime}
            </span>
          </motion.div>

          <p className="mt-3 inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm text-[#556078]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#B88622]" aria-hidden="true" />
            <span>{SITE_CONFIG.venue.addressLine}</span>
          </p>

          {/* Minimal Primary Tech Anchors (Python & Java) with gentle stagger */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-xs text-[#556078]">
            {TECH_PILLS.map((pill, i) => (
              <motion.span
                key={pill.label}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: 0.15 + i * 0.07 }}
                whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.03 }}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#FAF8F4] px-3 py-1 font-medium text-[#182458] shadow-2xs transition-colors hover:border-[#C8962E]/50"
              >
                {pill.icon && <img src={pill.icon} alt={pill.label} className="h-4 w-4" />}
                {pill.label}
              </motion.span>
            ))}
          </div>

          {/* Clean Action Pair */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Magnetic>
            <motion.a
              href="#event-venue"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -1 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              className="group inline-flex items-center justify-center gap-1.5 rounded-full bg-[#182458] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#23347A]"
            >
              <span>Venue &amp; Directions</span>
              <ArrowDown
                className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </motion.a>
            </Magnetic>
          </div>
        </TiltCard>
      </motion.div>

      {/* Animated scroll indicator */}
      <a
        href="#save-the-date"
        aria-label="Scroll to Save the Date"
        className="absolute bottom-4 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#556078] sm:flex"
      >
        <span className="relative block h-9 w-[22px] rounded-full border border-[#182458]/35">
          <motion.span
            className="absolute left-1/2 top-1.5 block h-2 w-[3px] -translate-x-1/2 rounded-full bg-[#C8962E]"
            animate={prefersReducedMotion ? undefined : { y: [0, 12], opacity: [0, 1, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
        Scroll
      </a>
    </section>
  );
};
