"use client";
import React, { useState, useMemo, useEffect } from "react";
import { track } from "@/lib/analytics";
import { Target, ChevronRight, Calendar } from "lucide-react";
import { COUNTRIES, BACHELOR_COUNTRIES } from "@/lib/evaluator/countries.mjs";
import {
  toFundLac,
  formatLac,
  isEligible,
  evaluate,
  isEligibleBachelor,
  evaluateBachelor,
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
    () =>
      COUNTRIES.map((c) => ({
        ...c,
        minFundLac: formatLac(toFundLac(c.fundAmount, c.fundCurrency, rates)),
      })),
    [rates],
  );

  const computedBachelorCountries = useMemo(
    () =>
      BACHELOR_COUNTRIES.map((c) => ({
        ...c,
        minFundLac: formatLac(toFundLac(c.fundAmount, c.fundCurrency, rates)),
      })),
    [rates],
  );

  const hasProfile = cgpa !== "" && parseFloat(cgpa) > 0;
  const hasBachelorProfile =
    sscGpa !== "" &&
    hscGpa !== "" &&
    parseFloat(sscGpa) > 0 &&
    parseFloat(hscGpa) > 0;

  // Combined percentage for bachelor: average of SSC% and HSC% (each on 5.0 scale → ×20 = %)
  const combinedPct = hasBachelorProfile
    ? Math.round(((parseFloat(sscGpa) + parseFloat(hscGpa)) / 10) * 100 * 10) /
      10
    : 0;

  const results = useMemo(() => {
    if (studyLevel === "masters") {
      if (!hasProfile) return [];
      const p = {
        cgpa: parseFloat(cgpa) || 0,
        ielts: parseFloat(ielts) || 0,
        budget: parseFloat(budget) || 0,
        publications,
        workExp,
        hasSpouse,
        hasChild,
        wantScholarship,
        canTravelIndia,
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
        hasSpouse,
        hasChild,
        canTravelIndia,
      };
      return computedBachelorCountries
        .filter((c) => isEligibleBachelor(c, p))
        .map((c) => ({ country: c, ...evaluateBachelor(c, p) }))
        .sort((a, b) => b.score - a.score);
    }
  }, [
    studyLevel,
    cgpa,
    ielts,
    budget,
    publications,
    workExp,
    hasSpouse,
    hasChild,
    wantScholarship,
    canTravelIndia,
    hasProfile,
    hasBachelorProfile,
    combinedPct,
    computedCountries,
    computedBachelorCountries,
  ]);

  const activeProfile =
    studyLevel === "masters" ? hasProfile : hasBachelorProfile;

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
        ? cgpaVal >= 3.5
          ? "3.5+"
          : cgpaVal >= 3.0
            ? "3.0-3.5"
            : "<3.0"
        : combinedPct >= 80
          ? "80%+"
          : combinedPct >= 70
            ? "70-80%"
            : "<70%";
    const budgetVal = parseFloat(budget) || 0;
    const budgetBand =
      budgetVal <= 0
        ? "none"
        : budgetVal < 15
          ? "<15 lac"
          : budgetVal < 30
            ? "15-30 lac"
            : budgetVal < 60
              ? "30-60 lac"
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
        publications,
        workExp,
        hasSpouse,
        hasChild,
        wantScholarship,
        canTravelIndia: true,
      };
      return (
        computedCountries.filter((c) => isEligible(c, p)).length -
        results.length
      );
    }
    if (!hasBachelorProfile) return 0;
    const p = {
      combinedPct,
      ielts: parseFloat(ielts) || 0,
      budget: parseFloat(budget) || 0,
      hasSpouse,
      hasChild,
      canTravelIndia: true,
    };
    return (
      computedBachelorCountries.filter((c) => isEligibleBachelor(c, p)).length -
      results.length
    );
  }, [
    canTravelIndia,
    studyLevel,
    hasProfile,
    hasBachelorProfile,
    cgpa,
    ielts,
    budget,
    publications,
    workExp,
    hasSpouse,
    hasChild,
    wantScholarship,
    combinedPct,
    computedCountries,
    computedBachelorCountries,
    results.length,
  ]);

  return (
    <section id="profile-evaluator" className="bg-white py-10 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-indigo-100 bg-gradient-to-b from-[#eef2ff] via-[#f5f7ff] to-white shadow-sm">
          <div className="p-6 sm:p-8 md:p-10">
            {/* Header */}
            <div className="mb-8 text-center">
              <div
                className="mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold"
                style={{ backgroundColor: `${primary}12`, color: primary }}
              >
                <Target className="h-3.5 w-3.5" />
                Free Profile Evaluator
              </div>
              <h2 className="mb-3 text-3xl font-bold text-gray-900 sm:text-4xl">
                Find Your Best Study Destination
              </h2>
              <p className="mx-auto max-w-lg text-sm text-gray-500 sm:text-base">
                Enter your academic profile and budget — see only the countries
                where you genuinely qualify.
              </p>
            </div>

            <EvaluatorForm
              studyLevel={studyLevel}
              setStudyLevel={setStudyLevel}
              cgpa={cgpa}
              setCgpa={setCgpa}
              publications={publications}
              setPublications={setPublications}
              workExp={workExp}
              setWorkExp={setWorkExp}
              wantScholarship={wantScholarship}
              setWantScholarship={setWantScholarship}
              sscGpa={sscGpa}
              setSscGpa={setSscGpa}
              hscGpa={hscGpa}
              setHscGpa={setHscGpa}
              hasBachelorProfile={hasBachelorProfile}
              combinedPct={combinedPct}
              ielts={ielts}
              setIelts={setIelts}
              budget={budget}
              setBudget={setBudget}
              hasSpouse={hasSpouse}
              setHasSpouse={setHasSpouse}
              hasChild={hasChild}
              setHasChild={setHasChild}
              canTravelIndia={canTravelIndia}
              onThirdCountryToggle={(v) => {
                if (v)
                  track("evaluator_third_country_enabled", {
                    via: "toggle",
                    page_path: window.location.pathname,
                  });
                setCanTravelIndia(v);
              }}
            />

            {/* Empty state before input */}
            {!activeProfile && (
              <div className="mb-6 rounded-2xl border border-dashed border-gray-200 bg-white py-7 text-center">
                <Target className="mx-auto mb-2 h-5 w-5 text-gray-300" />
                <p className="text-sm font-medium text-gray-500">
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
                  <div className="mb-6 rounded-2xl border border-gray-100 bg-white py-8 text-center">
                    <p className="text-sm font-semibold text-gray-700">
                      No countries match your current profile
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      Try adjusting budget, IELTS score, or dependent options.
                    </p>
                    <a
                      href="#mentors"
                      className="mt-3 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white"
                      style={{ backgroundColor: primary }}
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      Book a 1:1 session with our mentors
                    </a>
                  </div>
                ) : (
                  <>
                    <ResultsLegend results={results} />
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                      {results.map((r) => (
                        <ResultCard
                          key={r.country.id}
                          {...r}
                          hasFamily={hasSpouse || hasChild}
                        />
                      ))}
                    </div>
                  </>
                )}
                <ThirdCountryHint
                  extra={extraWithThirdCountry}
                  onEnable={() => {
                    track("evaluator_third_country_enabled", {
                      via: "hint",
                      page_path: window.location.pathname,
                    });
                    setCanTravelIndia(true);
                  }}
                />
              </>
            )}

            {/* CTA */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#faq"
                className="inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold transition hover:opacity-90"
                style={{ backgroundColor: `${primary}12`, color: primary }}
              >
                Learn more about each country
                <ChevronRight className="h-4 w-4" />
              </a>
              <a
                href="#mentors"
                className="inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:opacity-90"
                style={{ backgroundColor: primary }}
              >
                <Calendar className="h-4 w-4" />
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
