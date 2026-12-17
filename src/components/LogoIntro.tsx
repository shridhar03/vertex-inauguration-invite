import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  GOLD_FOLD,
  GOLD_UPPER_FACET,
  GOLD_WING,
  LOGO_COLORS,
  LOGO_VIEWBOX,
  NAVY_WING,
  VERTEX_POINT,
} from './logoGeometry';

/**
 * Full-screen Vertex logo loading animation, played once right after the
 * guest opens the invitation.
 *
 * Sequence (≈3.4 s):
 *  1. Emblem outline draws itself in gold.
 *  2. Navy wing glides in from the upper-left, gold wing from the upper-right,
 *     meeting at the vertex point.
 *  3. A light sweep crosses the gold wing and a glow pulses at the vertex.
 *  4. VERTEX rises letter by letter; TECHNOLOGIES opens out in gold.
 *  5. A thin gold loading line fills, then the whole screen lifts away.
 *
 * Tap / click / any key skips it. With reduced motion the static logo shows
 * briefly and fades.
 */

const EASE = [0.16, 1, 0.3, 1] as const;
const TOTAL_MS = 3400;
const REDUCED_MS = 900;
const OUTLINE = `M${NAVY_WING.replace(/ /g, ' L')} Z M${GOLD_WING.replace(/ /g, ' L')} Z`;

interface LogoIntroProps {
  show: boolean;
  onDone: () => void;
}

