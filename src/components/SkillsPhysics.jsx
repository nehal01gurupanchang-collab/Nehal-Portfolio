import { useCallback, useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import Matter from 'matter-js';
import {
  RotateCcw,
  Code2,
  FileCode2,
  Palette,
  Braces,
  Table2,
  BarChart3,
  Kanban,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { SKILLS_DATA } from '../data/portfolioData';

const SKILL_ICON_MAP = {
  python: Code2,
  html: FileCode2,
  css: Palette,
  javascript: Braces,
  pandas: Table2,
  matplotlib: BarChart3,
  management: Kanban,
};

export default function SkillsPhysics() {
  const prefersReducedMotion = useReducedMotion();
  const chamberRef = useRef(null);
  const tileRefs = useRef([]);
  const engineRef = useRef(null);
  const bodiesRef = useRef([]);
  const pointerPosRef = useRef({ active: false, x: 0, y: 0 });

  const getTileSize = useCallback((containerWidth, name = '') => {
    const compact = containerWidth < 560;
    const minW = compact ? 142 : 164;
    const computed = name.length * (compact ? 9.5 : 10.5) + (compact ? 74 : 84);
    return {
      width: Math.max(minW, Math.round(computed)),
      height: compact ? 62 : 74,
    };
  }, []);

  const resetOrbit = useCallback(() => {
    const chamber = chamberRef.current;
    if (!chamber) return;
    const width = chamber.clientWidth || 800;
    const height = chamber.clientHeight || 380;
    const cols = width < 560 ? 2 : 4;
    const rows = Math.ceil(SKILLS_DATA.items.length / cols);

    bodiesRef.current.forEach((body, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const cellW = width / cols;
      const cellH = height / rows;
      const x = Math.min(Math.max(col * cellW + cellW * 0.5, 90), width - 90);
      const y = Math.min(Math.max(row * cellH + cellH * 0.5, 50), height - 50);

      Matter.Body.setPosition(body, { x, y });
      Matter.Body.setVelocity(body, {
        x: (Math.random() - 0.5) * 2.2,
        y: (Math.random() - 0.5) * 2.2,
      });
      Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.03);
      Matter.Body.setAngle(body, (Math.random() - 0.5) * 0.14);
    });
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const chamber = chamberRef.current;
    if (!chamber) return;

    let rafId = null;
    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 0 },
    });
    engineRef.current = engine;

    const width = chamber.clientWidth || 800;
    const height = chamber.clientHeight || 380;

    const wallThick = 80;
    const makeWalls = (w, h) => [
      Matter.Bodies.rectangle(w / 2, -wallThick / 2, w + wallThick * 2, wallThick, {
        isStatic: true,
        restitution: 0.9,
      }),
      Matter.Bodies.rectangle(w / 2, h + wallThick / 2, w + wallThick * 2, wallThick, {
        isStatic: true,
        restitution: 0.9,
      }),
      Matter.Bodies.rectangle(-wallThick / 2, h / 2, wallThick, h + wallThick * 2, {
        isStatic: true,
        restitution: 0.9,
      }),
      Matter.Bodies.rectangle(w + wallThick / 2, h / 2, wallThick, h + wallThick * 2, {
        isStatic: true,
        restitution: 0.9,
      }),
    ];

    let walls = makeWalls(width, height);
    const cols = width < 560 ? 2 : 4;
    const rows = Math.ceil(SKILLS_DATA.items.length / cols);

    const bodies = SKILLS_DATA.items.map((skill, idx) => {
      const dims = getTileSize(width, skill.name);
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const cellW = width / cols;
      const cellH = height / rows;
      const x = Math.min(Math.max(col * cellW + cellW * 0.5, dims.width / 2 + 12), width - dims.width / 2 - 12);
      const y = Math.min(Math.max(row * cellH + cellH * 0.5, dims.height / 2 + 12), height - dims.height / 2 - 12);

      const body = Matter.Bodies.rectangle(x, y, dims.width, dims.height, {
        chamfer: { radius: 16 },
        restitution: 0.85,
        friction: 0.02,
        frictionAir: 0.014,
        label: skill.name,
      });

      Matter.Body.setVelocity(body, {
        x: (Math.random() - 0.5) * 1.8,
        y: (Math.random() - 0.5) * 1.8,
      });
      return body;
    });

    bodiesRef.current = bodies;
    Matter.Composite.add(engine.world, [...walls, ...bodies]);

    const mouse = Matter.Mouse.create(chamber);
    mouse.element.removeEventListener('wheel', mouse.mousewheel);
    mouse.element.removeEventListener('DOMMouseScroll', mouse.mousewheel);

    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false },
      },
    });
    Matter.Composite.add(engine.world, mouseConstraint);

    const handlePointerMove = (e) => {
      const rect = chamber.getBoundingClientRect();
      pointerPosRef.current = {
        active: true,
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const handlePointerLeave = () => {
      pointerPosRef.current.active = false;
    };

    chamber.addEventListener('pointermove', handlePointerMove);
    chamber.addEventListener('pointerleave', handlePointerLeave);

    let lastTime = performance.now();
    const tick = (now) => {
      const delta = Math.min(now - lastTime, 32);
      lastTime = now;

      const curW = chamber.clientWidth || width;
      const curH = chamber.clientHeight || height;

      bodies.forEach((body, idx) => {
        const tileDims = getTileSize(curW, SKILLS_DATA.items[idx].name);
        const speed = Math.hypot(body.velocity.x, body.velocity.y);
        if (speed < 0.32) {
          Matter.Body.applyForce(body, body.position, {
            x: Math.cos(now * 0.001 + idx * 1.6) * 0.00018,
            y: Math.sin(now * 0.0011 + idx * 2.0) * 0.00018,
          });
        }

        if (pointerPosRef.current.active) {
          const dx = body.position.x - pointerPosRef.current.x;
          const dy = body.position.y - pointerPosRef.current.y;
          const dist = Math.hypot(dx, dy);
          const repelRadius = 155;
          if (dist > 4 && dist < repelRadius) {
            const strength = ((repelRadius - dist) / repelRadius) * 0.0042;
            Matter.Body.applyForce(body, body.position, {
              x: (dx / dist) * strength,
              y: (dy / dist) * strength,
            });
          }
        }

        const halfW = tileDims.width / 2 + 4;
        const halfH = tileDims.height / 2 + 4;
        if (
          body.position.x < halfW ||
          body.position.x > curW - halfW ||
          body.position.y < halfH ||
          body.position.y > curH - halfH
        ) {
          Matter.Body.setPosition(body, {
            x: Math.min(Math.max(body.position.x, halfW), curW - halfW),
            y: Math.min(Math.max(body.position.y, halfH), curH - halfH),
          });
        }
      });

      Matter.Engine.update(engine, delta);

      bodies.forEach((body, idx) => {
        const el = tileRefs.current[idx];
        if (!el) return;
        const tileDims = getTileSize(curW, SKILLS_DATA.items[idx].name);
        el.style.width = `${tileDims.width}px`;
        el.style.height = `${tileDims.height}px`;
        el.style.transform = `translate3d(${body.position.x - tileDims.width / 2}px, ${
          body.position.y - tileDims.height / 2
        }px, 0) rotate(${body.angle}rad)`;
      });

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const nextW = Math.round(entry.contentRect.width);
      const nextH = Math.round(entry.contentRect.height);
      if (nextW <= 0 || nextH <= 0) return;

      Matter.Composite.remove(engine.world, walls);
      walls = makeWalls(nextW, nextH);
      Matter.Composite.add(engine.world, walls);
    });
    ro.observe(chamber);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      chamber.removeEventListener('pointermove', handlePointerMove);
      chamber.removeEventListener('pointerleave', handlePointerLeave);
      Matter.World.clear(engine.world, false);
      Matter.Engine.clear(engine);
    };
  }, [getTileSize, prefersReducedMotion]);

  return (
    <section id="skills" className="relative z-10 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeader
            eyebrow={SKILLS_DATA.eyebrow}
            heading={SKILLS_DATA.heading}
            subtitle={
              prefersReducedMotion
                ? 'Core programming, web, data analysis, and management stack.'
                : SKILLS_DATA.subtitle
            }
          />

          {!prefersReducedMotion && (
            <button
              type="button"
              onClick={resetOrbit}
              className="glass-acrylic mb-10 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-mono text-xs font-medium text-slate-200 transition hover:border-[#38BDF8]/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#38BDF8]" />
              <span>{SKILLS_DATA.resetLabel}</span>
            </button>
          )}
        </div>

        {prefersReducedMotion ? (
          <div className="glass-acrylic grid grid-cols-2 gap-4 rounded-3xl p-6 sm:grid-cols-3 lg:grid-cols-4">
            {SKILLS_DATA.items.map((skill) => {
              const Icon = SKILL_ICON_MAP[skill.id] || Code2;
              return (
                <div
                  key={skill.id}
                  className="flex items-center gap-3 rounded-2xl border border-white/15 bg-[#070B1E]/80 px-4 py-4"
                  style={{ boxShadow: `0 0 18px ${skill.accent}20` }}
                >
                  <Icon className="h-5 w-5 shrink-0" style={{ color: skill.accent }} />
                  <div>
                    <p className="font-display text-base font-bold text-white">
                      {skill.name}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {skill.category}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div
            ref={chamberRef}
            aria-label="Anti-gravity floating skill tiles"
            className="glass-acrylic relative h-[380px] w-full select-none overflow-hidden rounded-3xl sm:h-[400px]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 22% 28%, rgba(0,164,239,0.12), transparent 45%), radial-gradient(circle at 78% 72%, rgba(168,85,247,0.12), transparent 45%)',
            }}
          >
            {SKILLS_DATA.items.map((skill, idx) => {
              const Icon = SKILL_ICON_MAP[skill.id] || Code2;
              return (
                <div
                  key={skill.id}
                  ref={(el) => {
                    tileRefs.current[idx] = el;
                  }}
                  className="absolute left-0 top-0 flex cursor-grab items-center gap-3 rounded-2xl border px-4 backdrop-blur-md active:cursor-grabbing"
                  style={{
                    borderColor: `${skill.accent}75`,
                    background: `linear-gradient(145deg, ${skill.accent}1E 0%, rgba(7,11,29,0.92) 100%)`,
                    boxShadow: `0 12px 28px rgba(2,5,18,0.6), 0 0 20px ${skill.accent}24, inset 0 1px 0 rgba(255,255,255,0.18)`,
                    willChange: 'transform',
                  }}
                >
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15"
                    style={{ backgroundColor: `${skill.accent}20` }}
                  >
                    <Icon className="h-4 w-4" style={{ color: skill.accent }} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-white sm:text-base">
                      {skill.name}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {skill.category}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
