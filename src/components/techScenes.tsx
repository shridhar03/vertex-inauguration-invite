import React from 'react';
import { motion } from 'framer-motion';

/**
 * Small looping illustrations for the technology cards, one everyday example
 * each. All share a 240×120 canvas on a navy panel. The markup is drawn in its
 * finished state, so a scene with `play` off still reads as a complete picture.
 */

export type SceneName = 'face' | 'payment' | 'chart' | 'pipeline' | 'delivery' | 'cloud';

type SceneProps = { play: boolean };

const GOLD = '#F3D678';
const GOLD_DEEP = '#C8962E';
const WHITE = '#FFFFFF';
const NAVY = '#182458';
const SOFT = 'rgba(255,255,255,0.16)';
const LINE = 'rgba(255,255,255,0.45)';

/**
 * Every moving part needs this as `initial`. Framer Motion measures an SVG
 * element once, on mount, and only if it already has a transform; without it,
 * later x / y / scale / rotate keyframes are silently dropped.
 */
const REST = { x: 0, y: 0, scale: 1, scaleY: 1, rotate: 0 };

const loop = (duration: number, delay = 0, repeatDelay = 0) => ({
  duration,
  delay,
  repeatDelay,
  repeat: Infinity,
  ease: 'easeInOut' as const,
});

const Tick: React.FC<{ cx: number; cy: number }> = ({ cx, cy }) => (
  <>
    <circle cx={cx} cy={cy} r={11} fill={GOLD} />
    <path
      d={`M${cx - 5} ${cy} l3.5 4 l6.5 -8`}
      stroke={NAVY}
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>
);

/** AI: a photo is scanned and the face is recognised */
const FaceScene: React.FC<SceneProps> = ({ play }) => (
  <>
    <rect x={80} y={14} width={80} height={92} rx={10} fill={SOFT} />
    <circle cx={120} cy={50} r={17} fill={WHITE} />
    <path d="M92 98 a28 26 0 0 1 56 0 Z" fill={WHITE} />
    <circle cx={114} cy={48} r={2} fill={NAVY} />
    <circle cx={126} cy={48} r={2} fill={NAVY} />
    <path d="M113 56 q7 6 14 0" stroke={NAVY} strokeWidth={2} strokeLinecap="round" />
    <motion.path
      d="M94 38 V26 H106 M134 26 H146 V38 M146 64 V76 H134 M106 76 H94 V64"
      stroke={GOLD}
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={REST}
      animate={play ? { scale: [1.16, 1, 1, 1.16] } : undefined}
      transition={loop(3.6)}
    />
    <motion.rect
      x={84}
      y={22}
      width={72}
      height={2.5}
      rx={1}
      fill={GOLD}
      opacity={0}
      initial={REST}
      animate={play ? { y: [0, 76, 0], opacity: [0.9, 0.9, 0] } : undefined}
      transition={loop(3.6)}
    />
    <motion.g
      initial={REST}
      animate={play ? { scale: [0, 0, 1, 1, 0] } : undefined}
      transition={{ ...loop(3.6), times: [0, 0.45, 0.58, 0.92, 1] }}
    >
      <Tick cx={176} cy={30} />
    </motion.g>
  </>
);

/** Business software: a card meets the machine and the payment is approved */
const PaymentScene: React.FC<SceneProps> = ({ play }) => (
  <>
    <rect x={134} y={18} width={62} height={86} rx={9} fill={WHITE} />
    <rect x={143} y={27} width={44} height={26} rx={4} fill={NAVY} />
    {[0, 1, 2].map((r) =>
      [0, 1, 2].map((c) => (
        <rect key={`${r}${c}`} x={144 + c * 15} y={62 + r * 12} width={11} height={7} rx={2} fill="#C9CFDF" />
      )),
    )}
    <motion.g
      initial={REST}
      animate={play ? { x: [-26, 0, 0, -26] } : undefined}
      transition={{ ...loop(3.4), times: [0, 0.3, 0.8, 1] }}
    >
      <rect x={56} y={42} width={70} height={44} rx={6} fill={GOLD} />
      <rect x={56} y={51} width={70} height={8} fill={GOLD_DEEP} />
      <rect x={64} y={70} width={26} height={5} rx={2} fill={WHITE} />
    </motion.g>
    <motion.g
      initial={REST}
      animate={play ? { scale: [0, 0, 1, 1, 0] } : undefined}
      transition={{ ...loop(3.4), times: [0, 0.34, 0.46, 0.85, 1] }}
    >
      <Tick cx={165} cy={40} />
    </motion.g>
  </>
);

/** Data analysis: sales bars rise and a best seller stands out */
const ChartScene: React.FC<SceneProps> = ({ play }) => {
  const bars = [30, 44, 36, 58, 74];
  return (
    <>
      <path d="M52 16 V102 H190" stroke={LINE} strokeWidth={2} strokeLinecap="round" />
      {bars.map((h, i) => (
        <motion.rect
          key={h}
          x={64 + i * 25}
          y={100 - h}
          width={16}
          height={h}
          rx={3}
          fill={i === 4 ? GOLD : WHITE}
          style={{ originY: 1 }}
          initial={REST}
          animate={play ? { scaleY: [0.15, 1, 1, 0.15] } : undefined}
          transition={{ ...loop(4, i * 0.12), times: [0, 0.3, 0.85, 1] }}
        />
      ))}
      <motion.path
        d="M172 6 l2.6 5.4 5.9 .8 -4.3 4.1 1 5.9 -5.2 -2.8 -5.2 2.8 1 -5.9 -4.3 -4.1 5.9 -.8 Z"
        fill={GOLD}
        initial={REST}
        animate={play ? { scale: [0, 0, 1.2, 1, 0], rotate: [0, 0, 20, 0, 0] } : undefined}
        transition={{ ...loop(4, 0.48), times: [0, 0.28, 0.4, 0.8, 1] }}
      />
    </>
  );
};

