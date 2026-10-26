'use client';

import { useEffect, useRef, useState } from 'react';

type AcademicRankMeterProps = {
  value: number;
  label: string;
};

const RADIUS = 25;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function AcademicRankMeter({ value, label }: AcademicRankMeterProps) {
  const meterRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const meter = meterRef.current;
    if (!meter || hasAnimated.current) return;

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
        const progress = Math.min((now - startedAt) / 850, 1);
        const eased = 1 - (1 - progress) ** 3;
        setDisplayValue(Math.round(value * eased));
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

    observer.observe(meter);
    return () => {
      observer.disconnect();
      if (frameId !== undefined) window.cancelAnimationFrame(frameId);
    };
  }, [value]);

  const offset = CIRCUMFERENCE * (1 - displayValue / 100);
  return (
    <span ref={meterRef} className="academic-rank-meter" role="img" aria-label={label} title={label}>
      <svg viewBox="0 0 60 60" aria-hidden="true">
        <circle className="academic-rank-meter-track" cx="30" cy="30" r={RADIUS} />
        <circle
          className="academic-rank-meter-value"
          cx="30"
          cy="30"
          r={RADIUS}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="academic-rank-meter-number"><b>{displayValue}</b><small>%</small></span>
    </span>
  );
}
