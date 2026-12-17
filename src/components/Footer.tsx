import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SITE_CONFIG } from '../config/siteConfig';
import { VertexLogo } from './VertexLogo';
import { ParticleNetwork } from './motion/ParticleNetwork';
import { ClipReveal } from './motion/MotionKit';

export const Footer: React.FC = () => {
  const reduce = useReducedMotion();
  return (
    <footer className="relative overflow-hidden border-t border-[#C8962E]/40 bg-[#182458] py-14 sm:py-16 text-center text-white">
      <ParticleNetwork tone="dark" density={0.7} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(60% 70% at 50% 40%, rgba(243,214,120,0.10), transparent 70%)' }}
      />
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.85, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center"
        >
          <VertexLogo size="lg" tone="light-on-dark" reveal />
        </motion.div>

        <ClipReveal as="p" delay={0.6} className="mt-5 font-editorial text-xl sm:text-2xl italic text-[#F3D678]">
          Your presence will make our beginning special.
        </ClipReveal>

        <p className="mt-2 text-xs sm:text-sm text-slate-300">
          {SITE_CONFIG.event.displayDate} &nbsp;•&nbsp; {SITE_CONFIG.venue.name}
        </p>

        <div className="mx-auto my-5 h-px w-24 bg-white/15" />

        <p className="text-xs text-slate-400">
          © 2026 {SITE_CONFIG.brand.name}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};