export const LogoIntro: React.FC<LogoIntroProps> = ({ show, onDone }) => {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!show) return;
    const t = window.setTimeout(onDone, reduce ? REDUCED_MS : TOTAL_MS);
    const skip = () => onDone();
    window.addEventListener('keydown', skip);
    document.body.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', skip);
      document.body.style.overflow = '';
    };
  }, [show, reduce, onDone]);

  const word = SITE_CONFIG.brand.shortName; // VERTEX
  const sub = SITE_CONFIG.brand.subName; // TECHNOLOGIES

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="logo-intro"
          role="status"
          aria-label={`${SITE_CONFIG.brand.name} — loading invitation`}
          onClick={onDone}
          initial={{ opacity: 1 }}
          exit={
            reduce
              ? { opacity: 0, transition: { duration: 0.3 } }
              : { opacity: 0, scale: 1.04, filter: 'blur(6px)', transition: { duration: 0.6, ease: EASE } }
          }
          className="fixed inset-0 z-[60] flex cursor-pointer items-center justify-center overflow-hidden bg-[#FAF8F4] paper-grid"
        >
          {/* Soft halo behind the emblem */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute h-[70vmin] w-[70vmin] rounded-full"
            style={{ background: 'radial-gradient(closest-side, rgba(243,217,122,0.35), rgba(243,217,122,0) 70%)' }}
            initial={reduce ? false : { opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, delay: 0.6, ease: EASE }}
          />

          <div className="relative flex flex-col items-center px-6">
            {/* Emblem */}
            <svg
              viewBox={LOGO_VIEWBOX}
              aria-hidden="true"
              className="h-auto w-[min(46vw,230px)] overflow-visible"
              fill="none"
            >
              <defs>
                <linearGradient id="intro-gold" x1="528" y1="0" x2="264" y2="467" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor={LOGO_COLORS.goldDeep} />
                  <stop offset="45%" stopColor={LOGO_COLORS.goldLight} />
                  <stop offset="100%" stopColor={LOGO_COLORS.goldMid} />
                </linearGradient>
                <linearGradient id="intro-sweep" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                  <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.75" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>
                <clipPath id="intro-gold-clip">
                  <polygon points={GOLD_WING} />
                </clipPath>
              </defs>

              {/* 1. Outline draws in */}
              {!reduce && (
                <motion.path
                  d={OUTLINE}
                  stroke={LOGO_COLORS.gold}
                  strokeWidth={3}
                  strokeLinejoin="round"
                  pathLength={1}
                  strokeDasharray="1 1"
                  initial={{ strokeDashoffset: 1, opacity: 1 }}
                  animate={{ strokeDashoffset: 0, opacity: [1, 1, 0] }}
                  transition={{ duration: 1.3, ease: 'easeInOut', opacity: { duration: 1.6, times: [0, 0.75, 1] } }}
                />
              )}

              {/* 2. Navy wing glides in from upper-left */}
              <motion.polygon
                points={NAVY_WING}
                fill={LOGO_COLORS.navy}
                initial={reduce ? false : { opacity: 0, x: -90, y: -70 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 1.1, delay: 0.55, ease: EASE }}
              />

              {/* 2. Gold wing glides in from upper-right */}
              <motion.g
                initial={reduce ? false : { opacity: 0, x: 90, y: -70 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 1.1, delay: 0.7, ease: EASE }}
              >
                <polygon points={GOLD_WING} fill="url(#intro-gold)" />
                <polygon points={GOLD_UPPER_FACET} fill="#FFFFFF" opacity={0.1} />
                <path d={GOLD_FOLD} stroke="#FFF3C4" strokeOpacity={0.55} strokeWidth={2} />

                {/* 3. Light sweep across the gold wing */}
                {!reduce && (
                  <g clipPath="url(#intro-gold-clip)">
                    <motion.rect
                      x={0}
                      y={-40}
                      width={120}
                      height={560}
                      fill="url(#intro-sweep)"
                      initial={{ x: 180, opacity: 0 }}
                      animate={{ x: 560, opacity: [0, 1, 1, 0] }}
                      transition={{ duration: 1.1, delay: 1.7, ease: 'easeInOut' }}
                      style={{ rotate: 25, transformOrigin: '60px 240px' }}
                    />
                  </g>
                )}
              </motion.g>

              {/* 3. Glow pulse at the vertex point */}
              {!reduce && (
                <motion.circle
                  cx={VERTEX_POINT.x}
                  cy={VERTEX_POINT.y}
                  r={14}
                  fill={LOGO_COLORS.goldLight}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: [0, 1, 0], scale: [0, 2.6, 4] }}
                  transition={{ duration: 1.1, delay: 1.5, ease: 'easeOut' }}
                  style={{ transformOrigin: `${VERTEX_POINT.x}px ${VERTEX_POINT.y}px` }}
                />
              )}
            </svg>

            {/* 4. Wordmark */}
            <h2
              aria-hidden="true"
              className="font-logo mt-[clamp(18px,4vw,30px)] flex text-[clamp(34px,10vw,58px)] font-semibold leading-none tracking-[0.06em]"
              style={{ color: LOGO_COLORS.wordmarkNavy, paddingLeft: '0.06em' }}
            >
              {Array.from(word).map((ch, i) => (
                <span key={i} className="inline-block overflow-hidden pb-[0.06em]">
                  <motion.span
                    className="inline-block"
                    initial={reduce ? false : { y: '110%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ duration: 0.8, delay: 1.45 + i * 0.07, ease: EASE }}
                  >
                    {ch}
                  </motion.span>
                </span>
              ))}
            </h2>

            <motion.p
              aria-hidden="true"
              className="font-logo mt-[clamp(8px,2vw,14px)] text-[clamp(13px,3.6vw,21px)] font-medium leading-none"
              style={{ color: LOGO_COLORS.gold }}
              initial={reduce ? false : { opacity: 0, letterSpacing: '0.5em' }}
              animate={{ opacity: 1, letterSpacing: '0.12em' }}
              transition={{ duration: 1.2, delay: 1.95, ease: EASE }}
            >
              {sub}
            </motion.p>

            {/* 5. Loading line */}
            {!reduce && (
              <div className="mt-8 h-px w-32 overflow-hidden rounded-full bg-[#C8962E]/20">
                <motion.div
                  className="h-full origin-left bg-gradient-to-r from-[#B98B36] via-[#F3D97A] to-[#B98B36]"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 2.6, delay: 0.4, ease: [0.65, 0, 0.35, 1] }}
                />
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
