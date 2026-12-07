import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, TrainFront } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { DELHI_VISIT_DATA } from '../data/portfolioData';

export default function DelhiVisit() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="delhi-visit" className="relative z-10 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow={DELHI_VISIT_DATA.eyebrow}
          heading={DELHI_VISIT_DATA.heading}
        />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="glass-acrylic overflow-hidden rounded-3xl p-3 sm:p-4"
        >
          <div className="relative overflow-hidden rounded-2xl bg-[#050817]">
            <div className="aspect-[16/9] max-h-[500px] w-full overflow-hidden">
              <img
                src={DELHI_VISIT_DATA.image}
                alt={DELHI_VISIT_DATA.imageAlt}
                loading="lazy"
                decoding="async"
                className={`h-full w-full object-cover ${
                  prefersReducedMotion ? '' : 'animate-ken-burns'
                }`}
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040714] via-[#040714]/20 to-transparent"
            />

            <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#040714]/75 px-3.5 py-1.5 backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5 text-[#FFB900]" />
              <span className="font-mono text-xs text-slate-100">
                {DELHI_VISIT_DATA.locationLabel}
              </span>
            </div>

            <div className="relative z-10 bg-[#040714]/85 px-4 pb-3 pt-4 backdrop-blur-md sm:px-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <TrainFront className="h-4 w-4 text-[#00A4EF]" />
                  <span className="font-display text-lg font-bold text-white sm:text-xl">
                    {DELHI_VISIT_DATA.landmarkLabel}
                  </span>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
                  Metro Line Active
                </span>
              </div>

              <div className="relative h-11 w-full overflow-hidden rounded-xl border border-white/10 bg-[#070E24]/90">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-2 h-[2px] bg-gradient-to-r from-[#00A4EF]/45 via-[#A855F7]/40 to-[#F25022]/45"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-2 border-t border-white/10 bg-white/[0.03]"
                />

                <div
                  aria-hidden="true"
                  className={`absolute bottom-2.5 left-0 w-72 sm:w-96 ${
                    prefersReducedMotion ? 'translate-x-[40%]' : 'animate-metro-train'
                  }`}
                >
                  <svg viewBox="0 0 360 32" fill="none" className="h-7 w-full">
                    <polygon points="348,18 360,12 360,26 348,22" fill="#FFB900" fillOpacity="0.45" />
                    <rect x="4" y="6" width="106" height="20" rx="5" fill="#CBD5E1" />
                    <rect x="4" y="19" width="106" height="3" fill="#00A4EF" />
                    <rect x="14" y="10" width="16" height="7" rx="1.5" fill="#0F172A" />
                    <rect x="36" y="10" width="16" height="7" rx="1.5" fill="#0F172A" />
                    <rect x="58" y="10" width="16" height="7" rx="1.5" fill="#0F172A" />
                    <rect x="80" y="10" width="16" height="7" rx="1.5" fill="#0F172A" />
                    <rect x="110" y="14" width="6" height="8" fill="#475569" />
                    <rect x="116" y="6" width="108" height="20" rx="4" fill="#E2E8F0" />
                    <rect x="116" y="19" width="108" height="3" fill="#A855F7" />
                    <rect x="126" y="10" width="16" height="7" rx="1.5" fill="#0F172A" />
                    <rect x="148" y="10" width="16" height="7" rx="1.5" fill="#0F172A" />
                    <rect x="170" y="10" width="16" height="7" rx="1.5" fill="#0F172A" />
                    <rect x="192" y="10" width="16" height="7" rx="1.5" fill="#0F172A" />
                    <path d="M162 6 L170 1 L178 6" stroke="#94A3B8" strokeWidth="1.4" />
                    <rect x="224" y="14" width="6" height="8" fill="#475569" />
                    <path d="M230 6 H334 C343 6 349 12 350 20 V26 H230 V6 Z" fill="#F8FAFC" />
                    <path d="M230 19 H349 V22 H230 Z" fill="#00A4EF" />
                    <rect x="242" y="10" width="16" height="7" rx="1.5" fill="#0F172A" />
                    <rect x="264" y="10" width="16" height="7" rx="1.5" fill="#0F172A" />
                    <rect x="286" y="10" width="16" height="7" rx="1.5" fill="#0F172A" />
                    <path d="M316 9 H333 C338 9 342 12 343 16 H316 V9 Z" fill="#0B132B" />
                    <circle cx="347" cy="20" r="2.2" fill="#FFB900" />
                    <circle cx="24" cy="28" r="2.5" fill="#64748B" />
                    <circle cx="92" cy="28" r="2.5" fill="#64748B" />
                    <circle cx="136" cy="28" r="2.5" fill="#64748B" />
                    <circle cx="204" cy="28" r="2.5" fill="#64748B" />
                    <circle cx="250" cy="28" r="2.5" fill="#64748B" />
                    <circle cx="322" cy="28" r="2.5" fill="#64748B" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
