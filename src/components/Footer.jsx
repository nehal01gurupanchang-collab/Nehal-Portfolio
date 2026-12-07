import { SITE_META } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#040714]/85 px-4 py-8 backdrop-blur-md sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <p className="font-mono text-xs text-slate-300">
          {SITE_META.fullName} • {SITE_META.tagline}
        </p>

        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[#F25022]" />
          <span className="h-2 w-2 rounded-full bg-[#7FBA00]" />
          <span className="h-2 w-2 rounded-full bg-[#00A4EF]" />
          <span className="h-2 w-2 rounded-full bg-[#A855F7]" />
          <span className="h-2 w-2 rounded-full bg-[#FFB900]" />
        </div>
      </div>
    </footer>
  );
}
