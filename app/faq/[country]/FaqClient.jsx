"use client";

import Image from "next/image";
import PageShell from "@/components/layout/PageShell";
import React, { useEffect, useMemo, useState } from "react";
import {
  ChevronDown,
  Search,
  HelpCircle,
  FileText,
  Database,
  GraduationCap,
  Award,
  ExternalLink,
} from "lucide-react";
import RelatedServices from "@/components/sections/RelatedServices";
import Link from "next/link";
import VisaProcessSection from "@/app/faq/_components/VisaProcessSection";
import TitleMark from "@/components/ui/TitleMark";
import { track } from "@/lib/analytics";
import site from "@/data/site.json";

export default function FaqClient({
  countryName,
  flagSrc,
  faqData,
  processData,
}) {
  const [openId, setOpenId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const toggleFAQ = (id) => {
    if (openId !== id) {
      track("faq_question_open", {
        country: window.location.pathname.split("/").filter(Boolean).pop(),
        question_id: id,
        page_path: window.location.pathname,
      });
    }
    setOpenId(openId === id ? null : id);
  };

  useEffect(() => {
    const syncFaqFromHash = () => {
      const hash = window.location.hash;

      if (!hash.startsWith("#faq-")) return;

      const targetId = hash.replace("#faq-", "");
      const matchedFaq = faqData.find((faq) => String(faq.id) === targetId);

      if (!matchedFaq) return;

      setOpenId(matchedFaq.id);

      window.requestAnimationFrame(() => {
        const element = document.getElementById(`faq-${matchedFaq.id}`);

        element?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    };

    syncFaqFromHash();
    window.addEventListener("hashchange", syncFaqFromHash);

    return () => {
      window.removeEventListener("hashchange", syncFaqFromHash);
    };
  }, [faqData]);

  const filteredFAQs = useMemo(() => {
    return faqData.filter(
      (faq) =>
        faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [faqData, searchTerm]);

  return (
    <PageShell className="px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">
        {/* Head text */}
        <div className="mb-12 space-y-2 text-center md:space-y-4">
          <span className="text-xs font-semibold tracking-widest text-indigo-600 uppercase md:text-sm">
            {countryName}{" "}
            <Image
              src={flagSrc}
              width={20}
              height={20}
              alt={countryName}
              className="inline"
            />
          </span>

          <h1 className="text-3xl leading-tight font-bold text-gray-900 sm:text-4xl md:text-4xl lg:text-5xl">
            Frequently Asked Questions (FAQs)
          </h1>

          <div className="flex justify-center">
            <TitleMark />
          </div>
        </div>

        {/* Visa process section (country-specific) */}
        {processData && <VisaProcessSection data={processData} />}

        {/* Mentor CTA block */}
        {processData?.mentor && (
          <div className="mx-auto mt-6 mb-2 max-w-6xl">
            <div
              className="rounded-xl bg-[#eef0fb] px-5 py-4"
              style={{ borderLeft: "4px solid #364bc5" }}
            >
              <p
                lang="bn"
                className="font-bn text-sm leading-relaxed sm:text-base"
                style={{ color: "#1e2e7a" }}
              >
                {processData.mentor.ctaBefore}
                <Link
                  href={processData.mentor.profileLink}
                  className="font-semibold underline underline-offset-2 hover:text-[#364bc5]"
                >
                  {processData.mentor.name}
                </Link>
                {processData.mentor.ctaAfter}
              </p>
            </div>
          </div>
        )}

        {/* Quick Reference cards (translators + health insurance) */}
        {(processData?.authorizedTranslators?.length > 0 ||
          processData?.healthInsurance?.length > 0) && (
          <div className="mx-auto mt-6 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2">
            {/* Authorized Translators */}
            {processData?.authorizedTranslators?.length > 0 && (
              <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white">
                <div className="border-b border-gray-100 px-6 pt-6 pb-2">
                  <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">
                    Spanish Embassy Dhaka Listed
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-gray-900">
                    Authorized Translators in Dhaka
                  </h3>
                </div>
                <ul className="space-y-2 px-6 py-4">
                  {processData.authorizedTranslators.map((t, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 text-sm text-gray-700"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#364bc5] text-[10px] font-bold text-white">
                        {i + 1}
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Health Insurance Options */}
            {processData?.healthInsurance?.length > 0 && (
              <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white">
                <div className="border-b border-gray-100 px-6 pt-6 pb-2">
                  <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">
                    Popular Options
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-gray-900">
                    Student Health Insurance
                  </h3>
                </div>
                <ul className="space-y-2 px-6 py-4">
                  {processData.healthInsurance.map((ins, i) => (
                    <li
                      key={i}
                      className="flex items-center justify-between gap-3 text-sm"
                    >
                      <span className="text-gray-700">{ins.name}</span>
                      <span className="shrink-0 rounded-full bg-[#364bc5]/8 px-2.5 py-0.5 text-xs font-semibold text-[#364bc5]">
                        {ins.cost}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Search bar (you had state but no input, so add it) */}
        <div className="mx-auto mt-6 mb-8 max-w-3xl">
          <div className="relative">
            <Search className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={`Search in ${countryName} FAQs...`}
              className="w-full rounded-2xl border border-gray-200 py-3 pr-4 pl-12 focus:ring-2 focus:ring-[#364bc5]/30 focus:outline-none"
            />
          </div>
        </div>

        {/* FAQ Items */}
        <div className="mx-auto max-w-6xl space-y-4">
          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((faq) => (
              <div
                key={faq.id}
                id={`faq-${faq.id}`}
                className="group scroll-mt-28 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:shadow-xl"
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="flex w-full items-start justify-between gap-4 px-6 py-5 text-left transition-colors duration-300 hover:bg-gray-50"
                >
                  <div className="flex flex-1 items-start gap-4">
                    <div
                      className={`mt-1 rounded-lg p-2 transition-all duration-300 ${
                        openId === faq.id
                          ? "bg-[#364bc5] text-white"
                          : "bg-gray-100 text-gray-600 group-hover:bg-[#364bc5]/10 group-hover:text-[#364bc5]"
                      }`}
                    >
                      <HelpCircle className="h-5 w-5" />
                    </div>

                    <h3
                      lang="bn"
                      className={`font-bn text-lg font-semibold transition-colors duration-300 ${
                        openId === faq.id
                          ? "text-[#364bc5]"
                          : "text-gray-800 group-hover:text-[#364bc5]"
                      }`}
                    >
                      {faq.question}
                    </h3>
                  </div>

                  <div
                    className={`mt-1 transition-transform duration-300 ${
                      openId === faq.id ? "rotate-180" : ""
                    }`}
                  >
                    <ChevronDown
                      className={`h-6 w-6 transition-colors duration-300 ${
                        openId === faq.id
                          ? "text-[#364bc5]"
                          : "text-gray-400 group-hover:text-[#364bc5]"
                      }`}
                    />
                  </div>
                </button>

                <div
                  className={`transition-all duration-500 ease-in-out ${
                    openId === faq.id
                      ? "max-h-[1000px] opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-6 pb-6 pl-[76px]">
                    <div className="border-t border-gray-100 pt-2">
                      <p
                        lang="bn"
                        className="font-bn leading-relaxed whitespace-pre-line text-gray-600"
                      >
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="py-12 text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
                <Search className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-gray-800">
                No results found
              </h3>
              <p className="text-gray-600">
                Try searching with different keywords
              </p>
            </div>
          )}
        </div>

        {/* More Resources */}
        {processData?.resources?.length > 0 && (
          <div className="mx-auto mt-12 max-w-6xl">
            <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white">
              <div
                className="flex items-center gap-3 border-b border-gray-100 px-6 py-5 sm:px-8"
                style={{ backgroundColor: "#364bc508" }}
              >
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-xl"
                  style={{ backgroundColor: "#364bc518" }}
                >
                  <ExternalLink
                    className="h-4 w-4"
                    style={{ color: "#364bc5" }}
                  />
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">
                    {countryName}
                  </p>
                  <h3 className="text-base font-semibold text-gray-900">
                    More Resources
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2 sm:p-8">
                {processData.resources.map((r, i) => {
                  if (r.icon === "youtube") {
                    return (
                      <a
                        key={i}
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group col-span-1 flex items-center gap-4 overflow-hidden rounded-2xl border border-red-100 bg-red-50 transition-all duration-200 hover:-translate-y-0.5 hover:border-red-300 hover:shadow-lg sm:col-span-2"
                      >
                        {/* Thumbnail */}
                        <div className="relative h-24 w-36 shrink-0 overflow-hidden bg-gray-900 sm:h-28 sm:w-48">
                          {r.thumbnail && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={r.thumbnail}
                              alt={r.label}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          )}
                          {/* Play overlay */}
                          <div className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors duration-200 group-hover:bg-black/20">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-600 shadow-lg">
                              <svg
                                className="ml-0.5 h-5 w-5 text-white"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                              >
                                <path d="M8 5v14l11-7z" />
                              </svg>
                            </div>
                          </div>
                        </div>
                        {/* Text */}
                        <div className="min-w-0 flex-1 py-4 pr-4">
                          <div className="mb-1.5 flex items-center gap-1.5">
                            <svg
                              className="h-4 w-4 shrink-0 text-red-600"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                            >
                              <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                            </svg>
                            <p className="text-xs font-bold tracking-widest text-red-500 uppercase">
                              {r.url.includes("playlist")
                                ? "YouTube Playlist"
                                : "YouTube Video"}
                            </p>
                          </div>
                          <p className="text-sm leading-snug font-semibold text-gray-800 transition-colors duration-200 group-hover:text-red-600 sm:text-base">
                            {r.label}
                          </p>
                          <p className="mt-1 flex items-center gap-1 text-xs text-gray-400">
                            {r.url.includes("playlist")
                              ? "Watch all videos"
                              : "Watch on YouTube"}{" "}
                            <ExternalLink className="h-3 w-3" />
                          </p>
                        </div>
                      </a>
                    );
                  }

                  const icons = {
                    file: FileText,
                    database: Database,
                    graduation: GraduationCap,
                    award: Award,
                  };
                  const Icon = icons[r.icon] ?? ExternalLink;
                  const palette = ["#364bc5", "#7c3aed", "#0891b2", "#059669"];
                  const color = palette[i % palette.length];

                  return (
                    <a
                      key={i}
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                      style={{
                        borderColor: `${color}22`,
                        backgroundColor: `${color}06`,
                      }}
                    >
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-110"
                        style={{ backgroundColor: `${color}18` }}
                      >
                        <Icon className="h-5 w-5" style={{ color }} />
                      </div>
                      <span className="flex-1 text-sm leading-snug font-semibold text-gray-800 transition-colors duration-200 group-hover:text-[#364bc5]">
                        {r.label}
                      </span>
                      <ExternalLink className="h-4 w-4 shrink-0 text-gray-300 transition-colors duration-200 group-hover:text-[#364bc5]" />
                    </a>
                  );
                })}
              </div>

              <div className="h-1" style={{ backgroundColor: "#364bc5" }} />
            </div>
          </div>
        )}

        {/* Related Services */}
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <RelatedServices title="All of Our Services" />
        </div>

        {/* Bottom CTA */}
        <div className="mx-auto mt-16 max-w-6xl text-center">
          <div className="rounded-3xl bg-linear-to-r from-[#364bc5] to-[#4a5fd9] p-8 shadow-2xl md:p-12">
            <h3 className="mb-4 text-2xl font-bold text-white md:text-3xl">
              Still have questions?
            </h3>
            <p className="mb-6 text-lg text-white/90">
              Our team is here to help you with your {countryName} study journey
            </p>
            <Link
              href={`mailto:${site.contact.email}`}
              className="transform rounded-full bg-white px-8 py-3 font-semibold text-[#364bc5] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-gray-50 hover:shadow-xl"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
