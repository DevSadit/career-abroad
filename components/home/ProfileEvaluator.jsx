"use client";
import React, { useState, useMemo, useEffect } from "react";
import { track } from "@/lib/analytics";
import { Target, ChevronRight, Calendar } from "lucide-react";
import { COUNTRIES, BACHELOR_COUNTRIES } from "@/lib/evaluator/countries.mjs";
import {
  toFundLac, formatLac,
  isEligible, evaluate, isEligibleBachelor, evaluateBachelor,
} from "@/lib/evaluator/rules.mjs";
import { primary } from "@/components/home/evaluator/matchStyles";
import EvaluatorForm from "@/components/home/evaluator/EvaluatorForm";
import ResultCard from "@/components/home/evaluator/ResultCard";
import ResultsLegend from "@/components/home/evaluator/ResultsLegend";
import ThirdCountryHint from "@/components/home/evaluator/ThirdCountryHint";

export default function ProfileEvaluator() {
  const [studyLevel, setStudyLevel] = useState("masters");

  // Masters fields
  const [cgpa, setCgpa] = useState("");
  const [publications, setPublications] = useState(0);
  const [workExp, setWorkExp] = useState(0);
  const [wantScholarship, setWantScholarship] = useState(false);

  // Bachelor fields
  const [sscGpa, setSscGpa] = useState("");
  const [hscGpa, setHscGpa] = useState("");

  // Shared fields
  const [ielts, setIelts] = useState("0");
  const [budget, setBudget] = useState("");
  const [hasSpouse, setHasSpouse] = useState(false);
  const [hasChild, setHasChild] = useState(false);
  const [canTravelIndia, setCanTravelIndia] = useState(false);

  const [rates, setRates] = useState({ EUR: 125, PLN: 28, NOK: 11 });

  useEffect(() => {
    fetch("/api/exchange-rate")
      .then((r) => r.json())
      .then((d) => setRates(d))
      .catch(() => {});
  }, []);

  const computedCountries = useMemo(
    () => COUNTRIES.map((c) => ({ ...c, minFundLac: formatLac(toFundLac(c.fundAmount, c.fundCurrency, rates)) })),
    [rates]
  );

  const computedBachelorCountries = useMemo(
    () => BACHELOR_COUNTRIES.map((c) => ({ ...c, minFundLac: formatLac(toFundLac(c.fundAmount, c.fundCurrency, rates)) })),
    [rates]
  );

  const hasProfile = cgpa !== "" && parseFloat(cgpa) > 0;
  const hasBachelorProfile = sscGpa !== "" && hscGpa !== "" && parseFloat(sscGpa) > 0 && parseFloat(hscGpa) > 0;

  // Combined percentage for bachelor: average of SSC% and HSC% (each on 5.0 scale → ×20 = %)
  const combinedPct = hasBachelorProfile
    ? Math.round(((parseFloat(sscGpa) + parseFloat(hscGpa)) / 10) * 100 * 10) / 10
    : 0;

  const results = useMemo(() => {
    if (studyLevel === "masters") {
      if (!hasProfile) return [];
      const p = {
        cgpa: parseFloat(cgpa) || 0,
        ielts: parseFloat(ielts) || 0,
        budget: parseFloat(budget) || 0,
        publications, workExp, hasSpouse, hasChild, wantScholarship, canTravelIndia,
      };
      return computedCountries
        .filter((c) => isEligible(c, p))
        .map((c) => ({ country: c, ...evaluate(c, p) }))
        .sort((a, b) => b.score - a.score);
    } else {
      if (!hasBachelorProfile) return [];
      const p = {
        combinedPct,
        ielts: parseFloat(ielts) || 0,
        budget: parseFloat(budget) || 0,
        hasSpouse, hasChild, canTravelIndia,
      };
      return computedBachelorCountries
        .filter((c) => isEligibleBachelor(c, p))
        .map((c) => ({ country: c, ...evaluateBachelor(c, p) }))
        .sort((a, b) => b.score - a.score);
    }
  }, [studyLevel, cgpa, ielts, budget, publications, workExp, hasSpouse, hasChild, wantScholarship, canTravelIndia, hasProfile, hasBachelorProfile, combinedPct, computedCountries, computedBachelorCountries]);

  const activeProfile = studyLevel === "masters" ? hasProfile : hasBachelorProfile;

  // Fire evaluator_used once per browser session, the first time results show.
  useEffect(() => {
    if (!activeProfile) return;
    try {
      if (window.sessionStorage.getItem("ca-evaluator-used")) return;
      window.sessionStorage.setItem("ca-evaluator-used", "1");
    } catch {}
    const cgpaVal = parseFloat(cgpa) || 0;
    const cgpaBand =
      studyLevel === "masters"
        ? cgpaVal >= 3.5 ? "3.5+" : cgpaVal >= 3.0 ? "3.0-3.5" : "<3.0"
        : combinedPct >= 80 ? "80%+" : combinedPct >= 70 ? "70-80%" : "<70%";
    const budgetVal = parseFloat(budget) || 0;
    const budgetBand =
      budgetVal <= 0 ? "none"
        : budgetVal < 15 ? "<15 lac"
        : budgetVal < 30 ? "15-30 lac"
        : budgetVal < 60 ? "30-60 lac"
        : "60+ lac";
    track("evaluator_used", {
      degree: studyLevel,
      cgpa_band: cgpaBand,
      budget_band: budgetBand,
      ielts: parseFloat(ielts) || 0,
      third_country: canTravelIndia,
      match_count: results.length,
      page_path: window.location.pathname,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeProfile]);

  // How many additional countries would match with "Visa via 3rd Country" ON (same rules, toggle forced on)
  const extraWithThirdCountry = useMemo(() => {
    if (canTravelIndia) return 0;
    if (studyLevel === "masters") {
      if (!hasProfile) return 0;
      const p = {
        cgpa: parseFloat(cgpa) || 0,
        ielts: parseFloat(ielts) || 0,
        budget: parseFloat(budget) || 0,
        publications, workExp, hasSpouse, hasChild, wantScholarship,
        canTravelIndia: true,
      };
      return computedCountries.filter((c) => isEligible(c, p)).length - results.length;
    }
    if (!hasBachelorProfile) return 0;
    const p = {
      combinedPct,
      ielts: parseFloat(ielts) || 0,
      budget: parseFloat(budget) || 0,
      hasSpouse, hasChild,
      canTravelIndia: true,
    };
    return computedBachelorCountries.filter((c) => isEligibleBachelor(c, p)).length - results.length;
  }, [canTravelIndia, studyLevel, hasProfile, hasBachelorProfile, cgpa, ielts, budget, publications, workExp, hasSpouse, hasChild, wantScholarship, combinedPct, computedCountries, computedBachelorCountries, results.length]);

  return (
    <section id="profile-evaluator" className="bg-white py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="rounded-3xl border border-indigo-100 bg-gradient-to-b from-[#eef2ff] via-[#f5f7ff] to-white overflow-hidden shadow-sm">
          <div className="p-6 sm:p-8 md:p-10">

            {/* Header */}
            <div className="text-center mb-8">
              <div
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold mb-4"
                style={{ backgroundColor: `${primary}12`, color: primary }}
              >
                <Target className="w-3.5 h-3.5" />
                Free Profile Evaluator
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
                Find Your Best Study Destination
              </h2>
              <p className="text-gray-500 text-sm sm:text-base max-w-lg mx-auto">
                Enter your academic profile and budget — see only the countries where you genuinely qualify.
              </p>
            </div>

            <EvaluatorForm
              studyLevel={studyLevel} setStudyLevel={setStudyLevel}
              cgpa={cgpa} setCgpa={setCgpa}
              publications={publications} setPublications={setPublications}
              workExp={workExp} setWorkExp={setWorkExp}
              wantScholarship={wantScholarship} setWantScholarship={setWantScholarship}
              sscGpa={sscGpa} setSscGpa={setSscGpa}
              hscGpa={hscGpa} setHscGpa={setHscGpa}
              hasBachelorProfile={hasBachelorProfile} combinedPct={combinedPct}
              ielts={ielts} setIelts={setIelts}
              budget={budget} setBudget={setBudget}
              hasSpouse={hasSpouse} setHasSpouse={setHasSpouse}
              hasChild={hasChild} setHasChild={setHasChild}
              canTravelIndia={canTravelIndia}
              onThirdCountryToggle={(v) => { if (v) track("evaluator_third_country_enabled", { via: "toggle", page_path: window.location.pathname }); setCanTravelIndia(v); }}
            />

            {/* Empty state before input */}
            {!activeProfile && (
              <div className="text-center py-7 bg-white rounded-2xl border border-dashed border-gray-200 mb-6">
                <Target className="w-5 h-5 mx-auto mb-2 text-gray-300" />
                <p className="text-gray-500 text-sm font-medium">
                  {studyLevel === "masters"
                    ? "Enter your CGPA and budget to see matching countries"
                    : "Enter your SSC & HSC GPA and budget to see matching countries"}
                </p>
              </div>
            )}

            {/* Results */}
            {activeProfile && (
              <>
                {results.length === 0 ? (
                  <div className="text-center py-8 bg-white rounded-2xl border border-gray-100 mb-6">
                    <p className="text-gray-700 font-semibold text-sm">No countries match your current profile</p>
                    <p className="text-gray-400 text-xs mt-1">Try adjusting budget, IELTS score, or dependent options.</p>
                    <a
                      href="#mentors"
                      className="mt-3 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white"
                      style={{ backgroundColor: primary }}
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      Book a 1:1 session with our mentors
                    </a>
                  </div>
                ) : (
                  <>
                    <ResultsLegend results={results} />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                      {results.map((r) => (
                        <ResultCard key={r.country.id} {...r} hasFamily={hasSpouse || hasChild} />
                      ))}
                    </div>
                  </>
                )}
                <ThirdCountryHint
                  extra={extraWithThirdCountry}
                  onEnable={() => { track("evaluator_third_country_enabled", { via: "hint", page_path: window.location.pathname }); setCanTravelIndia(true); }}
                />
              </>
            )}

            {/* CTA */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center items-center">
              <a
                href="#faq"
                className="inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold transition hover:opacity-90"
                style={{ backgroundColor: `${primary}12`, color: primary }}
              >
                Learn more about each country
                <ChevronRight className="w-4 h-4" />
              </a>
              <a
                href="#mentors"
                className="inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 shadow-md"
                style={{ backgroundColor: primary }}
              >
                <Calendar className="w-4 h-4" />
                Book appointment with our experts
              </a>
            </div>

          </div>
          <div className="h-1.5 bg-[#364bc5]" aria-hidden="true" />
        </div>

      </div>
    </section>
  );
}
