import { useState } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { NAV_ITEMS, SITE_META } from '../data/portfolioData';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-4 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className="glass-acrylic mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 sm:px-5"
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 rounded-lg px-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A4EF]"
        >
          <span className="relative overflow-hidden rounded-lg border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-2.5 py-1 font-mono text-xs font-semibold tracking-widest text-white">
            {SITE_META.initials}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[2px]"
              style={{
                background:
                  'linear-gradient(90deg, #00A4EF 0%, #A855F7 50%, #FFB900 100%)',
              }}
            />
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight text-white sm:inline">
            {SITE_META.fullName}
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A4EF]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={SITE_META.resumeUrl}
            download={SITE_META.resumeDownloadName}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#38BDF8]/45 bg-gradient-to-r from-[#00A4EF]/20 to-[#A855F7]/20 px-3 py-1.5 font-mono text-xs font-medium text-sky-100 transition hover:border-[#A855F7]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A4EF]"
          >
            <Download className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] p-2 text-slate-200 transition hover:bg-white/10 lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="glass-acrylic mx-auto mt-2 max-w-6xl rounded-2xl p-3 lg:hidden">
          <ul className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
