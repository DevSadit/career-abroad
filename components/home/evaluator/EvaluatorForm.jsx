"use client";
import { AlertTriangle, GraduationCap, BookOpen } from "lucide-react";
import { primary } from "@/components/home/evaluator/matchStyles";

const Toggle = ({ value, onChange, label }) => (
  <button
    type="button"
    onClick={() => onChange(!value)}
    className="flex items-center gap-2.5 select-none group"
  >
    <div
      className="relative w-10 h-5 rounded-full transition-colors duration-200 shrink-0"
      style={{ backgroundColor: value ? primary : "#d1d5db" }}
    >
      <div
        className="absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200"
        style={{ transform: value ? "translateX(1.25rem)" : "translateX(0.125rem)" }}
      />
    </div>
    <span className="text-sm font-medium text-gray-700">{label}</span>
  </button>
);

const PillGroup = ({ options, value, onChange }) => (
  <div className="flex gap-1.5">
    {options.map((opt) => (
      <button
        key={opt.value}
        type="button"
        onClick={() => onChange(opt.value)}
        className="rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all"
        style={
          value === opt.value
            ? { backgroundColor: primary, color: "#fff" }
            : { backgroundColor: "#f1f5f9", color: "#475569" }
        }
      >
        {opt.label}
      </button>
    ))}
  </div>
);

