import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, Calendar } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { JOURNEY_EDUCATION_DATA } from '../data/portfolioData';

export default function JourneyEducation() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="journey" className="relative z-10 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow={JOURNEY_EDUCATION_DATA.eyebrow}
          heading={JOURNEY_EDUCATION_DATA.heading}
        />

        {/* Education cards */}
        <div className="mb-10 grid gap-6 md:grid-cols-2">
          {JOURNEY_EDUCATION_DATA.education.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-acrylic glass-acrylic-hover rounded-3xl p-6 sm:p-8"
              style={{ borderLeft: `4px solid ${edu.accent}` }}
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15"
                  style={{ backgroundColor: `${edu.accent}20` }}
                >
                  <GraduationCap className="h-5 w-5" style={{ color: edu.accent }} />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.06] px-3.5 py-1 font-mono text-xs text-slate-200">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  {edu.period}
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                {edu.degree}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-sky-200 sm:text-base">
                {edu.field}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {edu.institution}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Chronological Journey timeline */}
        <div className="relative pl-6 sm:pl-8">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2 top-2 w-[2px] rounded-full bg-gradient-to-b from-[#00A4EF] via-[#A855F7] to-[#7FBA00] sm:left-3"
          />

          <div className="space-y-4">
            {JOURNEY_EDUCATION_DATA.milestones.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="glass-acrylic glass-acrylic-hover relative rounded-2xl p-5 sm:p-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[23px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[#040714] sm:-left-[27px]"
                  style={{
                    backgroundColor: item.accent,
                    boxShadow: `0 0 12px ${item.accent}`,
                  }}
                />

                <span
                  className="inline-block rounded-full border px-3 py-0.5 font-mono text-[11px] uppercase tracking-[0.14em]"
                  style={{
                    borderColor: `${item.accent}55`,
                    backgroundColor: `${item.accent}16`,
                    color: item.accent,
                  }}
                >
                  {item.tag}
                </span>

                <h3 className="mt-2.5 font-display text-lg font-bold text-white sm:text-xl">
                  {item.title}
                </h3>

                <p className="mt-1 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {item.detail}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
