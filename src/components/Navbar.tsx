import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { VertexLogo } from './VertexLogo';

const NAV_LINKS = [
  { label: 'Invitation', href: '#invitation' },
  { label: 'Save the Date', href: '#save-the-date' },
  { label: 'Technology', href: '#technology' },
  { label: 'Courses', href: '#courses' },
  { label: 'Event & Venue', href: '#event-venue' },
];

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <motion.header
      initial={reduce ? false : { y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
     className="sticky top-0 z-40 border-b border-[#C8962E]/40 bg-[#182458]/95 text-white backdrop-blur-md shadow-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-2.5 sm:px-6">
        <a href="#invitation" aria-label="Vertex Technologies">
          <VertexLogo size="sm" tone="light-on-dark" />
        </a>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-200 transition hover:text-[#F3D678]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle Menu"
          className="inline-flex md:hidden items-center justify-center rounded-lg border border-white/20 p-1.5 text-white"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-white/15 bg-[#182458] px-4 py-3"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-100 hover:bg-white/10"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </motion.header>
  );
};
