"use client";
import { primary } from "@/components/home/evaluator/matchStyles";

export default function ThirdCountryHint({ extra, onEnable }) {
  if (!(extra > 0)) return null;
  return (
    <div
      className="mt-4 flex flex-col items-center justify-center gap-3 rounded-2xl border px-4 py-3 text-center sm:flex-row"
      style={{ borderColor: `${primary}33`, backgroundColor: `${primary}06` }}
    >
      <p className="text-xs font-medium text-gray-700 sm:text-sm">
        {extra} {extra === 1 ? "more country matches" : "more countries match"}{" "}
        if you can submit your visa through a third country (e.g. India)
      </p>
      <button
        type="button"
        onClick={onEnable}
        className="shrink-0 rounded-full px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90"
        style={{ backgroundColor: primary }}
      >
        Switch on &ldquo;Visa via 3rd Country&rdquo;
      </button>
    </div>
  );
}
