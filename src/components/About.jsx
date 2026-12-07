import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, BookOpen, MapPin, Sparkles } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { ABOUT_DATA } from '../data/portfolioData';

const CARD_ICONS = [GraduationCap, BookOpen, MapPin, Sparkles];

export default function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="relative z-10 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow={ABOUT_DATA.eyebrow} heading={ABOUT_DATA.heading} />

        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Photo public/nehal.png with explicit caption */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <figure className="glass-acrylic glass-acrylic-hover overflow-hidden rounded-3xl p-3">
              <div className="relative overflow-hidden rounded-2xl bg-[#070B1E]">
                <img
                  src={ABOUT_DATA.photo}
                  alt={ABOUT_DATA.photoAlt}
                  loading="lazy"
                  decoding="async"
                  className="mx-auto aspect-[4/5] w-full max-w-[400px] object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#040714]/90 via-[#040714]/30 to-transparent"
                />
                <figcaption className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/35 bg-[#040714]/80 px-3.5 py-1.5 backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
                  <span className="font-mono text-xs text-slate-100">
                    {ABOUT_DATA.photoCaption}
                  </span>
                </figcaption>
              </div>
            </figure>
          </motion.div>

          {/* Right: Bio & Bento Grid */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="space-y-5 lg:col-span-7"
          >
            <div className="glass-acrylic rounded-3xl p-6 sm:p-8">
              <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                {ABOUT_DATA.bio}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {ABOUT_DATA.bentoCards.map((card, idx) => {
                const Icon = CARD_ICONS[idx % CARD_ICONS.length];
                return (
                  <div
                    key={card.label}
                    className="glass-acrylic glass-acrylic-hover rounded-2xl p-5"
                    style={{ borderLeft: `3px solid ${card.accent}` }}
                  >
                    <div className="mb-2 flex items-center gap-2">
                      <Icon className="h-4 w-4" style={{ color: card.accent }} />
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                        {card.label}
                      </span>
                    </div>
                    <p className="text-sm font-medium leading-snug text-white sm:text-[15px]">
                      {card.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