/** Data engineering: scattered information flows through pipes into one store */
const PipelineScene: React.FC<SceneProps> = ({ play }) => {
  const ys = [26, 60, 94];
  return (
    <>
      {ys.map((y) => (
        <g key={y}>
          <path d={`M58 ${y} H104 L132 60 H160`} stroke={SOFT} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
          <rect x={34} y={y - 10} width={24} height={20} rx={4} fill={WHITE} />
          <path d={`M39 ${y - 3} H53 M39 ${y + 3} H48`} stroke={NAVY} strokeWidth={2} strokeLinecap="round" />
        </g>
      ))}
      {ys.map((y, i) =>
        [0, 1].map((n) => (
          <motion.circle
            key={`${y}-${n}`}
            cx={64}
            cy={y}
            r={3.6}
            fill={GOLD}
            initial={REST}
            animate={play ? { x: [0, 40, 68, 98], y: [0, 0, 60 - y, 60 - y], opacity: [0, 1, 1, 0] } : undefined}
            transition={{ ...loop(2.4, i * 0.35 + n * 1.2), ease: 'linear', times: [0, 0.4, 0.7, 1] }}
          />
        )),
      )}
      <path d="M160 36 V84 a22 8 0 0 0 44 0 V36 Z" fill={WHITE} />
      <ellipse cx={182} cy={36} rx={22} ry={8} fill={GOLD} />
      <path d="M160 52 a22 8 0 0 0 44 0 M160 68 a22 8 0 0 0 44 0" stroke="#AEB7CF" strokeWidth={2} />
    </>
  );
};

/** Websites & apps: tap "order" on a phone and the parcel travels home */
const DeliveryScene: React.FC<SceneProps> = ({ play }) => (
  <>
    <rect x={34} y={14} width={48} height={92} rx={8} fill={WHITE} />
    <rect x={40} y={24} width={36} height={30} rx={4} fill="#DDE2EE" />
    <path d="M47 42 a11 11 0 0 1 22 0 Z" fill={GOLD_DEEP} />
    <path d="M44 45 H72" stroke={NAVY} strokeWidth={2} strokeLinecap="round" />
    <path d="M42 64 H74 M42 71 H62" stroke="#AEB7CF" strokeWidth={3} strokeLinecap="round" />
    <motion.rect
      x={41}
      y={82}
      width={34}
      height={13}
      rx={6.5}
      fill={GOLD}
      initial={REST}
      animate={play ? { scale: [1, 0.86, 1, 1] } : undefined}
      transition={{ ...loop(3.6), times: [0, 0.07, 0.15, 1] }}
    />
    <path d="M94 88 H160" stroke={LINE} strokeWidth={2} strokeDasharray="2 7" strokeLinecap="round" />
    <path d="M158 62 L184 38 L210 62" stroke={GOLD} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M165 62 L184 45 L203 62 V96 H165 Z" fill={WHITE} />
    <rect x={178} y={74} width={13} height={22} rx={2} fill={NAVY} />
    <motion.g
      initial={REST}
      animate={play ? { x: [-26, -26, 28, 28], opacity: [0, 1, 1, 0] } : undefined}
      transition={{ ...loop(3.6), times: [0, 0.2, 0.82, 1] }}
    >
      <rect x={112} y={64} width={20} height={18} rx={3} fill={GOLD} />
      <path d="M122 64 V82 M112 70 H132" stroke={GOLD_DEEP} strokeWidth={2} />
    </motion.g>
  </>
);

/** Cloud: photos float up from the phone and stay safe */
const CloudScene: React.FC<SceneProps> = ({ play }) => (
  <>
    <rect x={88} y={84} width={64} height={30} rx={6} fill={WHITE} />
    <rect x={94} y={89} width={46} height={20} rx={2} fill="#DDE2EE" />
    <circle cx={146} cy={99} r={2} fill={NAVY} />
    {[0, 1, 2].map((i) => (
      <motion.g
        key={i}
        initial={REST}
        animate={play ? { y: [26, 0, -22], opacity: [0, 1, 0] } : undefined}
        transition={loop(2.7, i * 0.9)}
      >
        <rect x={90 + i * 22} y={62} width={16} height={14} rx={2.5} fill={GOLD} />
        <path d={`M${92 + i * 22} 74 l4.5 -5 3 3 2 -2 3 4 Z`} fill={GOLD_DEEP} />
      </motion.g>
    ))}
    <motion.g initial={REST} animate={play ? { y: [0, -3, 0] } : undefined} transition={loop(4)}>
      <path
        d="M88 54 a16 16 0 0 1 3 -31.5 a24 24 0 0 1 45 -5 a18.5 18.5 0 0 1 14 36.5 Z"
        fill={WHITE}
      />
      <path d="M120 22 l11 4 v8 c0 7 -5 11 -11 14 c-6 -3 -11 -7 -11 -14 v-8 Z" fill={NAVY} />
      <path d="M115 34 l4 4 6.5 -7.5" stroke={GOLD} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
    </motion.g>
  </>
);

const SCENES: Record<SceneName, React.FC<SceneProps>> = {
  face: FaceScene,
  payment: PaymentScene,
  chart: ChartScene,
  pipeline: PipelineScene,
  delivery: DeliveryScene,
  cloud: CloudScene,
};

export const TechScene: React.FC<SceneProps & { name: SceneName }> = ({ name, play }) => {
  const Scene = SCENES[name];
  return (
    <svg viewBox="0 0 240 120" fill="none" aria-hidden="true" className="block h-auto w-full">
      <Scene play={play} />
    </svg>
  );
};