export default function EvaluatorForm({
  studyLevel, setStudyLevel,
  cgpa, setCgpa, publications, setPublications, workExp, setWorkExp,
  wantScholarship, setWantScholarship,
  sscGpa, setSscGpa, hscGpa, setHscGpa, hasBachelorProfile, combinedPct,
  ielts, setIelts, budget, setBudget,
  hasSpouse, setHasSpouse, hasChild, setHasChild,
  canTravelIndia, onThirdCountryToggle,
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-7 mb-6">

      {/* Study level toggle */}
      <div className="flex gap-1 mb-6 bg-gray-100 p-1 rounded-xl w-fit">
        <button
          type="button"
          onClick={() => setStudyLevel("masters")}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200"
          style={studyLevel === "masters"
            ? { backgroundColor: primary, color: "#fff", boxShadow: "0 1px 6px rgba(54,75,197,0.3)" }
            : { backgroundColor: "transparent", color: "#6b7280" }}
        >
          <GraduationCap className="w-3.5 h-3.5" />
          Masters
        </button>
        <button
          type="button"
          onClick={() => setStudyLevel("bachelor")}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200"
          style={studyLevel === "bachelor"
            ? { backgroundColor: primary, color: "#fff", boxShadow: "0 1px 6px rgba(54,75,197,0.3)" }
            : { backgroundColor: "transparent", color: "#6b7280" }}
        >
          <BookOpen className="w-3.5 h-3.5" />
          Bachelor
        </button>
      </div>

      {/* Row 1 — academic inputs */}
      {studyLevel === "masters" ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
          <div>
            <label htmlFor="pe-cgpa" className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              CGPA (out of 4.0)
            </label>
            <input
              id="pe-cgpa"
              type="number" min="0" max="4" step="0.01" inputMode="decimal"
              value={cgpa} onChange={(e) => setCgpa(e.target.value)}
              placeholder="e.g. 3.20"
              className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition bg-white"
            />
          </div>

          <div>
            <label htmlFor="pe-ielts" className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              IELTS Score
            </label>
            <select
              id="pe-ielts"
              value={ielts} onChange={(e) => setIelts(e.target.value)}
              className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition bg-white cursor-pointer"
            >
              <option value="0">Not yet appeared</option>
              <option value="5.0">5.0 — Below B2</option>
              <option value="5.5">5.5 — B2 (minimum)</option>
              <option value="6.0">6.0 — B2+</option>
              <option value="6.5">6.5</option>
              <option value="7.0">7.0+</option>
            </select>
          </div>

          <div>
            <label htmlFor="pe-budget" className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Available Budget (lac ৳)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">৳</span>
              <input
                id="pe-budget"
                type="number" min="0" step="1" inputMode="numeric"
                value={budget} onChange={(e) => setBudget(e.target.value)}
                placeholder="e.g. 15"
                className="w-full rounded-xl border border-gray-200 pl-7 pr-14 py-2.5 text-sm font-semibold text-gray-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition bg-white"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-400">lac</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          <div>
            <label htmlFor="pe-ssc" className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              SSC / O-Level GPA
            </label>
            <div className="relative">
              <input
                id="pe-ssc"
                type="number" min="0" max="5" step="0.01" inputMode="decimal"
                value={sscGpa} onChange={(e) => setSscGpa(e.target.value)}
                placeholder="e.g. 4.50"
                className="w-full rounded-xl border border-gray-200 px-4 pr-14 py-2.5 text-sm font-semibold text-gray-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition bg-white"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-400">/ 5</span>
            </div>
          </div>

          <div>
            <label htmlFor="pe-hsc" className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              HSC / A-Level GPA
            </label>
            <div className="relative">
              <input
                id="pe-hsc"
                type="number" min="0" max="5" step="0.01" inputMode="decimal"
                value={hscGpa} onChange={(e) => setHscGpa(e.target.value)}
                placeholder="e.g. 4.00"
                className="w-full rounded-xl border border-gray-200 px-4 pr-14 py-2.5 text-sm font-semibold text-gray-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition bg-white"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-400">/ 5</span>
            </div>
            {hasBachelorProfile && (
              <p className="mt-1.5 text-xs font-semibold" style={{ color: primary }}>
                Combined: {combinedPct}%
              </p>
            )}
          </div>

          <div>
            <label htmlFor="pe-ielts-b" className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              IELTS Score
            </label>
            <select
              id="pe-ielts-b"
              value={ielts} onChange={(e) => setIelts(e.target.value)}
              className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition bg-white cursor-pointer"
            >
              <option value="0">Not yet appeared</option>
              <option value="5.0">5.0</option>
              <option value="5.5">5.5</option>
              <option value="6.0">6.0</option>
              <option value="6.5">6.5</option>
              <option value="7.0">7.0+</option>
            </select>
          </div>

          <div>
            <label htmlFor="pe-budget-b" className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Available Budget (lac ৳)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">৳</span>
              <input
                id="pe-budget-b"
                type="number" min="0" step="1" inputMode="numeric"
                value={budget} onChange={(e) => setBudget(e.target.value)}
                placeholder="e.g. 15"
                className="w-full rounded-xl border border-gray-200 pl-7 pr-14 py-2.5 text-sm font-semibold text-gray-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition bg-white"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-400">lac</span>
            </div>
          </div>
        </div>
      )}

      {/* Row 2 — publications + work exp (masters only) */}
      {studyLevel === "masters" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2.5">
              Publications
            </label>
            <PillGroup value={publications} onChange={setPublications}
              options={[{ label: "None", value: 0 }, { label: "1", value: 1 }, { label: "2+", value: 2 }]}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2.5">
              Work Experience
            </label>
            <PillGroup value={workExp} onChange={setWorkExp}
              options={[{ label: "None", value: 0 }, { label: "1 yr", value: 1 }, { label: "2+ yrs", value: 2 }]}
            />
          </div>
        </div>
      )}

      {/* Toggles */}
      <div className={`grid gap-y-4 ${studyLevel === "masters" ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-2 sm:grid-cols-3"}`}>
        <Toggle value={hasSpouse} onChange={setHasSpouse} label="Bringing Spouse" />
        <Toggle value={hasChild} onChange={setHasChild} label="Bringing Child" />
        {studyLevel === "masters" && (
          <Toggle value={wantScholarship} onChange={setWantScholarship} label="Need Scholarship" />
        )}
        <Toggle value={canTravelIndia} onChange={onThirdCountryToggle} label="Visa via 3rd Country" />
      </div>

      {/* Bachelor education years note */}
      {studyLevel === "bachelor" && (
        <div className="mt-5 flex items-start gap-2 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-600 mt-0.5 shrink-0" />
          <p className="text-xs text-amber-800 leading-relaxed">
            <span className="font-semibold">Education years note:</span> Bangladesh HSC = 12 years of education. Denmark & Germany require 13 years, Austria requires 14 years — HSC graduates are not directly eligible for those countries.
          </p>
        </div>
      )}
    </div>
  );
}
