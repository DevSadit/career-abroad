"use client";
import { MATCH } from "@/components/home/evaluator/matchStyles";

export default function ResultsLegend({ results }) {
  return (
    <div
      className="mb-5 flex flex-wrap items-center justify-center gap-2"
      role="group"
      aria-label="Match tier legend"
    >
      <span className="mr-1 text-xs font-medium text-gray-500">
        {results.length} countries matched · Legend:
      </span>
      {Object.entries(MATCH)
        .filter(([key]) => results.some((r) => r.matchLevel === key))
        .map(([key, m]) => (
          <span
            key={key}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-white"
            style={{ backgroundColor: m.bg }}
          >
            {m.label}
          </span>
        ))}
    </div>
  );
}
