import React from "react";
import PageShell from "@/components/layout/PageShell";
import Image from "next/image";
import Link from "next/link";
import RelatedServices from "@/components/sections/RelatedServices";
import StudentPortalBanner from "@/components/sections/StudentPortalBanner";
import mentors from "@/data/mentors.json";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
const toBanglaNumeral = (n) =>
  String(n)
    .split("")
    .map((d) => BN_DIGITS[d] ?? d)
    .join("");
const mentorCountBn = toBanglaNumeral(mentors.length);

export const metadata = {
  title: "Complete Mentorship Program | Career Abroad Mentors",
  description:
    "30-session live + recorded mentorship program — from profile building to visa. €150 for one full application cycle to European universities.",
  alternates: {
    canonical: "https://www.ahsansuny.com/complete-mentorship-program",
  },
  openGraph: {
    title: "Complete Mentorship Program | Career Abroad Mentors",
    description:
      "30-session live + recorded mentorship program — from profile building to visa. €150 for one full application cycle to European universities.",
    url: "https://www.ahsansuny.com/complete-mentorship-program",
    siteName: "Career Abroad Mentors",
    images: [
      {
        url: "https://www.ahsansuny.com/unnamed.png",
        width: 800,
        height: 800,
        alt: "Career Abroad Mentors",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Complete Mentorship Program | Career Abroad Mentors",
    description:
      "30-session live + recorded mentorship — €150 for one full European application cycle.",
  },
};
import PriceDisplay from "@/components/ui/PriceDisplay";
import StudyTimeline from "@/app/complete-mentorship-program/StudyTimeline";
import ReviewsCarousel from "@/app/complete-mentorship-program/ReviewsCarousel";
import {
  CheckCircle2,
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Video,
  Users,
  FileText,
  Mail,
  ShieldCheck,
  GraduationCap,
  UserCheck,
  Award,
  ChevronRight,
  CreditCard,
  BookOpen,
  Building2,
  ListChecks,
  FolderOpen,
  FileDown,
  FileCheck2,
  HelpCircle,
} from "lucide-react";
import site from "@/data/site.json";
import EvaluatorNotice from "@/components/sections/EvaluatorNotice";
import { jsonLd } from "@/lib/seo";

const Page = () => {
  const primary = "#364bc5";
  const palette = [
    "#364bc5",
    "#7c3aed",
    "#0891b2",
    "#059669",
    "#d97706",
    "#0369a1",
  ];

  const deliverables = [
    "Personalized shortlist + Plan A/B/C roadmap",
    "Scholarship tracker + application deadline tracker",
    "SOP framework + revision checklist",
    "Email templates + follow-up templates",
    "Visa documentation checklist + mock interview question bank",
  ];

  const meta = [
    { icon: CalendarDays, label: "Total sessions", value: "30" },
    { icon: Video, label: "Recorded", value: "10 sessions" },
    { icon: Users, label: "Live", value: "20 sessions" },
    { icon: BadgeCheck, label: "Includes", value: "Courses A to F" },
  ];

  const highlightsBn = [
    "সেলফ-মোটিভেটেড শিক্ষার্থীদের জন্য Higher Study Mentorship Program",
    `USA ও Europe-এর ${mentorCountBn} জন অভিজ্ঞ মেন্টর—রিসার্চ/কাজ/হায়ার স্টাডির পাশাপাশি গাইড করবেন`,
    "এজেন্সি ডিপেন্ডেন্ট না হয়ে ১ বছরব্যাপী মেন্টরিং ও গাইডেন্স এর মাধ্যমে উচ্চশিক্ষা, স্কলারশিপ ও ভিসা ডকুমেন্টেশন প্রস্তুতি",
  ];

  const eligibilityBn = [
    "মাস্টার্স আবেদনকারীর ন্যূনতম CGPA 2.80",
    "ব্যাচেলর আবেদনকারীর ন্যূনতম GPA 4.5 (SSC & HSC)",
    "Applicant নিজ দায়িত্বে Dual currency ব্যাংক কার্ড দিয়ে payment করবে",
    "Applicant নিজেই সব কিছু করবেন; মেন্টর শুধু গাইড করবেন",
    "কোন ধরনের funding/solvency সাপোর্ট দেওয়া হবে না; তবে financial document presentation-এ গাইড থাকবে",
  ];

  const journeyPhases = [
    {
      title: "Profile Building",
      sessions: "4 sessions",
      icon: UserCheck,
      color: "#364bc5",
      bg: "#eef0fb",
      steps: [
        "CV writing & review",
        "LinkedIn profile optimisation",
        "Portfolio & LOR planning",
      ],
    },
    {
      title: "Academic Emailing",
      sessions: "2 sessions",
      icon: Mail,
      color: "#7c3aed",
      bg: "#f5f3ff",
      steps: [
        "Cold email strategy & templates",
        "Professor & lab outreach system",
        "Follow-up rules & timing",
      ],
    },
    {
      title: "SOP & Motivation Letter",
      sessions: "4 sessions",
      icon: FileText,
      color: "#0891b2",
      bg: "#ecfeff",
      steps: [
        "Story framing & structure",
        "Step-by-step writing system",
        "Revision & refinement checklist",
      ],
    },
    {
      title: "University & Application",
      sessions: "10 sessions",
      icon: GraduationCap,
      color: "#059669",
      bg: "#ecfdf5",
      steps: [
        "Program shortlisting by fit & funding",
        "Portal handling & deadline tracking",
        "Document packaging & submission",
      ],
    },
    {
      title: "Scholarships",
      sessions: "5 sessions",
      icon: Award,
      color: "#d97706",
      bg: "#fffbeb",
      steps: [
        "National & regional eligibility mapping",
        "Scholarship document set",
        "Application tracker setup",
      ],
    },
    {
      title: "Visa & Documentation",
      sessions: "5 sessions",
      icon: ShieldCheck,
      color: "#0369a1",
      bg: "#eff6ff",
      steps: [
        "Visa documentation checklist",
        "Financial document presentation",
        "Mock interview preparation",
      ],
    },
  ];

  const registrationUrl = "https://forms.gle/KS6eF5vBJGSeB9sv8";
  const talkToUsUrl = `mailto:${site.contact.email}`;

  return (
    <PageShell className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "Course",
          name: "Complete Mentorship Program",
          description:
            "30-session live + recorded mentorship program — from profile building to visa, covering one full application cycle to European universities.",
          url: "https://www.ahsansuny.com/complete-mentorship-program",
          provider: {
            "@type": "Organization",
            name: "Career Abroad Mentors",
            url: "https://www.ahsansuny.com",
          },
          offers: {
            "@type": "Offer",
            price: "150",
            priceCurrency: "EUR",
          },
          hasCourseInstance: {
            "@type": "CourseInstance",
            courseMode: "online",
            courseWorkload: "PT30H",
          },
        })}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── Hero ── */}
        <div className="rounded-3xl border border-gray-200 bg-white">
          <div className="p-6 sm:p-10">
            <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
              {/* Left: title + meta */}
              <div className="max-w-2xl">
                <div
                  className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium"
                  style={{
                    borderColor: `${primary}22`,
                    color: primary,
                    backgroundColor: `${primary}08`,
                  }}
                >
                  <BadgeCheck className="h-4 w-4" />
                  Complete Mentorship • One application cycle
                </div>

                <h1 className="mt-5 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                  Complete Mentorship Program{" "}
                  <span style={{ color: primary }}>(30 Sessions)</span>
                </h1>

                <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">
                  End-to-end guidance from profile building to visa — structured
                  across 30 sessions covering one full application cycle.
                </p>

                {/* Meta stats */}
                <div className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
                  {meta.map((m, idx) => {
                    const Icon = m.icon;
                    const c = palette[idx];
                    return (
                      <div
                        key={m.label}
                        className="rounded-2xl border p-4"
                        style={{
                          borderColor: `${c}33`,
                          borderTop: `3px solid ${c}`,
                          backgroundColor: `${c}0d`,
                        }}
                      >
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4" style={{ color: c }} />
                          <span className="text-xs tracking-wider text-gray-500 uppercase">
                            {m.label}
                          </span>
                        </div>
                        <p
                          className="mt-1 text-sm font-bold"
                          style={{ color: c }}
                        >
                          {m.value}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* 1:1 session callout */}
                <EvaluatorNotice className="mt-8" />
              </div>

              {/* Right: pricing card */}
              <div className="w-full lg:w-105">
                <div className="relative overflow-hidden rounded-3xl border border-gray-200 bg-white">
                  {/* Corner ribbon */}
                  <div
                    className="absolute text-center font-bold whitespace-nowrap text-white shadow-md"
                    style={{
                      top: "24px",
                      right: "-40px",
                      width: "170px",
                      transform: "rotate(45deg)",
                      backgroundColor: primary,
                      fontSize: "11px",
                      letterSpacing: "0.06em",
                      padding: "6px 0",
                    }}
                  >
                    1 Year Access
                  </div>
                  <div className="p-6 sm:p-7">
                    <p className="text-sm text-gray-600">Program fee</p>
                    <div className="mt-2">
                      <PriceDisplay amountEur={150} />
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                      <span
                        className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold"
                        style={{
                          borderColor: `${primary}22`,
                          color: primary,
                          backgroundColor: `${primary}08`,
                        }}
                      >
                        30 classes (10 recorded + 20 live)
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs text-gray-500">
                        <CreditCard className="h-3 w-3" />
                        দুই কিস্তিতে পরিশোধ করা যাবে
                      </span>
                    </div>

                    <div className="group relative mt-3 flex cursor-default items-center gap-3 overflow-hidden rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 transition-all duration-300 hover:border-amber-300 hover:bg-amber-100 hover:shadow-md">
                      {/* Shimmer sweep on hover */}
                      <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 ease-in-out group-hover:translate-x-full" />

                      <Image
                        src="/Cashback.png"
                        alt="50% Cashback"
                        width={54}
                        height={54}
                        className="shrink-0 transition-transform duration-300 group-hover:scale-110"
                      />

                      <p className="text-sm leading-snug font-semibold text-amber-800">
                        For Fully Funded Scholarship Winners
                      </p>
                    </div>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <a
                        href={registrationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Enroll Now (opens in new tab)"
                        data-track="enroll_click"
                        data-track-item="mentorship"
                        className="w-full rounded-2xl px-5 py-3.5 text-center text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 active:translate-y-0"
                        style={{ backgroundColor: primary }}
                      >
                        Enroll Now{" "}
                        <ArrowRight className="ml-2 inline-block h-4 w-4" />
                      </a>
                      <a
                        href={talkToUsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full rounded-2xl border border-gray-300 bg-white px-5 py-3.5 text-center text-sm font-semibold text-gray-900 hover:bg-gray-50"
                      >
                        Write Us
                      </a>
                    </div>
                    <p className="mt-3 text-center text-xs text-gray-400">
                      Before enrolling, read our{" "}
                      <Link
                        href="/mentorship-policy"
                        className="underline underline-offset-2 transition-colors hover:text-gray-600"
                        style={{ color: primary }}
                      >
                        Mentorship Policy
                      </Link>
                    </p>
                  </div>
                  <div
                    className="h-1.5"
                    style={{ backgroundColor: primary }}
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Journey Flow ── */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-gray-200 bg-white">
          <div className="p-6 sm:p-8">
            <p className="text-xs tracking-wider text-gray-500 uppercase">
              Your Journey
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-gray-900">
              From Profile to Visa —{" "}
              <span style={{ color: primary }}>30 Sessions, One Cycle</span>
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              A structured path through every stage of studying abroad.{" "}
              <Link
                href="/mentorship-policy"
                className="underline underline-offset-2 transition-colors hover:text-gray-700"
                style={{ color: primary }}
              >
                See full policy →
              </Link>
            </p>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {journeyPhases.map((phase, idx) => {
                const Icon = phase.icon;
                return (
                  <div
                    key={idx}
                    className="relative rounded-2xl border p-5 transition-all hover:shadow-lg"
                    style={{
                      borderColor: `${phase.color}33`,
                      borderTop: `3px solid ${phase.color}`,
                      backgroundColor: phase.bg,
                    }}
                  >
                    {(idx + 1) % 3 !== 0 && idx < journeyPhases.length - 1 && (
                      <span className="absolute top-6 -right-3 z-10 hidden h-6 w-6 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm lg:flex">
                        <ChevronRight className="h-3.5 w-3.5 text-gray-400" />
                      </span>
                    )}
                    <div className="mb-4 flex items-center gap-3">
                      <div
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white shadow-sm"
                        style={{ backgroundColor: phase.color }}
                      >
                        {idx + 1}
                      </div>
                      <span
                        className="rounded-full px-2 py-0.5 text-xs font-semibold tracking-wider uppercase"
                        style={{
                          color: phase.color,
                          backgroundColor: `${phase.color}18`,
                        }}
                      >
                        {phase.sessions}
                      </span>
                    </div>
                    <Icon
                      className="mb-2 h-6 w-6"
                      style={{ color: phase.color }}
                    />
                    <h3 className="text-base font-semibold text-gray-900">
                      {phase.title}
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {phase.steps.map((s, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs leading-relaxed text-gray-600"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: phase.color }}
                          />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
          <div
            className="h-1.5"
            style={{ backgroundColor: primary }}
            aria-hidden="true"
          />
        </div>

        {/* ── Study Timeline ── */}
        <StudyTimeline />

        {/* ── Bengali Intro ── */}
        <div
          lang="bn"
          className="font-bn mt-8 rounded-3xl border border-gray-200 bg-white"
        >
          <div className="p-6 sm:p-8">
            <div className="flex flex-col gap-8 lg:flex-row lg:gap-10">
              {/* Left column */}
              <div className="min-w-0 flex-1">
                <div
                  className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium"
                  style={{
                    borderColor: `${primary}22`,
                    color: primary,
                    backgroundColor: `${primary}08`,
                  }}
                >
                  <GraduationCap className="h-4 w-4" />
                  উচ্চশিক্ষায় মেন্টরশিপ প্রোগ্রাম, সেলফ-মোটিভেটেড স্টুডেন্টদের জন্য
                </div>

                <h2 className="mt-4 text-2xl font-semibold text-gray-900 sm:text-3xl">
                  নিজের হাতে অ্যাপ্লাই করুন — মেন্টররা থাকবেন পাশে গাইড হিসেবে
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
                  উচ্চশিক্ষার স্বপ্নে একজন মেন্টরের ভূমিকা অনস্বীকার্য। বাংলাদেশে অনেক
                  ছাত্রছাত্রী আছে যারা সেলফ-মোটিভেটেড, কিন্তু সঠিক দিকনির্দেশনার
                  অভাবে নিজের পটেনশিয়ালিটি ও ক্যালিবার অনুযায়ী সিদ্ধান্ত নিতে
                  পারেনা। অন্যদিকে, অধিকাংশ এজেন্সি শুরুতেই কিংবা ভিসা পরবর্তী বড়
                  অঙ্কের টাকা দাবি করে —যেটা অনেক সময়েই একজন শিক্ষার্থীর জন্য বোঝা
                  হয়ে যায়। আমাদের এই মেন্টরশিপ প্রোগ্রাম সেই বাধা ভাঙতে তৈরি। আমরা
                  ন্যূনতম ফি-তে একটি Higher Study Mentorship Program শুরু করেছি,
                  যেখানে যুক্ত হয়েছেন USA ও Europe-এর {mentorCountBn} জন অভিজ্ঞ
                  মেন্টর —যাঁরা নিজেদের গবেষণা, কাজ ও উচ্চশিক্ষার পাশাপাশি স্টুডেন্টদের
                  গাইড করে থাকেন। এই প্রোগ্রামটি তাদের জন্য, যারা সত্যিই নিজের
                  ভবিষ্যৎ নিজের হাতে গড়তে চান — সেলফ-মোটিভেটেড, কনফিডেন্ট, এবং
                  রিসার্চ মাইন্ডেড। এখানে আপনি নিজের ড্রিম কান্ট্রিতে অ্যাপ্লাই করবেন
                  নিজের হাতে, আর মেন্টররা থাকবেন পাশে গাইড হিসেবে।
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {highlightsBn.map((t, idx) => {
                    const c = palette[idx % palette.length];
                    return (
                      <div
                        key={idx}
                        className="rounded-2xl border p-4 transition-all hover:shadow-sm"
                        style={{
                          borderColor: `${c}33`,
                          borderLeft: `3px solid ${c}`,
                          backgroundColor: `${c}08`,
                        }}
                      >
                        <div className="flex items-start gap-3">
                          <CheckCircle2
                            className="mt-0.5 h-5 w-5 shrink-0"
                            style={{ color: c }}
                          />
                          <p className="text-sm leading-relaxed text-gray-800">
                            {t}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              {/* end left column */}

              {/* Right column: stats + differentiators */}
              <div className="flex shrink-0 flex-col gap-4 lg:w-[300px] xl:w-[330px]">
                {/* Program stats */}
                <div
                  className="rounded-2xl border p-5"
                  style={{
                    borderColor: `${primary}22`,
                    backgroundColor: `${primary}06`,
                  }}
                >
                  <p
                    className="mb-3 text-[10px] font-bold tracking-widest uppercase"
                    style={{ color: primary }}
                  >
                    প্রোগ্রাম পরিসংখ্যান
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      {
                        val: `${mentorCountBn} জন`,
                        label: "অভিজ্ঞ মেন্টর",
                        idx: 0,
                      },
                      { val: "৩০টি", label: "মোট সেশন", idx: 1 },
                      { val: "১ বছর", label: "পূর্ণ অ্যাক্সেস", idx: 2 },
                      { val: "€১৫০", label: "সম্পূর্ণ ফি", idx: 3 },
                    ].map((s) => (
                      <div
                        key={s.label}
                        className="rounded-xl border border-gray-100 bg-white p-3 shadow-sm"
                      >
                        <p
                          className="text-lg font-black"
                          style={{ color: palette[s.idx] }}
                        >
                          {s.val}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-snug text-gray-500">
                          {s.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Why this program */}
                <div className="flex-1 rounded-2xl border border-gray-200 bg-white p-5">
                  <p className="mb-3 text-[10px] font-bold tracking-widest text-gray-400 uppercase">
                    কেন এই প্রোগ্রাম?
                  </p>
                  <ul className="space-y-2.5">
                    {[
                      "এজেন্সি ছাড়া নিজে অ্যাপ্লাই করতে পারবেন",
                      "USA ও Europe-এর মেন্টর থেকে সরাসরি গাইডেন্স",
                      "স্কলারশিপ থেকে ভিসা — সম্পূর্ণ গাইডেন্স",
                      "দুই কিস্তিতে পরিশোধের সুবিধা",
                      "Fully-Fund Scholarship পেলে ৫০% রিফান্ড",
                    ].map((t, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm leading-snug text-gray-700"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: palette[i % palette.length] }}
                        />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {/* end right column */}
            </div>
            {/* end flex row */}
          </div>
        </div>

        {/* ── Deliverables + Eligibility ── */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Deliverables */}
          <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white">
            <div className="p-6 sm:p-8">
              <p className="text-xs tracking-wider text-gray-500 uppercase">
                Deliverables
              </p>
              <h3 className="mt-2 text-xl font-semibold text-gray-900">
                What you leave with
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Tangible assets you can reuse in every future application cycle.
              </p>

              <div className="mt-5 space-y-3">
                {deliverables.map((d, idx) => {
                  const c = palette[idx % palette.length];
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl border p-4"
                      style={{
                        borderColor: `${c}33`,
                        borderLeft: `3px solid ${c}`,
                        backgroundColor: `${c}08`,
                      }}
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0"
                          style={{ color: c }}
                        />
                        <p className="text-sm leading-relaxed text-gray-800">
                          {d}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 border-t border-gray-100 pt-4">
                <p className="mb-2 text-xs text-gray-400">Also included</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { icon: BookOpen, label: "SOP Book" },
                    { icon: Building2, label: "University List" },
                    { icon: ListChecks, label: "Scholarship List" },
                    { icon: FolderOpen, label: "Documents" },
                    { icon: FileDown, label: "PDF Resources" },
                    { icon: FileCheck2, label: "Successful SOPs" },
                  ].map(({ icon: Icon, label }, idx) => {
                    const c = palette[idx % palette.length];
                    return (
                      <span
                        key={label}
                        className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium"
                        style={{ color: c, backgroundColor: `${c}15` }}
                      >
                        <Icon className="h-3 w-3" />
                        {label}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Eligibility */}
          <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white">
            <div className="p-6 sm:p-8">
              <p
                lang="bn"
                className="font-bn text-xs tracking-wider text-gray-500 uppercase"
              >
                যোগ্যতা ও শর্তাবলী
              </p>
              <h3 className="mt-2 text-xl font-semibold text-gray-900">
                Eligibility checklist
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Sessions run on weekends via Zoom / Google Meet.
              </p>

              <div className="mt-5 space-y-3">
                {eligibilityBn.map((t, idx) => {
                  const c = palette[idx % palette.length];
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl border p-4"
                      style={{
                        borderColor: `${c}33`,
                        borderLeft: `3px solid ${c}`,
                        backgroundColor: `${c}08`,
                      }}
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0"
                          style={{ color: c }}
                        />
                        <p
                          lang="bn"
                          className="font-bn text-sm leading-relaxed text-gray-800"
                        >
                          {t}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <a
                href={registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Enroll Now (opens in new tab)"
                data-track="enroll_click"
                data-track-item="mentorship"
                className="mt-6 block w-full rounded-2xl px-5 py-3.5 text-center text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 active:translate-y-0"
                style={{ backgroundColor: primary }}
              >
                Enroll Now <ArrowRight className="ml-2 inline-block h-4 w-4" />
              </a>
              <p className="mt-3 text-center text-xs text-gray-400">
                {site.fees.program.eur} · দুই কিস্তিতে পরিশোধ করা যাবে ·{" "}
                <Link
                  href="/mentorship-policy"
                  className="underline underline-offset-2 transition-colors hover:text-gray-600"
                  style={{ color: primary }}
                >
                  Cancellation fee applies after enrollment
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* ── Feasibility FAQ card ── */}
        <div
          className="mt-8 rounded-2xl border p-4"
          style={{
            borderColor: `${primary}33`,
            borderLeft: `3px solid ${primary}`,
            backgroundColor: `${primary}06`,
          }}
        >
          <div className="mb-2 flex items-start gap-2">
            <HelpCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              style={{ color: primary }}
            />
            <p
              lang="bn"
              className="font-bn text-sm leading-relaxed font-semibold text-gray-900"
            >
              মেন্টরশিপ প্রোগ্রামটি কি আমার জন্যে Feasible? কিংবা আমি কি আদৌ এই
              প্রোগ্রামটি থেকে পর্যাপ্ত সাপোর্ট পাব?
            </p>
          </div>
          <p
            lang="bn"
            className="font-bn text-sm leading-relaxed text-gray-700"
          >
            আমরা প্রায়শই এপলিকেন্ট-দের কাছ থেকে এরকম প্রশ্ন পেয়ে থাকি। আর তাই আমাদের{" "}
            <Link
              href="/complete-mentorship-program"
              className="font-semibold underline underline-offset-2"
              style={{ color: primary }}
            >
              Mentorship
            </Link>{" "}
            আর{" "}
            <Link
              href="/services"
              className="font-semibold underline underline-offset-2"
              style={{ color: primary }}
            >
              Services
            </Link>{" "}
            প্যাকেজের পার্থক্যটুকু বোঝা জরুরি। আমাদের এই ওয়েবসাইটে যথেষ্ট রিসোর্স,
            আপডেটেড ইনফরমেশন এবং রিলিভেন্ট ভিডিও প্লেলিস্ট দেয়া আছে। আমাদের
            ওয়েবসাইট থেকে ইনফরমেশন যদি আপনি Grab করে এপ্লাই করতে পারেন তবে
            মেন্টরশিপ আপনার জন্য। কেননা আমরা মেন্টরশিপে শুধুমাত্র ১:১ সেশনে স্টুডেন্টদের
            সমস্যাগুলোর কার্যকরী পরামর্শ দিয়ে থাকি, ডকুমেন্টস রিভিউ করে কারেকশন,
            কমেন্টস দিয়ে থাকি। পাশাপাশি আমাদের স্টাডি ম্যাটেরিয়ালস, রিসোর্স, রেকর্ডেড
            এপলিকেশন গাইডলাইনস, Successful Students SOP Database, স্কলারশিপ
            গাইডেন্স, ভিসা ডকুমেন্টস রিভিউ ও কারেকশান দিয়ে থাকি। মেন্টরশিপ প্রোগ্রামে
            আপনার হয়ে আমরা ইউনিভার্সিটি খুজে দেই না, ডকুমেন্টস তৈরী করে দেই না কিংবা
            এপলিকেশন করে দেই না। আপনি যদি এই ওয়েবসাইট এর রিসোর্সগুলো স্টাডি করে
            সেলফ কনফিডেন্ট হয়ে থাকেন তবেই মেন্টরশিপ প্রোগ্রামটি আপনার জন্য। অন্যথায়
            আমাদের{" "}
            <Link
              href="/services"
              className="font-semibold underline underline-offset-2"
              style={{ color: primary }}
            >
              Services
            </Link>{" "}
            প্যাকেজটি নিতে পারেন।
          </p>
        </div>

        {/* ── Featured Video ── */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-gray-200 bg-white">
          <div className="p-6 sm:p-8">
            <p className="text-xs tracking-wider text-gray-500 uppercase">
              Watch
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-gray-900">
              See what the mentorship looks like
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              A walkthrough of the program — what&apos;s covered, how sessions
              work, and what to expect.
            </p>

            <div className="mt-6 aspect-video overflow-hidden rounded-2xl border border-gray-200 bg-gray-100">
              <iframe
                className="h-full w-full"
                src="https://www.youtube.com/embed/mzRkN4Xe0SE"
                title="Complete Mentorship Program Overview"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            <div className="mt-4">
              <a
                href="https://www.youtube.com/watch?v=mzRkN4Xe0SE"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Watch on YouTube (opens in new tab)"
                className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold text-white"
                style={{ backgroundColor: primary }}
              >
                <Video className="h-4 w-4" />
                Watch on YouTube
              </a>
            </div>
          </div>
          <div
            className="h-1.5"
            style={{ backgroundColor: primary }}
            aria-hidden="true"
          />
        </div>

        {/* ── Student Reviews ── */}
        <ReviewsCarousel />

        {/* ── Student Portal ── */}
        <StudentPortalBanner className="mt-8" />

        {/* ── Contact Note ── */}
        <div
          lang="bn"
          className="font-bn mt-10 rounded-3xl border border-amber-200 bg-amber-50 p-8 text-center sm:p-10"
        >
          <p className="mx-auto max-w-3xl text-xl leading-relaxed font-semibold text-gray-800 sm:text-2xl">
            মেন্টরশিপ প্রোগ্রাম নিয়ে রিভিউ নিতে আমাদের Whatsapp গ্রুপ গুলোতে প্রশ্ন করুন,
            ইমেইল করুন, কিংবা নির্দিষ্ট নাম্বারে মেসেজ করুন।{" "}
            <span className="font-bold text-amber-700">
              অনুগ্রহ করে মেন্টরদের ব্যক্তিগত নাম্বারে নক দেবেন না।
            </span>
          </p>

          <div className="mt-7 flex flex-col flex-wrap items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://chat.whatsapp.com/Lcbi3XgUSko1HEoBpgoKor?mode=ems_copy_t"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Group Link (opens in new tab)"
              className="inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
              style={{ backgroundColor: "#25D366" }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Group Link
            </a>

            <a
              href={talkToUsUrl}
              className="inline-flex items-center gap-2.5 rounded-full border px-7 py-3.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              style={{
                color: primary,
                borderColor: `${primary}44`,
                backgroundColor: `${primary}08`,
              }}
            >
              <Mail className="h-4 w-4" />
              ইমেইল করুন
            </a>

            <a
              href={site.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message our allocated WhatsApp number (opens in new tab)"
              className="inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
              style={{ backgroundColor: "#128C7E" }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Allocated Number
            </a>
          </div>
        </div>

        {/* ── Disclaimer ── */}
        <div
          className="mt-8 rounded-2xl border p-5"
          style={{
            borderColor: "#d9770633",
            borderLeft: "4px solid #d97706",
            backgroundColor: "#d9770606",
          }}
        >
          <p
            lang="bn"
            className="font-bn text-sm leading-relaxed text-gray-700"
          >
            উল্লেখ্য: ক্যারিয়ার এব্রোড মেন্টরস কোনো রকম এডমিশন, স্কলারশিপ কিংবা ভিসার
            গ্যারান্টি দেয় না, তবে এপ্লিকেন্টর জন্য সর্বোচ্চ এফোর্ট দেওয়ার চেষ্টা করে।
          </p>
        </div>

        {/* Contact note */}
        <EvaluatorNotice className="mt-8" />

        <RelatedServices exclude="/complete-mentorship-program" />
      </div>
    </PageShell>
  );
};

export default Page;
