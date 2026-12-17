import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { CalendarPlus, Download, Eye, RotateCcw, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { ClipReveal, TiltCard } from './motion/MotionKit';
import { downloadIcsFile, getGoogleCalendarUrl, getTargetTimestampMs } from '../utils/calendar';

interface TimeLeft {
  expired: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calcTimeLeft(targetMs: number): TimeLeft {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    expired: false,
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1_000) % 60),
  };
}

export const SaveTheDate: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const targetMs = getTargetTimestampMs();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calcTimeLeft(targetMs));
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const strokesRef = useRef(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setTimeLeft(calcTimeLeft(targetMs)), 1000);
    return () => window.clearInterval(id);
  }, [targetMs]);

  const drawGoldFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;

    ctx.globalCompositeOperation = 'source-over';
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#C8962E');
    grad.addColorStop(0.5, '#E5B84B');
    grad.addColorStop(1, '#B88622');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(255, 250, 235, 0.25)';
    for (let x = 20; x < w; x += 28) {
      for (let y = 20; y < h; y += 28) {
        ctx.beginPath();
        ctx.arc(x, y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.strokeStyle = 'rgba(255, 250, 235, 0.6)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(12, 12, w - 24, h - 24);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 17px "Space Grotesk", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SCRATCH TO REVEAL THE DATE', w / 2, h / 2 - 4);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.font = '500 12.5px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('Gently swipe across the golden seal', w / 2, h / 2 + 20);
  }, []);

  useEffect(() => {
    drawGoldFoil();
  }, [drawGoldFoil]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();

    strokesRef.current += 1;
    if (strokesRef.current > 36) {
      setRevealed(true);
    }
  };

  const resetFoil = () => {
    strokesRef.current = 0;
    setRevealed(false);
    requestAnimationFrame(drawGoldFoil);
  };

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section id="save-the-date" className="py-12 sm:py-16 border-t border-[#E6DFD1] bg-[#F5F1E8]">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="mx-auto max-w-3xl px-4 sm:px-6 text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B88622]">
          Save the Date
        </p>
        <ClipReveal className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#182458]">
          The Beginning of Something Extraordinary
        </ClipReveal>

        {/* 4 Animated Countdown Tiles */}
        {timeLeft.expired ? (
          <div className="mx-auto mt-6 max-w-lg rounded-2xl border border-[#C8962E]/40 bg-white px-6 py-5 shadow-xs">
            <p className="font-display text-base font-bold text-[#182458]">
              {SITE_CONFIG.event.postCountdownHeading}
            </p>
            <p className="mt-1 text-sm text-[#556078]">{SITE_CONFIG.event.postCountdownMessage}</p>
          </div>
        ) : (
          <div
            role="timer"
            aria-label="Inauguration Countdown"
            className="mx-auto mt-7 grid max-w-xl grid-cols-4 gap-2.5 sm:gap-4"
          >
            {units.map((u, idx) => {
              const formatted = String(u.value).padStart(2, '0');
              return (
                <TiltCard
                  key={u.label}
                  max={10}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 30, rotateX: -35 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: idx * 0.09, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-2xl border border-[#C8962E]/35 bg-white px-2 py-4 sm:py-5 shadow-xs overflow-hidden"
                >
                  <div className="relative h-8 sm:h-10 flex items-center justify-center">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={formatted}
                        initial={prefersReducedMotion ? false : { y: 12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={prefersReducedMotion ? undefined : { y: -12, opacity: 0 }}
                        transition={{ duration: 0.24, ease: 'easeOut' }}
                        className="font-display text-2xl sm:text-4xl font-bold tabular-nums text-[#182458]"
                      >
                        {formatted}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <div className="mt-1 text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-[#8A6418]">
                    {u.label}
                  </div>
                </TiltCard>
              );
            })}
          </div>
        )}

        {/* Interactive Gold Scratch-Off Card */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="mx-auto mt-8 max-w-md rounded-3xl border border-[#C8962E]/35 bg-white p-5 sm:p-7 shadow-sm"
        >
          <motion.div
            animate={
              revealed && !prefersReducedMotion
                ? { scale: [1, 1.025, 1], transition: { duration: 0.45 } }
                : { scale: 1 }
            }
            className="relative overflow-hidden rounded-2xl border border-[#C8962E]/35 bg-[#FAF8F4] px-5 py-7"
          >
            <div className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#B88622]">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>Save the Date</span>
            </div>
            <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#182458]">
              {SITE_CONFIG.event.shortDate}
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.22em] text-[#8A6418]">
              {SITE_CONFIG.event.dayOfWeek} &nbsp;•&nbsp; {SITE_CONFIG.event.displayTime}
            </p>
            <p className="mt-2 text-xs sm:text-sm text-[#556078]">
              Fortune Plaza, Kamathipura, Satara
            </p>

            <canvas
              ref={canvasRef}
              width={420}
              height={180}
              aria-label="Scratch golden seal to reveal inauguration date"
              onPointerDown={(e) => {
                drawingRef.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                scratchAt(e.clientX, e.clientY);
              }}
              onPointerMove={(e) => {
                if (drawingRef.current) scratchAt(e.clientX, e.clientY);
              }}
              onPointerUp={() => {
                drawingRef.current = false;
              }}
              onPointerCancel={() => {
                drawingRef.current = false;
              }}
              className={`absolute inset-0 h-full w-full touch-none cursor-crosshair transition-opacity duration-500 ${
                revealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            />
          </motion.div>

          <div className="mt-3 flex items-center justify-between text-xs font-medium">
            <button
              type="button"
              onClick={() => setRevealed(true)}
              disabled={revealed}
              className="inline-flex items-center gap-1 text-[#182458] hover:underline disabled:opacity-40 cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reveal Instantly</span>
            </button>
            <button
              type="button"
              onClick={resetFoil}
              className="inline-flex items-center gap-1 text-[#647087] hover:text-[#182458] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Seal</span>
            </button>
          </div>

          {/* Calendar Links */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 border-t border-slate-100 pt-5">
            <motion.a
              href={getGoogleCalendarUrl()}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#182458] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#23347A]"
            >
              <CalendarPlus className="h-3.5 w-3.5 text-[#F3D678]" aria-hidden="true" />
              <span>Google Calendar</span>
            </motion.a>
            <motion.button
              type="button"
              onClick={downloadIcsFile}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#182458]/25 bg-white px-4 py-2 text-xs font-semibold text-[#182458] transition hover:border-[#182458] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download .ICS</span>
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};
