"use client";

import React, { useState, useEffect } from "react";
import { track } from "@/lib/analytics";
import { useSearchParams } from "next/navigation";
import {
  Mail,
  Download,
  PlayCircle,
  BookOpen,
  FileText,
  FileSpreadsheet,
  X,
  GraduationCap,
  ShieldX,
  ChevronDown,
  Presentation,
} from "lucide-react";
import site from "@/data/site.json";
import ExternalLink from "@/components/ui/ExternalLink";

const primary = "#364bc5";

const STORAGE_KEY = "career-abroad-class-email";

const fileIcon = (type) => {
  if (type === "xlsx" || type === "excel")
    return <FileSpreadsheet className="h-3.5 w-3.5" />;
  if (type === "pptx") return <Presentation className="h-3.5 w-3.5" />;
  if (type === "pdf" || type === "docx")
    return <FileText className="h-3.5 w-3.5" />;
  return <BookOpen className="h-3.5 w-3.5" />;
};

const ClassesClient = () => {
  const searchParams = useSearchParams();
  const requestedCourse = searchParams.get("course");

  const [phase, setPhase] = useState("gate"); // "gate" | "unlocked" | "denied"
  const [email, setEmail] = useState("");
  const [inputEmail, setInputEmail] = useState("");
  const [status, setStatus] = useState("idle"); // "idle" | "loading" | "error"
  const [courses, setCourses] = useState([]);
  const [activeCountry, setActiveCountry] = useState(null);
  const [downloading, setDownloading] = useState({}); // resourceId -> bool
  const [openGroups, setOpenGroups] = useState({});

  // Restore verified email from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setInputEmail(saved);
        verifyEmail(saved);
      }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const verifyEmail = async (emailToVerify) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/class-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailToVerify }),
      });
      const data = await res.json();
      if (data.courses) {
        // If arriving via ?course=X but that course isn't in their access list → denied
        if (
          requestedCourse &&
          !data.courses.find((c) => c.id === requestedCourse)
        ) {
          setEmail(emailToVerify);
          setPhase("denied");
          setStatus("idle");
          try {
            localStorage.removeItem(STORAGE_KEY);
          } catch {}
          return;
        }
        track("portal_access_attempt", {
          result: "success",
          page_path: window.location.pathname,
        });
        setCourses(data.courses);
        setEmail(emailToVerify);
        const target =
          requestedCourse && data.courses.find((c) => c.id === requestedCourse);
        setActiveCountry(target ? target.id : (data.courses[0]?.id ?? null));
        setPhase("unlocked");
        setStatus("idle");
        try {
          localStorage.setItem(STORAGE_KEY, emailToVerify);
        } catch {}
      } else {
        track("portal_access_attempt", {
          result: "not_found",
          page_path: window.location.pathname,
        });
        setStatus("error");
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch {}
      }
    } catch {
      setStatus("error");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    verifyEmail(inputEmail.trim());
  };

  const handleDownload = async (resourceId) => {
    setDownloading((prev) => ({ ...prev, [resourceId]: true }));
    try {
      const res = await fetch("/api/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, resourceId }),
      });
      const data = await res.json();
      if (data.url) window.open(data.url, "_blank", "noreferrer");
    } catch {}
    setDownloading((prev) => ({ ...prev, [resourceId]: false }));
  };

  const activeCourse = courses.find((c) => c.id === activeCountry);

  // ── Denied phase ────────────────────────────────────────────────────────────
  if (phase === "denied") {
    return (
      <div className="mt-2 flex flex-col items-center">
        <div className="w-full max-w-md rounded-3xl border border-red-100 bg-white p-10 text-center shadow-md">
          <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
            <ShieldX className="h-7 w-7 text-red-500" />
          </div>
          <h2 className="mb-2 text-xl font-semibold text-gray-900">
            Access Not Permitted
          </h2>
          <p className="mb-1 text-sm text-gray-500">
            <span className="font-medium text-gray-700">{email}</span> is not
            enrolled in this course.
          </p>
          <p className="mb-7 text-sm text-gray-400">
            Please contact us if you believe this is a mistake.
          </p>
          <button
            onClick={() => {
              setPhase("gate");
              setEmail("");
              setInputEmail("");
              setStatus("idle");
            }}
            className="w-full rounded-2xl px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            style={{ backgroundColor: primary }}
          >
            Try a Different Email
          </button>
        </div>
      </div>
    );
  }

  // ── Gate phase ──────────────────────────────────────────────────────────────
  if (phase === "gate") {
    return (
      <div className="flex flex-col items-center">
        {/* Back link */}
        <div className="mb-6 w-full max-w-md">
          <a
            href="/courses"
            className="inline-flex items-center gap-1.5 text-xs text-gray-400 transition-colors hover:text-gray-600"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            Back to Courses
          </a>
        </div>

        {/* Header */}
        <div className="mb-8 max-w-md text-center">
          <div
            className="mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold"
            style={{ backgroundColor: `${primary}10`, color: primary }}
          >
            <GraduationCap className="h-3.5 w-3.5" />
            Student Portal
          </div>
          <h1 className="mb-2 text-2xl font-semibold text-gray-900 sm:text-3xl">
            Class Recordings
          </h1>
          <p className="text-sm leading-relaxed text-gray-500">
            For students enrolled in a{" "}
            <span className="font-medium text-gray-700">Mentorship</span> or{" "}
            <span className="font-medium text-gray-700">Service Package</span>{" "}
            program. Enter the email you used at enrollment.
          </p>
        </div>

        {/* Email form card */}
        <div className="w-full max-w-md rounded-3xl border border-gray-200 bg-white p-7 shadow-sm">
          <div className="mb-1 flex items-center gap-2">
            <Mail className="h-4 w-4" style={{ color: primary }} />
            <p className="text-sm font-semibold text-gray-900">
              Verify your enrollment
            </p>
          </div>
          <p className="mb-5 text-xs text-gray-400">
            No password needed — just your enrolled email address.
          </p>

          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="email"
              required
              value={inputEmail}
              onChange={(e) => {
                setInputEmail(e.target.value);
                setStatus("idle");
              }}
              placeholder="your.enrolled@email.com"
              className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm transition outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
            />
            {status === "error" && (
              <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3">
                <p className="text-xs font-medium text-red-600">
                  Email not found in enrolled students.
                </p>
                <p className="mt-0.5 text-xs text-red-400">
                  Contact us on{" "}
                  <ExternalLink
                    href={site.contact.whatsappLink}
                    className="underline"
                    style={{ color: "#25D366" }}
                  >
                    WhatsApp
                  </ExternalLink>{" "}
                  or{" "}
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="text-red-500 underline"
                  >
                    email
                  </a>{" "}
                  if you believe this is a mistake.
                </p>
              </div>
            )}
            <button
              type="submit"
              disabled={status === "loading"}
              className="flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
              style={{ backgroundColor: primary }}
            >
              {status === "loading" ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Verifying…
                </>
              ) : (
                "Access My Recordings"
              )}
            </button>
          </form>

          {/* What's inside hint */}
          <div className="mt-5 border-t border-gray-100 pt-4">
            <p className="mb-2 text-xs text-gray-400">
              Class Recordings · Course Materials · SOP Book · Scholarship Notes
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "🇫🇷 France",
                "🇮🇹 Italy",
                "🇧🇪 Belgium",
                "🇪🇪 Estonia",
                "🇪🇸 Spain",
                "🇭🇺 Hungary",
              ].map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-gray-100 bg-gray-50 px-2.5 py-1 text-xs text-gray-500"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Not enrolled */}
        <p className="mt-6 text-center text-xs text-gray-400">
          Not enrolled yet?{" "}
          <a
            href="/complete-mentorship-program"
            className="underline underline-offset-2"
            style={{ color: primary }}
          >
            View Mentorship Program
          </a>{" "}
          or{" "}
          <a
            href="/services"
            className="underline underline-offset-2"
            style={{ color: primary }}
          >
            Service Packages
          </a>
        </p>
      </div>
    );
  }

  // ── Unlocked phase ───────────────────────────────────────────────────────────
  return (
    <div className="mt-10 sm:mt-12">
      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-wider text-gray-500 uppercase">
            Class Recordings
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-gray-900 sm:text-3xl">
            Your Course Videos
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Logged in as{" "}
            <span className="font-medium text-gray-700">{email}</span>
          </p>
        </div>
        <button
          onClick={() => {
            setPhase("gate");
            setEmail("");
            setInputEmail("");
            setStatus("idle");
            try {
              localStorage.removeItem(STORAGE_KEY);
            } catch {}
          }}
          className="flex shrink-0 items-center gap-1.5 rounded-full border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-500 transition hover:bg-gray-50"
        >
          <X className="h-3.5 w-3.5" /> Log out
        </button>
      </div>

      {/* Country tabs */}
      <div className="mb-8 flex flex-wrap gap-2">
        {courses.map((course) => (
          <button
            key={course.id}
            onClick={() => setActiveCountry(course.id)}
            className="flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold transition-all duration-200"
            style={
              activeCountry === course.id
                ? { backgroundColor: course.color, color: "#fff" }
                : { backgroundColor: `${course.color}10`, color: course.color }
            }
          >
            <span>{course.flag}</span>
            <span>
              {course.id.charAt(0).toUpperCase() + course.id.slice(1)}
            </span>
            <span
              className="rounded-full px-2 py-0.5 text-xs font-bold"
              style={
                activeCountry === course.id
                  ? { backgroundColor: "rgba(255,255,255,0.25)", color: "#fff" }
                  : {
                      backgroundColor: `${course.color}20`,
                      color: course.color,
                    }
              }
            >
              {course.classes.length}
            </span>
          </button>
        ))}
      </div>

      {/* Main content + sidebar */}
      {activeCourse && (
        <div className="flex flex-col items-start gap-6 lg:flex-row">
          {/* ── Class list ── */}
          <div className="min-w-0 flex-1 space-y-5">
            <div
              className="mb-1 flex items-center gap-2 text-sm font-medium"
              style={{ color: activeCourse.color }}
            >
              <span>{activeCourse.flag}</span>
              <span>{activeCourse.title}</span>
            </div>

            {activeCourse.classes.map((cls) => (
              <div
                key={cls.number}
                className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm"
                style={{ borderTop: `3px solid ${activeCourse.color}` }}
              >
                <div className="p-4">
                  <div className="relative aspect-video overflow-hidden rounded-2xl bg-gray-100">
                    <iframe
                      src={`https://www.youtube.com/embed/${cls.youtubeId}?rel=0&modestbranding=1&iv_load_policy=3`}
                      title={`${activeCourse.title} — Class ${cls.number}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                      className="h-full w-full"
                    />
                    <div className="absolute right-0 bottom-0 left-0 z-10 h-12 bg-gradient-to-t from-black/95 to-transparent" />
                  </div>
                </div>
                <div className="flex items-center gap-2 px-4 pb-4">
                  <div
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold"
                    style={{
                      backgroundColor: `${activeCourse.color}12`,
                      color: activeCourse.color,
                    }}
                  >
                    <PlayCircle className="h-3.5 w-3.5" />
                    Class {cls.number}
                  </div>
                  {cls.title && cls.title !== `Class ${cls.number}` && (
                    <p className="text-sm text-gray-600">{cls.title}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* ── Course Materials sidebar ── */}
          <div className="w-full shrink-0 lg:sticky lg:top-24 lg:w-72">
            {activeCourse.resourceGroups ? (
              /* Grouped layout (e.g. Scholarship course) */
              <div className="space-y-3">
                <div className="mb-1 flex items-center gap-2 px-1">
                  <BookOpen className="h-4 w-4 text-gray-400" />
                  <p className="text-xs font-bold tracking-wider text-gray-500 uppercase">
                    Course Materials
                  </p>
                </div>
                {activeCourse.resourceGroups.map((group) => (
                  <div
                    key={group.id}
                    className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
                  >
                    <button
                      onClick={() =>
                        setOpenGroups((prev) => ({
                          ...prev,
                          [group.id]: !prev[group.id],
                        }))
                      }
                      className="flex w-full items-center justify-between px-4 py-3 text-xs font-bold transition hover:opacity-80"
                      style={{
                        backgroundColor: `${group.color}0d`,
                        color: group.color,
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>{group.label}</span>
                        <span
                          className="rounded-full px-1.5 py-0.5 text-xs font-bold"
                          style={{ backgroundColor: `${group.color}20` }}
                        >
                          {group.resources.length}
                        </span>
                      </div>
                      <ChevronDown
                        className="h-3.5 w-3.5 transition-transform duration-200"
                        style={{
                          transform: openGroups[group.id]
                            ? "rotate(180deg)"
                            : "rotate(0deg)",
                        }}
                      />
                    </button>
                    {openGroups[group.id] && (
                      <div className="space-y-1.5 p-3">
                        {group.resources.map((res) => (
                          <button
                            key={res.id}
                            onClick={() => handleDownload(res.id)}
                            disabled={downloading[res.id]}
                            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium transition hover:opacity-80 disabled:opacity-50"
                            style={{
                              backgroundColor: `${group.color}0a`,
                              color: group.color,
                            }}
                          >
                            {fileIcon(res.type)}
                            <span className="flex-1 leading-snug">
                              {res.label}
                            </span>
                            {downloading[res.id] ? (
                              <div className="h-3 w-3 shrink-0 animate-spin rounded-full border border-current border-t-transparent" />
                            ) : (
                              <Download className="h-3 w-3 shrink-0" />
                            )}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              /* Flat layout (university / SOP courses) */
              <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
                <div
                  className="border-b border-gray-100 px-5 py-4"
                  style={{ backgroundColor: `${activeCourse.color}0d` }}
                >
                  <div className="mb-0.5 flex items-center gap-2">
                    <BookOpen
                      className="h-4 w-4"
                      style={{ color: activeCourse.color }}
                    />
                    <p className="text-sm font-bold text-gray-900">
                      Course Materials
                    </p>
                  </div>
                  <p className="text-xs text-gray-500">
                    {activeCourse.classes.flatMap((c) => c.resources).length}{" "}
                    file
                    {activeCourse.classes.flatMap((c) => c.resources).length !==
                    1
                      ? "s"
                      : ""}{" "}
                    · {activeCourse.flag}{" "}
                    {activeCourse.id.charAt(0).toUpperCase() +
                      activeCourse.id.slice(1)}{" "}
                    course
                  </p>
                </div>
                <div className="space-y-2 p-4">
                  {activeCourse.classes.flatMap((c) => c.resources).length >
                  0 ? (
                    activeCourse.classes
                      .flatMap((c) => c.resources)
                      .map((res) => (
                        <button
                          key={res.id}
                          onClick={() => handleDownload(res.id)}
                          disabled={downloading[res.id]}
                          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-medium transition hover:opacity-80 disabled:opacity-50"
                          style={{
                            backgroundColor: `${activeCourse.color}10`,
                            color: activeCourse.color,
                          }}
                        >
                          {fileIcon(res.type)}
                          <span className="flex-1 leading-snug">
                            {res.label}
                          </span>
                          {downloading[res.id] ? (
                            <div className="h-3.5 w-3.5 shrink-0 animate-spin rounded-full border border-current border-t-transparent" />
                          ) : (
                            <Download className="h-3.5 w-3.5 shrink-0" />
                          )}
                        </button>
                      ))
                  ) : (
                    <p className="py-6 text-center text-xs text-gray-400 italic">
                      Resources coming soon
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ClassesClient;
