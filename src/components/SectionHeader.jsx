export default function SectionHeader({ eyebrow, heading, subtitle }) {
  return (
    <div className="mb-10 max-w-3xl">
      <div className="mb-3 inline-flex items-center gap-3">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#38BDF8]">
          {eyebrow}
        </span>
        <span
          aria-hidden="true"
          className="h-[2px] w-16 rounded-full"
          style={{
            background:
              'linear-gradient(90deg, #00A4EF 0%, #A855F7 45%, #F25022 75%, #FFB900 100%)',
          }}
        />
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {heading}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-slate-300 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
