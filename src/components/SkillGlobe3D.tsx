import { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCw } from 'lucide-react';
import { SKILL_GLOBE_TAGS } from '../data/portfolioData';
import {
  generateFibonacciSpherePoints,
  projectPoint3D,
  rotatePoint3D,
} from '../utils/sphereMath';

interface SkillGlobe3DProps {
  onSelectSkill: (skillFilterTerm: string) => void;
}

export function SkillGlobe3D({ onSelectSkill }: SkillGlobe3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rotationRef = useRef({ x: 0.24, y: 0.35, vx: 0.0012, vy: 0.0042 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0, moved: false });
  const [angles, setAngles] = useState({ x: 0.24, y: 0.35 });
  const [radiusPx, setRadiusPx] = useState(128);
  const [paused, setPaused] = useState(false);

  const basePoints = useMemo(
    () => generateFibonacciSpherePoints(SKILL_GLOBE_TAGS.length),
    []
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    let resizeRafId = 0;
    const applyRadius = () => {
      const w = el.clientWidth;
      const next = Math.max(96, Math.min(138, Math.round(w * 0.34)));
      setRadiusPx((prev) => (prev === next ? prev : next));
    };
    applyRadius();
    const ro = new ResizeObserver(() => {
      if (resizeRafId) return;
      resizeRafId = requestAnimationFrame(() => {
        resizeRafId = 0;
        applyRadius();
      });
    });
    ro.observe(el);
    return () => {
      cancelAnimationFrame(resizeRafId);
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let rafId = 0;
    let lastRender = 0;

    const tick = (now: number) => {
      const rot = rotationRef.current;
      if (!dragRef.current.active && !prefersReducedMotion && !paused) {
        // Exponentially settle back toward gentle idle auto-orbit
        rot.vx += (0.0012 - rot.vx) * 0.04;
        rot.vy += (0.0042 - rot.vy) * 0.04;
        rot.x += rot.vx;
        rot.y += rot.vy;
      }

      // Cap React updates cleanly at ~24fps to stay super lightweight on CPU/headless browsers
      if (now - lastRender >= 40) {
        lastRender = now;
        setAngles({ x: rot.x, y: rot.y });
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paused]);

  const projected = useMemo(() => {
    return basePoints.map((pt, idx) => {
      const rotated = rotatePoint3D(pt, angles.x, angles.y);
      return projectPoint3D(rotated, idx, radiusPx, 3.2);
    });
  }, [basePoints, angles, radiusPx]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragRef.current = {
      active: true,
      lastX: e.clientX,
      lastY: e.clientY,
      moved: false,
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) {
      dragRef.current.moved = true;
    }
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    rotationRef.current.y += dx * 0.009;
    rotationRef.current.x -= dy * 0.009;
    rotationRef.current.vy = dx * 0.004;
    rotationRef.current.vx = -dy * 0.004;
    setAngles({ x: rotationRef.current.x, y: rotationRef.current.y });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current.active = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  return (
    <div
      data-testid="skill-globe-3d"
      className="relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl shadow-[0_20px_50px_rgba(2,6,23,0.55)]"
    >
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="font-mono text-xs font-medium text-[#38BDF8]">
            Interactive 3D Skill Globe
          </p>
          <p className="mt-0.5 text-xs text-slate-400">
            Drag to spin · Click any tag to filter projects
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-pressed={paused}
          aria-label={paused ? 'Resume 3D skill globe rotation' : 'Pause 3D skill globe rotation'}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] px-2.5 text-[11px] font-medium text-slate-300 transition-colors hover:border-[#38BDF8]/50 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCw className="h-3 w-3 text-[#38BDF8]" aria-hidden="true" />
          <span>{paused ? 'Resume' : 'Pause'}</span>
        </button>
      </div>

      {/* Interactive 3D Fibonacci Tag Sphere Stage */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative my-2 flex flex-1 min-h-[300px] w-full select-none items-center justify-center overflow-hidden touch-none cursor-grab active:cursor-grabbing"
      >
        {/* Subtle decorative wireframe meridian rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[250px] w-[250px] rounded-full border border-[#38BDF8]/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[250px] w-[150px] rounded-full border border-[#818CF8]/15 rotate-12"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[140px] w-[250px] rounded-full border border-white/[0.06] -rotate-12"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-24 w-24 rounded-full bg-radial from-[#38BDF8]/20 via-[#818CF8]/10 to-transparent blur-xl"
        />

        {projected.map((item) => {
          const tag = SKILL_GLOBE_TAGS[item.index];
          const isFront = item.z > 0.2;
          return (
            <button
              key={tag.label}
              type="button"
              onClick={() => onSelectSkill(tag.filterTerm)}
              style={{
                transform: `translate3d(${item.x.toFixed(1)}px, ${item.y.toFixed(1)}px, 0) scale(${item.scale})`,
                opacity: item.opacity,
                zIndex: item.zIndex,
              }}
              className={`absolute rounded-lg border px-2.5 py-1 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isFront
                  ? 'border-[#38BDF8]/40 bg-[#0F1B33]/92 text-[#E0F2FE] shadow-[0_6px_18px_rgba(56,189,248,0.18)] hover:border-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#090D16]'
                  : 'border-white/10 bg-[#0C1324]/85 text-slate-300 hover:border-[#818CF8]/60 hover:text-white'
              }`}
            >
              {tag.label}
            </button>
          );
        })}
      </div>

      <p className="text-center font-mono text-[11px] text-slate-500">
        {SKILL_GLOBE_TAGS.length} interactive technologies mapped in 3D space
      </p>
    </div>
  );
}
