import React, { useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  maxTiltDeg?: number;
  enableLift?: boolean;
}

/**
 * Interactive card with 3D perspective tilt, cursor-following spotlight glow,
 * smooth lift, and shadow transitions. Uses only GPU-friendly transform & opacity.
 */
export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  maxTiltDeg = 5,
  enableLift = true,
  ...rest
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse' || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const ry = (px - 0.5) * (maxTiltDeg * 2);
    const rx = (0.5 - py) * (maxTiltDeg * 2);

    setTilt({ rx, ry });
    setSpot({ x: px * 100, y: py * 100, active: true });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
    setSpot((prev) => ({ ...prev, active: false }));
  };

  const transformStyle = reducedMotion
    ? undefined
    : `perspective(900px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) ${
        spot.active && enableLift ? 'translate3d(0, -4px, 0)' : 'translate3d(0, 0, 0)'
      }`;

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ transform: transformStyle }}
      className={`surface-card relative overflow-hidden will-change-transform ${className}`}
      {...rest}
    >
      {/* Cursor-following spotlight glow */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(380px circle at ${spot.x}% ${spot.y}%, var(--spotlight-color), transparent 70%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};
