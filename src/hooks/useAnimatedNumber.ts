import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

/**
 * Smoothly animates a numeric value using requestAnimationFrame.
 */
export function useAnimatedNumber(target: number, durationMs = 360): number {
  const reducedMotion = useReducedMotion();
  const [current, setCurrent] = useState<number>(target);
  const currentRef = useRef<number>(target);

  useEffect(() => {
    if (reducedMotion) {
      currentRef.current = target;
      setCurrent(target);
      return;
    }

    const startValue = currentRef.current;
    const delta = target - startValue;
    if (delta === 0) return;

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / durationMs, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(startValue + delta * eased);

      currentRef.current = next;
      setCurrent(next);

      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        currentRef.current = target;
        setCurrent(target);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [target, durationMs, reducedMotion]);

  return current;
}
