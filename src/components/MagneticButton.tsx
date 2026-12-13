import React, { useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  strength?: number;
}

/**
 * Magnetic button micro-interaction using GPU-composited translate3d.
 */
export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  strength = 0.25,
  className = '',
  type = 'button',
  ...rest
}) => {
  const ref = useRef<HTMLButtonElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * strength, y: dy * strength });
  };

  const onPointerLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <button
      ref={ref}
      type={type}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={
        reducedMotion
          ? undefined
          : {
              transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
              transition:
                offset.x === 0 && offset.y === 0
                  ? 'transform 350ms var(--ease-out-expo)'
                  : 'transform 80ms linear',
            }
      }
      className={`will-change-transform ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

interface MagneticLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
  strength?: number;
}

export const MagneticLink: React.FC<MagneticLinkProps> = ({
  children,
  strength = 0.25,
  className = '',
  ...rest
}) => {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const onPointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * strength, y: dy * strength });
  };

  const onPointerLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <a
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={
        reducedMotion
          ? undefined
          : {
              transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
              transition:
                offset.x === 0 && offset.y === 0
                  ? 'transform 350ms var(--ease-out-expo)'
                  : 'transform 80ms linear',
            }
      }
      className={`will-change-transform ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
};
