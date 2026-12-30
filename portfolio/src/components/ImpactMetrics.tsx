import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { IMPACT_METRICS, type ImpactMetric } from '../data/portfolioData';

function AnimatedNumber({
  target,
  decimals = 0,
  suffix,
  active,
}: {
  target: number;
  decimals?: number;
  suffix: string;
  active: boolean;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(target);
      return;
    }

    const duration = 1100;
    const startTime = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(target * eased);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setDisplay(target);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString('en-US');

  return (
    <span className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

function MetricCell({ metric }: { metric: ImpactMetric }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <div ref={ref} className="py-7 sm:px-6 lg:py-9 lg:first:pl-0 lg:last:pr-0">
      <p className="font-serif text-[44px] leading-none font-normal tracking-tight text-[#1E1619] sm:text-5xl">
        {metric.displayValue ? (
          <span>{metric.displayValue}</span>
        ) : (
          <AnimatedNumber
            target={metric.value}
            decimals={metric.decimals}
            suffix={metric.suffix}
            active={inView}
          />
        )}
      </p>
      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#8C2D4A]">
        {metric.label}
      </p>
      <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#54474C]">
        {metric.context}
      </p>
    </div>
  );
}

export function ImpactMetrics() {
  return (
    <section
      aria-label="Key career figures"
      className="border-y border-[#E4D8CE] bg-[#F3ECE5]/55 px-4 sm:px-6"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-[#E4D8CE] sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
        {IMPACT_METRICS.map((metric) => (
          <MetricCell key={metric.id} metric={metric} />
        ))}
      </div>
    </section>
  );
}
