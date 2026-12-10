"use client";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 273, suffix: "+", label: "Consultations" },
  { value: 15, suffix: "+", label: "Countries" },
  { value: 21, suffix: "+", label: "Visa Success" },
];

function useCountUp(target, duration = 1800, start = false) {
  // Final value on first paint so server HTML never shows 0 or partial numbers
  const [count, setCount] = useState(target);
  useEffect(() => {
    if (!start) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let startTime = null;
    let raf;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) raf = requestAnimationFrame(step);
      else setCount(target);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return count;
}

function StatItem({ value, suffix, label, animate }) {
  const count = useCountUp(value, 1800, animate);
  return (
    <div className="transform text-center transition-all duration-300 hover:-translate-y-1 hover:scale-110 lg:text-left">
      <p className="text-3xl font-bold text-gray-900 transition-colors duration-300 hover:text-[#364bc5]">
        {count}
        {suffix}
      </p>
      <p className="text-sm text-gray-600">{label}</p>
    </div>
  );
}

export default function StatsCounter() {
  const ref = useRef(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="flex flex-wrap justify-center gap-6 pt-5 sm:gap-8 md:pt-2 lg:justify-start"
    >
      {stats.map((s) => (
        <StatItem key={s.label} {...s} animate={animate} />
      ))}
    </div>
  );
}
