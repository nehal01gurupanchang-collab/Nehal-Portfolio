import { motion, useReducedMotion } from 'framer-motion';
import { Award, ExternalLink, Calendar } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { CERTIFICATIONS_DATA } from '../data/portfolioData';

export default function Certifications() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="certifications" className="relative z-10 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow={CERTIFICATIONS_DATA.eyebrow}
          heading={CERTIFICATIONS_DATA.heading}
        />

        <div className="grid gap-6 md:grid-cols-2">
          {CERTIFICATIONS_DATA.items.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-acrylic glass-acrylic-hover flex flex-col justify-between rounded-3xl p-6 sm:p-8"
              style={{ borderTop: `3px solid ${cert.accent}` }}
            >
              <div>
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15"
                    style={{ backgroundColor: `${cert.accent}20` }}
                  >
                    <Award className="h-5 w-5" style={{ color: cert.accent }} />
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 font-mono text-xs text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-slate-400" />
                    {cert.date}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold leading-snug text-white sm:text-2xl">
                  {cert.title}
                </h3>

                <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-slate-300">
                  {cert.issuer} • {cert.platform}
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 font-mono text-xs font-semibold text-white transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                  style={{
                    borderColor: `${cert.accent}70`,
                    backgroundColor: `${cert.accent}22`,
                  }}
                >
                  <span>{CERTIFICATIONS_DATA.verifyLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
