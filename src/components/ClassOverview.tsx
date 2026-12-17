import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { ClipReveal, TiltCard } from './motion/MotionKit';

const CORE_COURSES = [
  {
    title: 'Python & AI / ML',
    subtitle: 'Python, FastAPI, Machine Learning & Generative AI',
    logo: './tech-icons/python.svg',
  },
  {
    title: 'Java & Spring Boot',
    subtitle: 'Core Java, OOP, JDBC, Hibernate & Enterprise APIs',
    logo: './tech-icons/java.svg',
  },
  {
    title: 'Data Science & Analytics',
    subtitle: 'SQL, Pandas, Power BI, Excel & Data Visualization',
    logo: './tech-icons/jupyter.svg',
  },
  {
    title: 'Data Engineering',
    subtitle: 'PostgreSQL, MongoDB, Spark, Airflow & ETL Pipelines',
    logo: './tech-icons/postgresql.svg',
  },
  {
    title: 'Full-Stack Development',
    subtitle: 'React, TypeScript, Node.js & Modern Web Apps',
    logo: './tech-icons/react.svg',
  },
  {
    title: 'Cloud & DevOps',
    subtitle: 'Git, Linux, Docker, AWS / Azure & Deployment',
    logo: './tech-icons/docker.svg',
  },
];

export const ClassOverview: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="courses" className="py-14 sm:py-18 paper-grid border-t border-[#E6DFD1]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B88622]">
            About the Institute
          </p>
          <ClipReveal className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#182458]">
            Practical IT Training &amp; Software Development
          </ClipReveal>
          <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#4A556E]">
            Vertex Technologies bridges academic learning and real industry skills through hands-on
            programming, live project building, and custom software engineering.
          </p>
        </motion.div>

        {/* 6 Clean Course Cards with Stagger + Lift */}
        <div className="mt-9 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_COURSES.map((course, idx) => (
            <TiltCard
              key={course.title}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 40, rotateX: 14 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, delay: (idx % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group flex items-start gap-3.5 rounded-2xl border border-[#E6DFD1] bg-white p-4 shadow-2xs transition-colors hover:border-[#C8962E]/70 hover:shadow-md"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F4] border border-slate-200/80 p-2 transition-transform duration-300 group-hover:scale-110">
                <img
                  src={course.logo}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-display text-sm sm:text-base font-bold text-[#182458]">
                  {course.title}
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-[#556078]">{course.subtitle}</p>
              </div>
            </TiltCard>
          ))}
        </div>

        {/* Compact Credibility & Experience Strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#C8962E]/35 bg-white px-5 py-4 shadow-2xs"
        >
          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-medium text-[#182458]">
            {SITE_CONFIG.brand.credentials.map((c) => (
              <span key={c.id} className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#B88622]" aria-hidden="true" />
                <span>{c.title}</span>
              </span>
            ))}
          </div>

          <div className="flex items-center gap-5 text-xs sm:text-sm">
            {SITE_CONFIG.achievements.map((stat) => (
              <div key={stat.id} className="flex items-baseline gap-1.5">
                <span className="font-display text-lg sm:text-xl font-bold text-[#182458]">
                  {String(stat.value).padStart(stat.padDigits, '0')}
                </span>
                <span className="text-[#556078] font-medium">{stat.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
