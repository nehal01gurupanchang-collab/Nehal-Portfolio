import { motion, useReducedMotion } from 'framer-motion';
import { Users, Calendar } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { EXPERIENCE_DATA } from '../data/portfolioData';

export default function Experience() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="experience" className="relative z-10 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow={EXPERIENCE_DATA.eyebrow}
          heading={EXPERIENCE_DATA.heading}
        />

        <div className="grid gap-6">
          {EXPERIENCE_DATA.items.map((item) => (
            <motion.article
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="glass-acrylic glass-acrylic-hover rounded-3xl p-6 sm:p-8"
              style={{ borderLeft: `4px solid ${item.accent}` }}
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15"
                    style={{ backgroundColor: `${item.accent}1E` }}
                  >
                    <Users className="h-5 w-5" style={{ color: item.accent }} />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-base font-medium text-slate-200">
                      {item.organization}
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 font-mono text-xs text-slate-200 sm:self-center">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor: item.accent,
                      boxShadow: `0 0 10px ${item.accent}`,
                    }}
                  />
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  <span>{item.period}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
