"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedNumberProps {
  end: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}

function AnimatedNumber({ end, prefix = "", suffix = "", duration = 2000 }: AnimatedNumberProps) {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !visible) {
          setVisible(true);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [visible]);

  useEffect(() => {
    if (!visible) return;
    const startTime = performance.now();
    function tick(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * end));
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [visible, end, duration]);

  return (
    <span
      ref={ref}
      className={`transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
    >
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

export function AnimatedStats() {
  return (
    <section className="grid gap-8 pb-20 md:grid-cols-3" aria-label="Key statistics">
      <div className="card text-center dark:border-gray-700 dark:bg-gray-800">
        <p className="mb-2 text-4xl font-bold text-va-red">
          <AnimatedNumber end={72} suffix="%" />
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          of first-time VA claims are denied. Most because the personal
          statement was unclear or incomplete.
        </p>
      </div>
      <div className="card text-center dark:border-gray-700 dark:bg-gray-800">
        <p className="mb-2 text-4xl font-bold text-va-gold">
          <AnimatedNumber end={187} suffix=" days" />
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          average wait for a first decision&mdash;34% longer when evidence is
          marked &ldquo;unclear.&rdquo;
        </p>
      </div>
      <div className="card text-center dark:border-gray-700 dark:bg-gray-800">
        <p className="mb-2 text-4xl font-bold text-va-green">
          <AnimatedNumber end={13} prefix="$" suffix="k" />
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          median back-pay left on the table per under-rated condition.
        </p>
      </div>
    </section>
  );
}
