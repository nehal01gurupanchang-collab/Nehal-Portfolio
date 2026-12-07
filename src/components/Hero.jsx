import { useEffect, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { ArrowDownRight, Download, Code2, Table2, Braces, BarChart3 } from 'lucide-react';
import { HERO_DATA, SITE_META } from '../data/portfolioData';

const FLOAT_CHIPS = [
  { label: 'Python', icon: Code2, color: '#00A4EF', pos: 'left-0 top-14', depth: 18 },
  { label: 'Pandas', icon: Table2, color: '#7FBA00', pos: 'right-0 top-24', depth: -18 },
  { label: 'JavaScript', icon: Braces, color: '#FFB900', pos: 'left-2 bottom-28', depth: 14 },
  { label: 'Matplotlib', icon: BarChart3, color: '#A855F7', pos: 'right-2 bottom-20', depth: -16 },
];

function FloatingChip({ chip, smoothX, smoothY, prefersReducedMotion }) {
  const Icon = chip.icon;
  const x = useTransform(smoothX, [-1, 1], [-chip.depth, chip.depth]);
  const y = useTransform(smoothY, [-1, 1], [-chip.depth, chip.depth]);

  return (
    <motion.div
      style={prefersReducedMotion ? undefined : { x, y }}
      className={`glass-acrylic absolute z-20 hidden w-max items-center gap-2 rounded-2xl px-3 py-1.5 lg:flex ${chip.pos}`}
    >
      <Icon className="h-3.5 w-3.5" style={{ color: chip.color }} />
      <span className="font-mono text-xs font-medium text-slate-100">{chip.label}</span>
    </motion.div>
  );
}

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const fullTagline = SITE_META.tagline;
  const [typedText, setTypedText] = useState(prefersReducedMotion ? fullTagline : '');
  const [maxCutoutWidth, setMaxCutoutWidth] = useState(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 115, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 115, damping: 24 });

  const nameX = useTransform(smoothX, [-1, 1], [16, -16]);
  const nameY = useTransform(smoothY, [-1, 1], [10, -10]);
  const cutoutX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const cutoutY = useTransform(smoothY, [-1, 1], [-8, 8]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setTypedText(fullTagline);
      return;
    }

    let idx = 0;
    setTypedText('');
    const timer = window.setInterval(() => {
      idx += 1;
      setTypedText(fullTagline.slice(0, idx));
      if (idx >= fullTagline.length) window.clearInterval(timer);
    }, 34);

    return () => window.clearInterval(timer);
  }, [fullTagline, prefersReducedMotion]);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleCutoutLoad = (e) => {
    const natW = e.currentTarget.naturalWidth;
    if (natW > 0) {
      setMaxCutoutWidth(Math.min(Math.round(natW * 1.12), 480));
    }
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[100svh] items-center overflow-hidden px-4 pb-12 pt-20 sm:px-6 lg:pb-16 lg:pt-28"
    >
      {/* Giant name backdrop layered behind portrait */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { x: nameX, y: nameY }}
        className="pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 select-none px-4 text-center"
      >
        <p className="font-display text-[clamp(3.2rem,14vw,11rem)] font-bold leading-[0.88] tracking-tighter text-white/[0.055]">
          {SITE_META.firstName}
        </p>
        <p className="font-display text-[clamp(2.2rem,9.6vw,7.8rem)] font-bold leading-[0.92] tracking-tighter text-white/[0.04]">
          {SITE_META.lastName}
        </p>
      </motion.div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Left: Gen-Z bold typography + typing tagline + CTAs */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 min-w-0 text-center lg:order-1 lg:col-span-7 lg:text-left"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#A855F7]/35 bg-[#A855F7]/10 px-3 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#7FBA00] shadow-[0_0_10px_#7FBA00]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-100 sm:text-[11px] sm:tracking-[0.16em]">
              {HERO_DATA.statusPill}
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.03] tracking-tight text-white sm:text-6xl xl:text-7xl">
            {SITE_META.firstName}{' '}
            <span className="bg-gradient-to-r from-[#00A4EF] via-[#A855F7] to-[#FFB900] bg-clip-text text-transparent">
              {SITE_META.lastName}
            </span>
          </h1>

          <div className="mt-4 min-h-[3rem] sm:min-h-[2.25rem]">
            <p className="font-mono text-sm font-medium text-sky-200 sm:text-base">
              {typedText}
              {!prefersReducedMotion && (
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-[#A855F7]"
                />
              )}
            </p>
          </div>

          {/* Fluent + Space neon accent bar */}
          <div className="mx-auto mt-5 flex max-w-xs items-center gap-1.5 lg:mx-0">
            <span className="h-1 flex-1 rounded-full bg-[#F25022]" />
            <span className="h-1 flex-1 rounded-full bg-[#7FBA00]" />
            <span className="h-1 flex-1 rounded-full bg-[#00A4EF]" />
            <span className="h-1 flex-1 rounded-full bg-[#A855F7]" />
            <span className="h-1 flex-1 rounded-full bg-[#FFB900]" />
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href={HERO_DATA.primaryCta.href}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00A4EF] to-[#A855F7] px-6 py-3.5 font-display text-sm font-bold text-[#040714] shadow-[0_0_28px_rgba(0,164,239,0.4)] transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>{HERO_DATA.primaryCta.label}</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href={HERO_DATA.secondaryCta.href}
              download={SITE_META.resumeDownloadName}
              className="glass-acrylic inline-flex items-center gap-2 rounded-xl px-6 py-3.5 font-display text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-[#A855F7]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB900]"
            >
              <Download className="h-4 w-4 text-[#FFB900]" />
              <span>{HERO_DATA.secondaryCta.label}</span>
            </a>
          </div>
        </motion.div>

        {/* Right: Cutout portrait + multi-accent cosmic glow + floating skill chips */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={prefersReducedMotion ? undefined : { x: cutoutX, y: cutoutY }}
          className="relative order-1 flex min-w-0 items-center justify-center lg:order-2 lg:col-span-5"
        >
          {/* Neon blue + purple + 4-accent cosmic aura */}
          <div
            aria-hidden="true"
            className="absolute h-[78%] w-[85%] max-w-[360px] rounded-full opacity-70 blur-[74px]"
            style={{
              background:
                'conic-gradient(from 45deg, rgba(0,164,239,0.5), rgba(168,85,247,0.48), rgba(242,80,34,0.35), rgba(255,185,0,0.32), rgba(127,186,0,0.35), rgba(0,164,239,0.5))',
            }}
          />

          {FLOAT_CHIPS.map((chip) => (
            <FloatingChip
              key={chip.label}
              chip={chip}
              smoothX={smoothX}
              smoothY={smoothY}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}

          <img
            src={SITE_META.heroCutoutImage}
            alt={SITE_META.fullName}
            onLoad={handleCutoutLoad}
            loading="eager"
            decoding="async"
            style={{
              maxWidth: maxCutoutWidth ? `${maxCutoutWidth}px` : '246px',
            }}
            className="relative z-10 h-auto max-h-[43svh] w-full object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.7)] sm:max-h-[48svh] lg:max-h-[min(74vh,675px)]"
          />
        </motion.div>
      </div>
    </section>
  );
}
