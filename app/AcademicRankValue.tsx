'use client';

import { useEffect, useRef, useState } from 'react';

type AcademicRankValueProps = {
  value: number;
  label: string;
};

const INITIAL_VALUE = 100;

export default function AcademicRankValue({ value, label }: AcademicRankValueProps) {
  const rankRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);
  const [displayValue, setDisplayValue] = useState(INITIAL_VALUE);

  useEffect(() => {
    const rank = rankRef.current;
    if (!rank || hasAnimated.current) return;

    let frameId: number | undefined;
    const reveal = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setDisplayValue(value);
        return;
      }

      const startedAt = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - startedAt) / 900, 1);
        const eased = 1 - (1 - progress) ** 3;
        setDisplayValue(Math.round(INITIAL_VALUE - (INITIAL_VALUE - value) * eased));
        if (progress < 1) frameId = window.requestAnimationFrame(tick);
      };
      frameId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        reveal();
        observer.disconnect();
      }
    }, { threshold: 0.55 });

    observer.observe(rank);
    return () => {
      observer.disconnect();
      if (frameId !== undefined) window.cancelAnimationFrame(frameId);
    };
  }, [value]);

  return (
    <span
      ref={rankRef}
      className="academic-rank-value text-sm font-medium text-blue-600 dark:text-blue-300"
      aria-label={label}
    >
      {label.replace(`${value}%`, `${displayValue}%`)}
    </span>
  );
}
