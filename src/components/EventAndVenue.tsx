import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, Clock, MapPin, Copy, Check, Navigation, Phone, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { ClipReveal, Magnetic, TiltCard } from './motion/MotionKit';

export const EventAndVenue: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const { event, venue, contact } = SITE_CONFIG;

  const fullAddress = `${venue.name}, ${venue.addressLine}`;
  const directionsEnabled = Boolean(venue.isAddressConfirmed && venue.googleMapsUrl);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="event-venue" className="overflow-x-clip py-14 sm:py-18 border-t border-[#E6DFD1] bg-[#F5F1E8]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B88622]">
            Ceremony &amp; Location
          </p>
          <ClipReveal className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#182458]">
            Inauguration Details &amp; Venue
          </ClipReveal>
        </motion.div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {/* Card 1: Ceremony Card */}
          <TiltCard
            as="article"
            initial={prefersReducedMotion ? false : { opacity: 0, x: -40, rotateY: 12 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl border border-[#C8962E]/35 bg-white p-6 sm:p-8 shadow-xs transition-shadow hover:shadow-md"
          >
            <span className="inline-block rounded-full bg-[#FAF8F4] border border-[#C8962E]/35 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#8A6418]">
              Inauguration Ceremony
            </span>

            <h3 className="mt-4 font-display text-xl font-bold text-[#182458]">{event.title}</h3>

            <ul className="mt-4 space-y-2.5 text-sm text-[#424D66]">
              <li className="flex items-center gap-2.5">
                <Calendar className="h-4 w-4 shrink-0 text-[#B88622]" aria-hidden="true" />
                <span className="font-semibold text-[#182458]">{event.displayDate}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#B88622]" aria-hidden="true" />
                <span className="font-semibold text-[#8A6418]">{event.displayTime}</span>
              </li>
            </ul>

            <p className="mt-5 border-t border-slate-100 pt-4 text-xs leading-relaxed text-[#556078]">
              <strong>Highlights:</strong> Guest Welcome • Ribbon-Cutting Ceremony • Institute &amp;
              Course Overview • Refreshments.
            </p>
          </TiltCard>

          {/* Card 2: Royal Navy Venue Card */}
          <TiltCard
            as="article"
            initial={prefersReducedMotion ? false : { opacity: 0, x: 40, rotateY: -12 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl border border-[#182458] bg-[#182458] p-6 sm:p-8 text-white shadow-md transition-shadow hover:shadow-xl"
          >
            <span className="inline-block rounded-full border border-[#F3D678]/40 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#F3D678]">
              The Venue
            </span>

            <h3 className="mt-4 font-display text-xl font-bold text-white">{venue.name}</h3>
            <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-slate-200">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F3D678]" aria-hidden="true" />
              <span>{venue.addressLine}</span>
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {directionsEnabled && (
                <Magnetic>
                <motion.a
                  href={venue.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F3D678] px-4 py-2 text-xs font-bold text-[#182458] shadow-xs transition hover:bg-[#fae28c]"
                >
                  <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Get Directions</span>
                </motion.a>
                </Magnetic>
              )}

              <motion.button
                type="button"
                onClick={copyAddress}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#F3D678]" aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </motion.button>
            </div>

            {(contact.phoneDisplay || contact.email) && (
              <div className="mt-5 flex flex-wrap gap-4 border-t border-white/15 pt-4 text-xs text-slate-200">
                {contact.phoneDisplay && (
                  <a
                    href={contact.phoneHref}
                    className="inline-flex items-center gap-1.5 hover:text-[#F3D678]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#F3D678]" aria-hidden="true" />
                    <span>{contact.phoneDisplay}</span>
                  </a>
                )}
                {contact.email && (
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#F3D678]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#F3D678]" aria-hidden="true" />
                    <span>{contact.email}</span>
                  </a>
                )}
              </div>
            )}
          </TiltCard>
        </div>
      </div>
    </section>
  );
};
