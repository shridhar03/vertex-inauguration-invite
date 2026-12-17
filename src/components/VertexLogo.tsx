import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  GOLD_UPPER_FACET,
  GOLD_WING,
  LOGO_COLORS,
  LOGO_VIEWBOX,
  NAVY_WING,
  VERTEX_POINT,
} from './logoGeometry';

interface VertexLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  tone?: 'dark-on-light' | 'light-on-dark';
  className?: string;
  /** play the logo reveal when it scrolls into view */
  reveal?: boolean;
}

const SIZE_MAP = {
  sm: { icon: 'w-7 h-7', title: 'text-base tracking-[0.18em]', sub: 'text-[9px] tracking-[0.32em]' },
  md: { icon: 'w-9 h-9', title: 'text-lg tracking-[0.2em]', sub: 'text-[9.5px] tracking-[0.34em]' },
  lg: { icon: 'w-12 h-12', title: 'text-2xl tracking-[0.22em]', sub: 'text-[11px] tracking-[0.36em]' },
  xl: { icon: 'w-16 h-16 sm:w-20 sm:h-20', title: 'text-3xl sm:text-4xl tracking-[0.22em]', sub: 'text-xs sm:text-sm tracking-[0.4em]' },
};

export const VertexLogo: React.FC<VertexLogoProps> = ({
  size = 'md',
  showText = true,
  tone = 'dark-on-light',
  className = '',
  reveal = false,
}) => {
  const reduce = useReducedMotion();
  const play = reveal && !reduce;
  const s = SIZE_MAP[size];
  const uid = React.useId();

  const titleColor = tone === 'light-on-dark' ? 'text-white' : 'text-[#0F152B]';
  const subColor = tone === 'light-on-dark' ? 'text-[#F3D678]' : 'text-[#CEAD48]';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg viewBox={LOGO_VIEWBOX} fill="none" aria-hidden="true" className={`${s.icon} shrink-0 overflow-visible`}>
        <defs>
          <linearGradient id={`vt-r-${uid}`} x1="528" y1="0" x2="264" y2="467" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={LOGO_COLORS.goldDeep} />
            <stop offset="45%" stopColor={LOGO_COLORS.goldLight} />
            <stop offset="100%" stopColor={LOGO_COLORS.goldMid} />
          </linearGradient>
        </defs>
        {play && (
          <motion.circle
            cx={VERTEX_POINT.x}
            cy={VERTEX_POINT.y - 40}
            r="120"
            fill={LOGO_COLORS.goldLight}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: [0, 0.55, 0.18], scale: [0, 1.3, 1] }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, delay: 0.9 }}
            style={{ filter: 'blur(40px)', transformOrigin: `${VERTEX_POINT.x}px ${VERTEX_POINT.y - 40}px` }}
          />
        )}
        <motion.polygon
          points={NAVY_WING}
          fill={tone === 'light-on-dark' ? '#FFFFFF' : LOGO_COLORS.navy}
          initial={play ? { opacity: 0, x: -80, y: -50 } : false}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.g
          initial={play ? { opacity: 0, x: 80, y: -50 } : false}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
        >
          <polygon points={GOLD_WING} fill={`url(#vt-r-${uid})`} />
          <polygon points={GOLD_UPPER_FACET} fill="#FFFFFF" opacity={0.1} />
        </motion.g>
        {play && (
          <motion.path
            d={`M${NAVY_WING.replace(/ /g, ' L')} Z M${GOLD_WING.replace(/ /g, ' L')} Z`}
            stroke={LOGO_COLORS.goldLight}
            strokeWidth={6}
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray="1 1"
            initial={{ strokeDashoffset: 1, opacity: 1 }}
            whileInView={{ strokeDashoffset: 0, opacity: [1, 1, 0] }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: 'easeInOut' }}
          />
        )}
      </svg>

      {showText && (
        <span className="flex flex-col leading-none text-left">
          <span className={`font-logo font-semibold ${titleColor} ${s.title}`}>
            {SITE_CONFIG.brand.shortName}
          </span>
          <span className={`font-logo mt-1 font-medium ${subColor} ${s.sub}`}>
            {SITE_CONFIG.brand.subName}
          </span>
        </span>
      )}
    </span>
  );
};
