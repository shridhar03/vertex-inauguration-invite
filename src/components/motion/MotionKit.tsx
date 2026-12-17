import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from 'framer-motion';

/**
 * Shared motion system for the invitation (ported from the Vertex launch page):
 * blur-to-focus reveals, clip-path heading reveals, kinetic split text,
 * 3D tilt cards and magnetic buttons. Everything falls back to static
 * content when the visitor prefers reduced motion.
 */

const EASE_EXPO = [0.16, 1, 0.3, 1] as const;

const canHover = () =>
  typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;

/* ------------------------------------------------------------------ */
/* Reveal: fade up + 3D perspective + blur-to-focus as it scrolls in   */
/* ------------------------------------------------------------------ */
type RevealProps = HTMLMotionProps<'div'> & {
  delay?: number;
  y?: number;
  tilt?: boolean;
  blur?: boolean;
  as?: 'div' | 'article' | 'li' | 'p';
};

export const Reveal: React.FC<RevealProps> = ({
  delay = 0,
  y = 36,
  tilt = false,
  blur = false,
  as = 'div',
  children,
  style,
  ...rest
}) => {
  const reduce = useReducedMotion();
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      initial={
        reduce
          ? false
          : { opacity: 0, y, rotateX: tilt ? 10 : 0, filter: blur ? 'blur(8px)' : 'blur(0px)' }
      }
      whileInView={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, delay, ease: EASE_EXPO }}
      style={{ transformPerspective: 900, ...style }}
      {...rest}
    >
      {children}
    </Comp>
  );
};

/* ------------------------------------------------------------------ */
/* ClipReveal: heading wipes in left-to-right with a clip-path         */
/* ------------------------------------------------------------------ */
type ClipRevealProps = {
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  delay?: number;
  children: React.ReactNode;
  id?: string;
};

export const ClipReveal: React.FC<ClipRevealProps> = ({
  as = 'h2',
  className,
  delay = 0,
  children,
  id,
}) => {
  const reduce = useReducedMotion();
  const Comp = motion[as] as typeof motion.h2;
  // The outer element is what the viewport observer watches (a fully clipped
  // element never reports as visible); the inner span carries the clip wipe.
  return (
    <Comp
      id={id}
      className={className}
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
    >
      <motion.span
        className="block"
        variants={{
          hidden: { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.2 },
          show: { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, transition: { duration: 1.3, delay, ease: EASE_EXPO } },
        }}
      >
        {children}
      </motion.span>
    </Comp>
  );
};

/* ------------------------------------------------------------------ */
/* SplitText: kinetic letter or word stagger (screen readers get text) */
/* ------------------------------------------------------------------ */
type SplitTextProps = {
  text: string;
  by?: 'letter' | 'word';
  className?: string;
  delay?: number;
  stagger?: number;
  /** animate on mount (hero) instead of when scrolled into view */
  onMount?: boolean;
};

