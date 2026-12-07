import { motion, useReducedMotion } from 'framer-motion';
import { BarChart3, FileSpreadsheet } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { PROJECTS_DATA } from '../data/portfolioData';

const TAG_ACCENTS = ['#00A4EF', '#7FBA00', '#FFB900', '#A855F7', '#F25022'];

export default function Projects() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="projects" className="relative z-10 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow={PROJECTS_DATA.eyebrow}
          heading={PROJECTS_DATA.heading}
        />

        <div className="grid gap-8">
          {PROJECTS_DATA.items.map((project) => (
            <motion.article
              key={project.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="glass-acrylic glass-acrylic-hover overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10"
            >
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="space-y-5 lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-3.5 py-1 font-mono text-xs text-sky-200">
                    <FileSpreadsheet className="h-3.5 w-3.5 text-[#38BDF8]" />
                    <span>{project.subtitle}</span>
                  </div>

                  <h3 className="font-display text-3xl font-bold text-white sm:text-4xl">
                    {project.title}
                  </h3>

                  <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2.5 pt-1">
                    {project.tags.map((tag, idx) => {
                      const color = TAG_ACCENTS[idx % TAG_ACCENTS.length];
                      return (
                        <span
                          key={tag}
                          className="rounded-xl border px-3.5 py-1.5 font-mono text-xs font-medium text-slate-100"
                          style={{
                            borderColor: `${color}55`,
                            backgroundColor: `${color}16`,
                          }}
                        >
                          {tag}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-2xl border border-white/12 bg-[#050817]/90 p-5 shadow-inner">
                    <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                      <div className="flex items-center gap-2">
                        <BarChart3 className="h-4 w-4 text-[#A855F7]" />
                        <span className="font-mono text-xs text-slate-300">
                          Pandas groupby() • Matplotlib
                        </span>
                      </div>
                      <div className="flex gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#F25022]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#FFB900]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#7FBA00]" />
                      </div>
                    </div>

                    <svg
                      viewBox="0 0 320 170"
                      className="h-44 w-full"
                      role="img"
                      aria-label="Illustrative bar and trend chart representing grouped CSV sales analysis"
                    >
                      <line x1="28" y1="24" x2="304" y2="24" stroke="rgba(255,255,255,0.08)" />
                      <line x1="28" y1="62" x2="304" y2="62" stroke="rgba(255,255,255,0.08)" />
                      <line x1="28" y1="100" x2="304" y2="100" stroke="rgba(255,255,255,0.08)" />
                      <line x1="28" y1="138" x2="304" y2="138" stroke="rgba(255,255,255,0.22)" />
                      <line x1="28" y1="20" x2="28" y2="138" stroke="rgba(255,255,255,0.22)" />

                      <rect x="48" y="84" width="24" height="54" rx="5" fill="#00A4EF" fillOpacity="0.85" />
                      <rect x="96" y="56" width="24" height="82" rx="5" fill="#A855F7" fillOpacity="0.85" />
                      <rect x="144" y="68" width="24" height="70" rx="5" fill="#7FBA00" fillOpacity="0.85" />
                      <rect x="192" y="34" width="24" height="104" rx="5" fill="#F25022" fillOpacity="0.85" />
                      <rect x="240" y="46" width="24" height="92" rx="5" fill="#FFB900" fillOpacity="0.85" />

                      <path
                        d="M60 80 L108 52 L156 64 L204 30 L252 42"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeOpacity="0.88"
                      />
                      <circle cx="60" cy="80" r="3.5" fill="#00A4EF" />
                      <circle cx="108" cy="52" r="3.5" fill="#A855F7" />
                      <circle cx="156" cy="64" r="3.5" fill="#7FBA00" />
                      <circle cx="204" cy="30" r="3.5" fill="#F25022" />
                      <circle cx="252" cy="42" r="3.5" fill="#FFB900" />
                    </svg>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
