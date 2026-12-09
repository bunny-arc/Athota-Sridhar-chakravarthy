import { useRef, useState, type MouseEvent, type ReactNode } from 'react';

interface TiltCard3DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  testId?: string;
  spotlight?: boolean;
}

export function TiltCard3D({
  children,
  className = '',
  maxTilt = 5,
  testId,
  spotlight = true,
}: TiltCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)'
  );
  const [cursor, setCursor] = useState({ x: 50, y: 50, pxX: 0, pxY: 0, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = el.getBoundingClientRect();
    const pxX = e.clientX - rect.left;
    const pxY = e.clientY - rect.top;
    const xPct = pxX / rect.width;
    const yPct = pxY / rect.height;

    const rotateY = (xPct - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - yPct) * (maxTilt * 2);

    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(8px)`
    );
    setCursor({
      x: Math.round(xPct * 100),
      y: Math.round(yPct * 100),
      pxX: Math.round(pxX),
      pxY: Math.round(pxY),
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)');
    setCursor((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      data-testid={testId}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transformStyle: 'preserve-3d',
        transition: cursor.active
          ? 'transform 90ms cubic-bezier(0.16, 1, 0.3, 1)'
          : 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`relative will-change-transform ${className}`}
    >
      {/* Dynamic cursor-following cyan/indigo radial spotlight border */}
      {spotlight && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-200"
            style={{
              opacity: cursor.active ? 1 : 0,
              background: `radial-gradient(280px circle at ${cursor.pxX}px ${cursor.pxY}px, rgba(56, 189, 248, 0.52), rgba(129, 140, 248, 0.28) 45%, transparent 72%)`,
              WebkitMask:
                'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
              padding: '1px',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-200"
            style={{
              opacity: cursor.active ? 1 : 0,
              background: `radial-gradient(320px circle at ${cursor.x}% ${cursor.y}%, rgba(56, 189, 248, 0.12), rgba(129, 140, 248, 0.05) 45%, transparent 70%)`,
            }}
          />
        </>
      )}
      {children}
    </div>
  );
}
