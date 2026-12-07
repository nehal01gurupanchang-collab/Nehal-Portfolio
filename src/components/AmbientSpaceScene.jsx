import { useReducedMotion } from 'framer-motion';

const FLOATING_TILES = [
  { top: '9%', left: '6%', size: 32, color: '#00A4EF', delay: '0s', duration: '12s' },
  { top: '18%', right: '8%', size: 26, color: '#A855F7', delay: '1.2s', duration: '14s' },
  { top: '34%', left: '12%', size: 20, color: '#FFB900', delay: '2.1s', duration: '11s' },
  { top: '46%', right: '6%', size: 38, color: '#7FBA00', delay: '0.7s', duration: '15s' },
  { top: '61%', left: '5%', size: 24, color: '#F25022', delay: '2.8s', duration: '13s' },
  { top: '72%', right: '11%', size: 22, color: '#00A4EF', delay: '1.7s', duration: '12s' },
  { top: '84%', left: '14%', size: 30, color: '#A855F7', delay: '0.5s', duration: '14s' },
];

const STARS = [
  { top: '7%', left: '22%', size: 2, color: '#38BDF8', delay: '0.2s' },
  { top: '13%', left: '54%', size: 1.5, color: '#E2E8F0', delay: '1.4s' },
  { top: '20%', left: '78%', size: 2.5, color: '#A855F7', delay: '0.8s' },
  { top: '29%', left: '36%', size: 1.5, color: '#E2E8F0', delay: '2.1s' },
  { top: '41%', left: '84%', size: 2, color: '#38BDF8', delay: '1.1s' },
  { top: '52%', left: '18%', size: 1.5, color: '#E2E8F0', delay: '0.4s' },
  { top: '66%', left: '62%', size: 2, color: '#A855F7', delay: '1.9s' },
  { top: '78%', left: '44%', size: 1.5, color: '#E2E8F0', delay: '0.9s' },
  { top: '88%', left: '74%', size: 2, color: '#38BDF8', delay: '2.3s' },
];

export default function AmbientSpaceScene() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#040714]"
    >
      {/* Fine cosmic grid */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(56,189,248,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(168,85,247,0.4) 1px, transparent 1px)',
          backgroundSize: '68px 68px',
        }}
      />

      {/* Soft moving neon blue/purple & Fluent accent nebula lights */}
      <div
        className={`absolute -left-32 -top-24 h-[34rem] w-[34rem] rounded-full opacity-25 blur-[135px] ${
          prefersReducedMotion ? '' : 'animate-orb-a'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(0,164,239,0.58) 0%, rgba(168,85,247,0.28) 55%, transparent 76%)',
        }}
      />
      <div
        className={`absolute -right-28 top-[30%] h-[33rem] w-[33rem] rounded-full opacity-22 blur-[140px] ${
          prefersReducedMotion ? '' : 'animate-orb-b'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(168,85,247,0.55) 0%, rgba(242,80,34,0.22) 55%, transparent 76%)',
        }}
      />
      <div
        className={`absolute bottom-[-12%] left-[26%] h-[28rem] w-[38rem] rounded-full opacity-18 blur-[135px] ${
          prefersReducedMotion ? '' : 'animate-orb-a'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(56,189,248,0.45) 0%, rgba(127,186,0,0.2) 55%, transparent 78%)',
        }}
      />

      {/* Twinkling starfield */}
      {STARS.map((star, idx) => (
        <span
          key={`star-${idx}`}
          className={`absolute rounded-full ${
            prefersReducedMotion ? 'opacity-60' : 'animate-star-twinkle'
          }`}
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            backgroundColor: star.color,
            boxShadow: `0 0 8px ${star.color}`,
            animationDelay: star.delay,
          }}
        />
      ))}

      {/* Anti-gravity floating square tiles */}
      {FLOATING_TILES.map((tile, idx) => (
        <div
          key={`tile-${idx}`}
          className={`absolute rounded-md border backdrop-blur-[2px] ${
            prefersReducedMotion ? '' : 'animate-tile-drift'
          }`}
          style={{
            top: tile.top,
            left: tile.left,
            right: tile.right,
            width: tile.size,
            height: tile.size,
            borderColor: `${tile.color}55`,
            backgroundColor: `${tile.color}12`,
            boxShadow: `0 0 20px ${tile.color}22`,
            animationDelay: tile.delay,
            animationDuration: tile.duration,
          }}
        />
      ))}

      {/* Faint neon Delhi skyline: Qutub Minar, Red Fort, India Gate, Lotus Temple */}
      <div className="absolute inset-x-0 bottom-0 opacity-[0.18]">
        <svg
          viewBox="0 0 1440 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-32 w-full object-cover object-bottom sm:h-44 lg:h-52"
          preserveAspectRatio="xMidYMax slice"
        >
          <defs>
            <linearGradient id="delhiGenZNeon" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="32%" stopColor="#A855F7" />
              <stop offset="66%" stopColor="#F25022" />
              <stop offset="100%" stopColor="#7FBA00" />
            </linearGradient>
          </defs>

          <g
            stroke="url(#delhiGenZNeon)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="0" y1="226" x2="1440" y2="226" strokeOpacity="0.6" />

            {/* 1. QUTUB MINAR */}
            <path d="M110 226 L124 44 L132 30 L136 44 L150 226" />
            <line x1="132" y1="18" x2="132" y2="30" />
            <line x1="117" y1="182" x2="143" y2="182" />
            <line x1="119" y1="142" x2="141" y2="142" />
            <line x1="121" y1="104" x2="139" y2="104" />
            <line x1="123" y1="70" x2="137" y2="70" />
            <path d="M84 226 V190 H112 M148 190 H176 V226" strokeOpacity="0.65" />

            {/* 2. RED FORT */}
            <path d="M262 226 V154 H348 V126 L360 116 L372 126 V154 H448 V126 L460 116 L472 126 V154 H558 V226" />
            <path d="M388 226 V176 C388 158 432 158 432 176 V226" />
            <path d="M352 118 C355 104 365 104 368 118" />
            <path d="M452 118 C455 104 465 104 468 118" />
            <line x1="410" y1="146" x2="410" y2="112" />
            <path d="M410 112 H430 V123 H410" />

            {/* 3. INDIA GATE */}
            <path d="M645 226 V96 H795 V226" />
            <path d="M636 96 H804 V82 H636 Z" />
            <path d="M656 82 V68 H784 V82" />
            <path d="M684 68 V56 H756 V68" />
            <path d="M690 226 V152 C690 116 750 116 750 152 V226" />

            {/* 4. LOTUS TEMPLE */}
            <path d="M980 226 L1002 204 H1278 L1300 226" />
            <path d="M1018 204 C1030 165 1060 144 1085 162" />
            <path d="M1262 204 C1250 165 1220 144 1195 162" />
            <path d="M1050 204 C1058 134 1090 98 1118 124" />
            <path d="M1230 204 C1222 134 1190 98 1162 124" />
            <path d="M1094 204 C1098 118 1122 68 1140 54 C1158 68 1182 118 1186 204" />
            <path d="M1122 204 C1126 184 1154 184 1158 204" strokeOpacity="0.75" />
          </g>
        </svg>
      </div>
    </div>
  );
}
