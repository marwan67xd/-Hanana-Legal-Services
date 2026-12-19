'use client';

import { useEffect, useRef, useState } from 'react';
import * as Icons from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

// Animated counter that counts up when scrolled into view.
// Set the numbers in src/lib/data.ts -> firmData.stats.
// A value of 0 renders as "--" (placeholder, not yet edited).
// `iconName` must match a lucide-react icon name (e.g. 'Clock', 'Star').
export default function AnimatedCounter({
  value,
  label,
  suffix = '',
  iconName,
}: {
  value: number;
  label: string;
  suffix?: string;
  iconName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(0);
  const [started, setStarted] = useState(false);

  // Resolve the icon inside the client component — Server Components can't
  // pass component references as props.
  const Icon = iconName
    ? ((Icons as unknown as Record<string, LucideIcon>)[iconName] ?? null)
    : null;

  useEffect(() => {
    const el = ref.current;
    if (!el || value <= 0) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          // Count up over ~1.5s with easing
          const duration = 1500;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.round(eased * value));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, started]);

  return (
    <div ref={ref} className="text-center">
      {Icon && <Icon className="w-8 h-8 mx-auto mb-3 text-primary-light" aria-hidden="true" />}
      <div className="text-4xl md:text-5xl font-bold text-white mb-2">
        {value > 0 ? `${display}${suffix}` : '--'}
      </div>
      <p className="text-primary-light">{label}</p>
    </div>
  );
}
