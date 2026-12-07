import { motion, useReducedMotion } from 'framer-motion';
import { Mail, Phone, Github, Linkedin, Instagram, ArrowUpRight } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { CONTACT_DATA } from '../data/portfolioData';

const ICON_MAP = {
  phone: Phone,
  email: Mail,
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
};

export default function Contact() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="contact" className="relative z-10 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow={CONTACT_DATA.eyebrow}
          heading={CONTACT_DATA.heading}
          subtitle={CONTACT_DATA.subtitle}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {CONTACT_DATA.links.map((item, idx) => {
            const Icon = ICON_MAP[item.id] || Mail;
            return (
              <motion.a
                key={item.id}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-acrylic glass-acrylic-hover group flex items-center justify-between gap-4 rounded-3xl p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                style={{ borderBottom: `3px solid ${item.accent}` }}
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15"
                    style={{ backgroundColor: `${item.accent}1F` }}
                  >
                    <Icon className="h-5 w-5" style={{ color: item.accent }} />
                  </div>
                  <div className="min-w-0">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                      {item.label}
                    </span>
                    <p className="break-all font-display text-sm font-bold text-white sm:text-base">
                      {item.handle}
                    </p>
                  </div>
                </div>

                <ArrowUpRight className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
