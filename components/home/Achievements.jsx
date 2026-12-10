"use client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import students from "@/data/students.json";
import Title from "@/components/ui/Title";

const INTERVAL = 5000;

const countryFlagCode = {
  France: "fr",
  Belgium: "be",
  USA: "us",
  Germany: "de",
  Spain: "es",
  Italy: "it",
  Austria: "at",
  Hungary: "hu",
  Estonia: "ee",
};

function useVisibleCount() {
  const [count, setCount] = useState(3);
  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 1024) setCount(3);
      else if (window.innerWidth >= 640) setCount(2);
      else setCount(1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return count;
}

function AchievementCard({ student }) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:border-[#364bc5]/30 hover:shadow-xl hover:shadow-[#364bc5]/10">
      <div className="h-1 bg-gradient-to-r from-[#364bc5] to-indigo-400" />
      <div className="flex flex-1 flex-col gap-4 p-6">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#364bc5]/20 bg-[#364bc5]/8 px-3 py-1.5 text-xs font-semibold text-[#364bc5]">
          <svg
            className="h-3.5 w-3.5 shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          {student.quote}
        </div>

        {/* Student */}
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full ring-2 ring-gray-100 transition-all duration-300 group-hover:ring-[#364bc5]/25">
            <Image
              src={student.image}
              alt={student.name}
              width={64}
              height={64}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="min-w-0">
            <h3 className="truncate font-bold text-gray-900 transition-colors duration-200 group-hover:text-[#364bc5]">
              {student.name}
            </h3>
            <p className="mt-0.5 truncate text-xs text-gray-500">
              {student.affiliation}
            </p>
          </div>
        </div>

        {/* University & Country */}
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-gray-100 pt-3">
          <div className="min-w-0">
            <p className="line-clamp-2 text-sm font-semibold text-gray-800">
              {student.university}
            </p>
            <p className="line-clamp-2 text-xs text-gray-500">
              {student.program}
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600">
            {countryFlagCode[student.country] && (
              <Image
                src={`/flags/${countryFlagCode[student.country]}.svg`}
                alt=""
                width={20}
                height={14}
                className="h-3.5 w-5 rounded-[2px] object-cover"
              />
            )}
            {student.country}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Achievements() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [transitioning, setTransitioning] = useState(true);
  const visibleCount = useVisibleCount();
  const total = students.length;

  // Duplicate for seamless infinite loop
  const items = [...students, ...students];
  const slidePercent = 100 / visibleCount;

  const goNext = useCallback(() => setCurrent((p) => p + 1), []);
  const goPrev = () => setCurrent((p) => p - 1);

  // Snap back silently when reaching clone boundary
  useEffect(() => {
    if (current >= total) {
      const t = setTimeout(() => {
        setTransitioning(false);
        setCurrent(0);
        requestAnimationFrame(() =>
          requestAnimationFrame(() => setTransitioning(true)),
        );
      }, 520);
      return () => clearTimeout(t);
    }
    if (current < 0) {
      const t = setTimeout(() => {
        setTransitioning(false);
        setCurrent(total - 1);
        requestAnimationFrame(() =>
          requestAnimationFrame(() => setTransitioning(true)),
        );
      }, 520);
      return () => clearTimeout(t);
    }
  }, [current, total]);

  // Reset position on breakpoint change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrent(0);
  }, [visibleCount]);

  // Auto-play
  useEffect(() => {
    if (paused) return;
    const id = setInterval(goNext, INTERVAL);
    return () => clearInterval(id);
  }, [paused, goNext]);

  const dotActive = ((current % total) + total) % total;

  return (
    <section
      id="achivement"
      className="overflow-x-clip pt-8 pb-12 md:pt-12 lg:pt-20 xl:pt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Title title={"Achievements"} subtitle={"Our Achievements"} />

        <div
          className="relative mt-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Prev arrow */}
          <button
            onClick={goPrev}
            className="absolute top-1/2 left-0 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-md transition-all duration-200 hover:border-[#364bc5] hover:bg-[#364bc5] hover:text-white md:-left-5 md:h-10 md:w-10"
            aria-label="Previous"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Next arrow */}
          <button
            onClick={goNext}
            className="absolute top-1/2 right-0 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-md transition-all duration-200 hover:border-[#364bc5] hover:bg-[#364bc5] hover:text-white md:-right-5 md:h-10 md:w-10"
            aria-label="Next"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {/* Sliding track */}
          <div className="overflow-hidden">
            <div
              className="flex"
              style={{
                transform: `translateX(-${current * slidePercent}%)`,
                transition: transitioning
                  ? "transform 500ms ease-in-out"
                  : "none",
              }}
            >
              {items.map((student, i) => {
                const isClone = i >= total;
                return (
                  <div
                    key={i}
                    style={{ minWidth: `${slidePercent}%` }}
                    className="box-border px-3"
                    aria-hidden={isClone || undefined}
                    inert={isClone || undefined}
                  >
                    <AchievementCard student={student} />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dot indicators */}
          <div className="mt-3 flex items-center justify-center">
            {students.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className="group/dot flex h-11 w-11 items-center justify-center"
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === dotActive ? "true" : undefined}
              >
                <span
                  className={`rounded-full transition-all duration-300 ${
                    i === dotActive
                      ? "h-2 w-6 bg-[#364bc5]"
                      : "h-2 w-2 bg-gray-300 group-hover/dot:bg-gray-400"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