export const SplitText: React.FC<SplitTextProps> = ({
  text,
  by = 'letter',
  className,
  delay = 0,
  stagger,
  onMount = false,
}) => {
  const reduce = useReducedMotion();
  const words = text.split(' ');
  const step = stagger ?? (by === 'letter' ? 0.045 : 0.08);

  if (reduce) return <span className={className}>{text}</span>;

  const target = { opacity: 1, y: '0%', rotateX: 0, filter: 'blur(0px)' };
  const trigger = onMount
    ? { animate: target }
    : { whileInView: target, viewport: { once: true, amount: 0.6 } };

  // Each word stays unbreakable; normal spaces between words let lines wrap.
  let n = 0;
  return (
    <span className={className} aria-label={text} role="text">
      {words.map((word, wi) => (
        <React.Fragment key={`${word}-${wi}`}>
          <span aria-hidden="true" className="inline-block whitespace-nowrap overflow-hidden align-bottom pb-[0.08em]" style={{ perspective: 600 }}>
            {(by === 'letter' ? Array.from(word) : [word]).map((ch, ci) => {
              const i = n++;
              return (
                <motion.span
                  key={ci}
                  className="inline-block"
                  style={{ transformOrigin: '50% 100%' }}
                  initial={{
                    opacity: 0,
                    y: by === 'letter' ? '105%' : '40%',
                    rotateX: by === 'letter' ? -75 : 0,
                    filter: by === 'word' ? 'blur(8px)' : 'blur(0px)',
                  }}
                  {...trigger}
                  transition={{ duration: by === 'letter' ? 1.2 : 0.9, delay: delay + i * step, ease: EASE_EXPO }}
                >
                  {ch}
                </motion.span>
              );
            })}
          </span>
          {wi < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </span>
  );
};

/* ------------------------------------------------------------------ */
/* TiltCard: 3D perspective tilt that follows the pointer             */
/* ------------------------------------------------------------------ */
type TiltProps = HTMLMotionProps<'div'> & { max?: number; as?: 'div' | 'article' };

export const TiltCard: React.FC<TiltProps> = ({ max = 7, as = 'div', children, style, ...rest }) => {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rx = useSpring(useTransform(py, [-0.5, 0.5], [max, -max]), { stiffness: 180, damping: 18 });
  const ry = useSpring(useTransform(px, [-0.5, 0.5], [-max, max]), { stiffness: 180, damping: 18 });
  const Comp = motion[as] as typeof motion.div;

  const onMove = (e: React.PointerEvent) => {
    if (reduce || !canHover() || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <Comp
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900, ...style }}
      {...rest}
    >
      {children}
    </Comp>
  );
};

/* ------------------------------------------------------------------ */
/* Magnetic: element drifts toward the pointer, springs back on leave  */
/* ------------------------------------------------------------------ */
export const Magnetic: React.FC<{ children: React.ReactNode; strength?: number; className?: string }> = ({
  children,
  strength = 0.25,
  className = 'inline-block',
}) => {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const x = useSpring(0, { stiffness: 220, damping: 15 });
  const y = useSpring(0, { stiffness: 220, damping: 15 });

  const onMove = (e: React.PointerEvent) => {
    if (reduce || !canHover() || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * strength);
    y.set((e.clientY - r.top - r.height / 2) * strength * 1.4);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span ref={ref} className={className} style={{ x, y }} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </motion.span>
  );
};

/* ------------------------------------------------------------------ */
/* DrawLine: animated SVG ornament (line drawing) for dividers         */
/* ------------------------------------------------------------------ */
export const DrawDivider: React.FC<{ className?: string }> = ({ className = '' }) => {
  const reduce = useReducedMotion();
  // pathLength=1 normalises every path so a dashoffset of 1 hides it fully
  const init = reduce ? false : { strokeDashoffset: 1, opacity: 0 };
  return (
    <svg viewBox="0 0 220 16" className={`h-4 w-56 ${className}`} fill="none" aria-hidden="true">
      <motion.path
        d="M2 8 H92"
        stroke="#C8962E"
        strokeOpacity={0.6}
        strokeWidth={1}
        pathLength={1}
        strokeDasharray="1 1"
        initial={init}
        whileInView={{ strokeDashoffset: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
      />
      <motion.path
        d="M218 8 H128"
        stroke="#C8962E"
        strokeOpacity={0.6}
        strokeWidth={1}
        pathLength={1}
        strokeDasharray="1 1"
        initial={init}
        whileInView={{ strokeDashoffset: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
      />
      <motion.path
        d="M110 1 L117 8 L110 15 L103 8 Z"
        stroke="#C8962E"
        strokeWidth={1.2}
        pathLength={1}
        strokeDasharray="1 1"
        initial={init}
        whileInView={{ strokeDashoffset: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.6, ease: 'easeInOut' }}
      />
      <motion.circle
        cx="110"
        cy="8"
        r="2"
        fill="#C8962E"
        initial={reduce ? false : { scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 14 }}
      />
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* MeshGradient: slow drifting colour fields behind a section          */
/* ------------------------------------------------------------------ */
export const MeshGradient: React.FC<{ className?: string }> = ({ className = '' }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none absolute -inset-[20%] ${className}`}
      style={{
        background:
          'radial-gradient(38% 32% at 22% 28%, rgba(200,150,46,0.16), transparent 70%),' +
          'radial-gradient(34% 30% at 80% 62%, rgba(24,36,88,0.12), transparent 70%),' +
          'radial-gradient(30% 28% at 62% 12%, rgba(243,214,120,0.18), transparent 70%)',
      }}
      animate={reduce ? undefined : { x: ['0%', '4%', '0%'], y: ['0%', '-3%', '0%'], rotate: [0, 8, 0], scale: [1, 1.08, 1] }}
      transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
    />
  );
};
