"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import reviews from "@/data/reviews.json";

const PRIMARY = "#364bc5";
const INTERVAL = 28000;

function useVisibleCount() {
  const [count, setCount] = useState(1);
  useEffect(() => {
    const update = () => setCount(window.innerWidth >= 1024 ? 2 : 1);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return count;
}

const WA_SVG = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const PrevIcon = () => (
  <svg
    className="h-4 w-4"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path d="M15 18l-6-6 6-6" />
  </svg>
);
const NextIcon = () => (
  <svg
    className="h-4 w-4"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path d="M9 18l6-6-6-6" />
  </svg>
);

const ArrowBtn = ({ onClick, label, children }) => (
  <button
    onClick={onClick}
    aria-label={label}
    className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-sm transition-all hover:border-[#364bc5]/30 hover:shadow-md"
  >
    {children}
  </button>
);

export default function ReviewsCarousel() {
  const visibleCount = useVisibleCount();
  const total = reviews.length;
  const items = [...reviews, ...reviews];
  const slidePercent = 100 / visibleCount;

  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(true);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);

  const goNext = useCallback(() => setCurrent((p) => p + 1), []);
  const goPrev = () => setCurrent((p) => p - 1);

  // Infinite-loop snap-back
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

  // Auto-play
  useEffect(() => {
    if (paused) return;
    const id = setInterval(goNext, INTERVAL);
    return () => clearInterval(id);
  }, [paused, goNext]);

  // Reset on resize
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrent(0);
  }, [visibleCount]);

  const dotActive = ((current % total) + total) % total;

  // Touch swipe
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) diff > 0 ? goNext() : goPrev();
    touchStartX.current = null;
  };

  return (
    <div className="mt-8 overflow-hidden rounded-3xl border border-gray-200 bg-white">
      <div className="p-5 sm:p-8">
        <p className="text-xs tracking-wider text-gray-500 uppercase">
          Student Reviews
        </p>
        <h2 className="mt-2 text-xl font-semibold text-gray-900 sm:text-2xl">
          What Our Students Say
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Real feedback shared in our WhatsApp group after receiving their
          visas.
        </p>

        {/* Carousel */}
        <div
          className="relative mt-6"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Desktop side arrows */}
          <button
            onClick={goPrev}
            aria-label="Previous review"
            className="absolute top-1/2 -left-5 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-sm transition-shadow hover:shadow-md sm:flex"
          >
            <PrevIcon />
          </button>

          {/* Track */}
          <div
            className="overflow-hidden sm:mx-4"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex"
              style={{
                transform: `translateX(-${current * slidePercent}%)`,
                transition: transitioning
                  ? "transform 500ms ease-in-out"
                  : "none",
              }}
            >
              {items.map((r, i) => (
                <div
                  key={i}
                  style={{ minWidth: `${slidePercent}%` }}
                  className="box-border sm:px-3"
                  aria-hidden={i >= total ? "true" : undefined}
                  inert={i >= total ? true : undefined}
                >
                  <div
                    className="flex flex-col rounded-2xl border bg-white p-4 sm:p-5"
                    style={{
                      borderColor: `${PRIMARY}22`,
                      borderTop: `3px solid ${PRIMARY}`,
                    }}
                  >
                    {/* Date + quote mark */}
                    <div className="mb-2 flex items-start justify-between">
                      <span
                        className="font-serif text-4xl leading-none select-none"
                        style={{ color: `${PRIMARY}25` }}
                      >
                        ❝
                      </span>
                      <span className="shrink-0 rounded-full border border-gray-100 bg-gray-50 px-2 py-0.5 text-xs text-gray-400">
                        {r.date}
                      </span>
                    </div>

                    {/* Review text */}
                    <p className="text-sm leading-relaxed text-gray-700">
                      {r.text}
                    </p>

                    {/* Attribution */}
                    <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-gray-100 pt-4">
                      <div className="flex min-w-0 flex-1 items-center gap-2.5">
                        <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-gray-100">
                          <Image
                            src={r.photo}
                            alt={r.name}
                            width={40}
                            height={40}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-gray-900">
                            {r.name}
                          </p>
                          <p className="truncate text-xs text-gray-500">
                            {r.program}
                          </p>
                          <p className="truncate text-xs text-gray-400">
                            {r.university}
                          </p>
                        </div>
                      </div>
                      <span
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-white"
                        style={{ backgroundColor: "#25D366" }}
                      >
                        {WA_SVG}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop side arrow right */}
          <button
            onClick={goNext}
            aria-label="Next review"
            className="absolute top-1/2 -right-5 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-sm transition-shadow hover:shadow-md sm:flex"
          >
            <NextIcon />
          </button>
        </div>

        {/* Mobile: arrows + dots inline / Desktop: dots only */}
        <div className="mt-5 flex items-center justify-center gap-3">
          {/* Arrows shown on mobile */}
          <span className="sm:hidden">
            <ArrowBtn onClick={goPrev} label="Previous review">
              <PrevIcon />
            </ArrowBtn>
          </span>

          {/* Dots */}
          <div className="flex items-center">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to review ${i + 1}`}
                aria-current={dotActive === i ? "true" : undefined}
                className="flex min-h-11 min-w-11 items-center justify-center"
              >
                <span
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: dotActive === i ? "24px" : "8px",
                    height: "8px",
                    backgroundColor: dotActive === i ? PRIMARY : "#d1d5db",
                  }}
                />
              </button>
            ))}
          </div>

          <span className="sm:hidden">
            <ArrowBtn onClick={goNext} label="Next review">
              <NextIcon />
            </ArrowBtn>
          </span>
        </div>
      </div>
      <div
        className="h-1.5"
        style={{ backgroundColor: PRIMARY }}
        aria-hidden="true"
      />
    </div>
  );
}
