import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

interface AnimatedCounterProps {
  value: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ value }) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || prefersReducedMotion) {
      setDisplay(value);
      return;
    }

    const match = value.match(/^([^\d]*)([\d,.]+)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }

    const prefix = match[1] ?? '';
    const numStr = match[2] ?? '0';
    const suffix = match[3] ?? '';
    const hasComma = numStr.includes(',');
    const target = parseFloat(numStr.replace(/,/g, ''));
    const isFloat = numStr.includes('.');

    if (!Number.isFinite(target)) {
      setDisplay(value);
      return;
    }

    const duration = 820;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = target * eased;

      let formatted: string;
      if (isFloat) {
        formatted = current.toFixed(1);
      } else {
        const rounded = Math.round(current);
        formatted = hasComma ? rounded.toLocaleString() : String(rounded);
      }

      setDisplay(`${prefix}${formatted}${suffix}`);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, prefersReducedMotion, value]);

  return <span ref={ref}>{display}</span>;
};
