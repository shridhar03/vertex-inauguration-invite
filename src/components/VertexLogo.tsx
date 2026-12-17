import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SITE_CONFIG } from '../config/siteConfig';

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

  const titleColor = tone === 'light-on-dark' ? 'text-white' : 'text-[#141E38]';
  const subColor = tone === 'light-on-dark' ? 'text-[#F3D678]' : 'text-[#B88622]';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={`${s.icon} shrink-0`}>
        <defs>
          <linearGradient id={`vt-l-${uid}`} x1="8" y1="8" x2="32" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#273A84" />
            <stop offset="100%" stopColor="#162150" />
          </linearGradient>
          <linearGradient id={`vt-r-${uid}`} x1="56" y1="8" x2="32" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F3D678" />
            <stop offset="52%" stopColor="#D8A438" />
            <stop offset="100%" stopColor="#AA7B1A" />
          </linearGradient>
        </defs>
        {play && (
          <motion.circle
            cx="32"
            cy="50"
            r="16"
            fill="#F3D678"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: [0, 0.55, 0.18], scale: [0, 1.3, 1] }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, delay: 0.9 }}
            style={{ filter: 'blur(6px)', transformOrigin: '32px 50px' }}
          />
        )}
        <motion.polygon
          points="6,8 24,18 32,38 32,57"
          fill={`url(#vt-l-${uid})`}
          initial={play ? { opacity: 0, x: -10, y: -6 } : false}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.polygon
          points="58,8 40,18 32,38 32,57"
          fill={`url(#vt-r-${uid})`}
          initial={play ? { opacity: 0, x: 10, y: -6 } : false}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
        />
        {play && (
          <motion.path
            d="M6 8 L24 18 L32 38 L40 18 L58 8 L32 57 Z"
            stroke="#F3D678"
            strokeWidth={1}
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
          <span className={`font-display font-bold ${titleColor} ${s.title}`}>
            {SITE_CONFIG.brand.shortName}
          </span>
          <span className={`mt-1 font-semibold ${subColor} ${s.sub}`}>
            {SITE_CONFIG.brand.subName}
          </span>
        </span>
      )}
    </span>
  );
};
