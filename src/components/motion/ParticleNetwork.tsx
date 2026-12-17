import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Canvas particle network with an optional rotating 3D wireframe
 * "vertex" structure (icosahedron) and orbiting light trails.
 * Tuned for the ivory / navy / gold palette. Pauses when off screen,
 * renders one still frame under prefers-reduced-motion.
 */
type Props = {
  className?: string;
  polyhedron?: boolean;
  /** vertical centre of the polyhedron, 0..1 of the canvas height */
  centerY?: number;
  /** 'light' for ivory sections, 'dark' for navy sections */
  tone?: 'light' | 'dark';
  density?: number;
};

const PHI = (1 + Math.sqrt(5)) / 2;
const VERTS: [number, number, number][] = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
];
const EDGES: [number, number][] = [];
for (let i = 0; i < 12; i++)
  for (let j = i + 1; j < 12; j++) {
    const d = Math.hypot(VERTS[i][0] - VERTS[j][0], VERTS[i][1] - VERTS[j][1], VERTS[i][2] - VERTS[j][2]);
    if (Math.abs(d - 2) < 0.01) EDGES.push([i, j]);
  }

function rotate([x, y, z]: [number, number, number], a: number, b: number): [number, number, number] {
  let c = Math.cos(a), s = Math.sin(a);
  [x, z] = [x * c - z * s, x * s + z * c];
  c = Math.cos(b); s = Math.sin(b);
  [y, z] = [y * c - z * s, y * s + z * c];
  return [x, y, z];
}

export const ParticleNetwork: React.FC<Props> = ({
  className = '',
  polyhedron = false,
  centerY = 0.5,
  tone = 'light',
  density = 1,
}) => {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    // palette
    const line = tone === 'light' ? '24,36,88' : '243,214,120';
    const dot = tone === 'light' ? '24,36,88' : '255,255,255';
    const gold = '200,150,46';
    const node = tone === 'light' ? '#182458' : '#FFF6D8';

    let W = 0, H = 0, raf = 0, visible = true;
    let mx = 0, my = 0, tx = 0, ty = 0;
    const t0 = performance.now();
    type P = { x: number; y: number; z: number; vx: number; vy: number };
    let pts: P[] = [];

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(100, ((W * H) / (W < 700 ? 15000 : 11000)) * density));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        z: Math.random() * 0.8 + 0.2,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
      }));
    };

    const frame = (now: number) => {
      const t = (now - t0) / 1000;
      tx += (mx - tx) * 0.05;
      ty += (my - ty) * 0.05;
      ctx.clearRect(0, 0, W, H);

      const link = W < 700 ? 95 : 130;
      for (const p of pts) {
        if (!reduce) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > W) p.vx *= -1;
          if (p.y < 0 || p.y > H) p.vy *= -1;
        }
      }
      ctx.lineWidth = 0.6;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const ax = a.x + tx * 30 * a.z, ay = a.y + ty * 30 * a.z;
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const bx = b.x + tx * 30 * b.z, by = b.y + ty * 30 * b.z;
          const d = Math.hypot(ax - bx, ay - by);
          if (d < link) {
            ctx.strokeStyle = `rgba(${line},${(1 - d / link) * 0.18})`;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }
        ctx.fillStyle = i % 5 === 0 ? `rgba(${gold},${0.4 + a.z * 0.5})` : `rgba(${dot},${0.18 + a.z * 0.35})`;
        ctx.beginPath();
        ctx.arc(ax, ay, a.z * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      if (polyhedron) {
        const R = Math.min(W, H) * (W < 700 ? 0.3 : 0.32);
        const cx = W / 2 - tx * 18, cy = H * centerY - ty * 18;
        const A = t * 0.18 + tx * 0.4, B = t * 0.11 + 0.5 + ty * 0.3;
        const pr = VERTS.map((v) => {
          const [x, y, z] = rotate(v, A, B);
          const k = 3.2 / (3.2 + z * 0.55);
          return [cx + (x * R) / 1.9 * k, cy + (y * R) / 1.9 * k, z] as const;
        });
        for (const [i, j] of EDGES) {
          const a = pr[i], b = pr[j];
          const depth = ((a[2] + b[2]) / 2 + 1.9) / 3.8;
          const g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]);
          g.addColorStop(0, `rgba(${gold},${0.1 + depth * 0.45})`);
          g.addColorStop(1, `rgba(${line},${0.06 + depth * 0.3})`);
          ctx.strokeStyle = g;
          ctx.lineWidth = 0.6 + depth * 1.2;
          ctx.beginPath();
          ctx.moveTo(a[0], a[1]);
          ctx.lineTo(b[0], b[1]);
          ctx.stroke();
        }
        // inner counter-rotating core
        const r2 = R * 0.42;
        ctx.lineWidth = 0.7;
        ctx.strokeStyle = `rgba(${line},0.1)`;
        for (const [i, j] of EDGES) {
          const a = rotate(VERTS[i], -A * 1.4, B * 0.8), b = rotate(VERTS[j], -A * 1.4, B * 0.8);
          ctx.beginPath();
          ctx.moveTo(cx + (a[0] * r2) / 1.9, cy + (a[1] * r2) / 1.9);
          ctx.lineTo(cx + (b[0] * r2) / 1.9, cy + (b[1] * r2) / 1.9);
          ctx.stroke();
        }
        // glowing vertices
        for (const p of pr) {
          const d = (p[2] + 1.9) / 3.8, rr = 1.4 + d * 2.8;
          const gl = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], rr * 4);
          gl.addColorStop(0, `rgba(${gold},${0.2 + d * 0.5})`);
          gl.addColorStop(1, `rgba(${gold},0)`);
          ctx.fillStyle = gl;
          ctx.beginPath();
          ctx.arc(p[0], p[1], rr * 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = node;
          ctx.globalAlpha = 0.35 + d * 0.5;
          ctx.beginPath();
          ctx.arc(p[0], p[1], rr * 0.55, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
        // orbiting light trails
        ctx.lineWidth = 1.2;
        for (let k = 0; k < 2; k++) {
          const ph = t * 0.6 + k * Math.PI;
          ctx.beginPath();
          for (let s = 0; s < 40; s++) {
            const u = ph - s * 0.04;
            const x = cx + Math.cos(u) * R * 1.35;
            const y = cy + Math.sin(u) * R * 0.42 * (k ? -1 : 1);
            if (s) ctx.lineTo(x, y);
            else ctx.moveTo(x, y);
          }
          ctx.strokeStyle = k ? `rgba(${line},0.25)` : `rgba(${gold},0.45)`;
          ctx.stroke();
        }
      }

      if (!reduce && visible) raf = requestAnimationFrame(frame);
    };

    size();
    const ro = new ResizeObserver(() => {
      size();
      if (reduce) frame(performance.now());
    });
    ro.observe(cv);

    const fine = window.matchMedia('(pointer: fine)').matches;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };
    if (fine && !reduce) window.addEventListener('pointermove', onMove);

    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was && !reduce) raf = requestAnimationFrame(frame);
    });
    io.observe(cv);

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, [reduce, polyhedron, centerY, tone, density]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
};
