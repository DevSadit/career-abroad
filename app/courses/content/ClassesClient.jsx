"use client";

import React, { useState, useEffect } from "react";
import { track } from "@/lib/analytics";
import { useSearchParams } from "next/navigation";
import { Mail, Download, PlayCircle, BookOpen, FileText, FileSpreadsheet, X, GraduationCap, ShieldX, ChevronDown, Presentation } from "lucide-react";
import site from "@/data/site.json";
import ExternalLink from "@/components/ui/ExternalLink";

const primary = "#364bc5";

const STORAGE_KEY = "career-abroad-class-email";

const fileIcon = (type) => {
  if (type === "xlsx" || type === "excel") return <FileSpreadsheet className="w-3.5 h-3.5" />;
  if (type === "pptx") return <Presentation className="w-3.5 h-3.5" />;
  if (type === "pdf" || type === "docx") return <FileText className="w-3.5 h-3.5" />;
  return <BookOpen className="w-3.5 h-3.5" />;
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
        if (requestedCourse && !data.courses.find((c) => c.id === requestedCourse)) {
          setEmail(emailToVerify);
          setPhase("denied");
          setStatus("idle");
          try { localStorage.removeItem(STORAGE_KEY); } catch {}
          return;
        }
        track("portal_access_attempt", { result: "success", page_path: window.location.pathname });
        setCourses(data.courses);
        setEmail(emailToVerify);
        const target = requestedCourse && data.courses.find((c) => c.id === requestedCourse);
        setActiveCountry(target ? target.id : (data.courses[0]?.id ?? null));
        setPhase("unlocked");
        setStatus("idle");
        try { localStorage.setItem(STORAGE_KEY, emailToVerify); } catch {}
      } else {
        track("portal_access_attempt", { result: "not_found", page_path: window.location.pathname });
        setStatus("error");
        try { localStorage.removeItem(STORAGE_KEY); } catch {}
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
        <div className="w-full max-w-md rounded-3xl border border-red-100 bg-white shadow-md p-10 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-red-50 mb-5">
            <ShieldX className="w-7 h-7 text-red-500" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Access Not Permitted</h2>
          <p className="text-sm text-gray-500 mb-1">
            <span className="font-medium text-gray-700">{email}</span> is not enrolled in this course.
          </p>
          <p className="text-sm text-gray-400 mb-7">
            Please contact us if you believe this is a mistake.
          </p>
          <button
            onClick={() => { setPhase("gate"); setEmail(""); setInputEmail(""); setStatus("idle"); }}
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
        <div className="w-full max-w-md mb-6">
          <a
            href="/courses"
            className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
            Back to Courses
          </a>
        </div>

        {/* Header */}
        <div className="text-center mb-8 max-w-md">
          <div
            className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold mb-4"
            style={{ backgroundColor: `${primary}10`, color: primary }}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            Student Portal
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-2">
            Class Recordings
          </h1>
          <p className="text-sm text-gray-500 leading-relaxed">
            For students enrolled in a <span className="font-medium text-gray-700">Mentorship</span> or <span className="font-medium text-gray-700">Service Package</span> program. Enter the email you used at enrollment.
          </p>
        </div>

        {/* Email form card */}
        <div className="w-full max-w-md rounded-3xl border border-gray-200 bg-white shadow-sm p-7">
          <div className="flex items-center gap-2 mb-1">
            <Mail className="w-4 h-4" style={{ color: primary }} />
            <p className="text-sm font-semibold text-gray-900">Verify your enrollment</p>
          </div>
          <p className="text-xs text-gray-400 mb-5">No password needed — just your enrolled email address.</p>

          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="email"
              required
              value={inputEmail}
              onChange={(e) => { setInputEmail(e.target.value); setStatus("idle"); }}
              placeholder="your.enrolled@email.com"
              className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition"
            />
            {status === "error" && (
              <div className="rounded-xl bg-red-50 border border-red-100 px-4 py-3">
                <p className="text-xs text-red-600 font-medium">Email not found in enrolled students.</p>
                <p className="text-xs text-red-400 mt-0.5">
                  Contact us on{" "}
                  <ExternalLink href={site.contact.whatsappLink} className="underline" style={{ color: "#25D366" }}>WhatsApp</ExternalLink>
                  {" "}or{" "}
                  <a href={`mailto:${site.contact.email}`} className="underline text-red-500">email</a>
                  {" "}if you believe this is a mistake.
                </p>
              </div>
            )}
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full rounded-2xl px-4 py-3 text-sm font-semibold text-white disabled:opacity-60 transition hover:opacity-90 flex items-center justify-center gap-2"
              style={{ backgroundColor: primary }}
            >
              {status === "loading" ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Verifying…
                </>
              ) : "Access My Recordings"}
            </button>
          </form>

          {/* What's inside hint */}
          <div className="mt-5 pt-4 border-t border-gray-100">
            <p className="text-xs text-gray-400 mb-2">Class Recordings · Course Materials · SOP Book · Scholarship Notes</p>
            <div className="flex flex-wrap gap-2">
              {["🇫🇷 France", "🇮🇹 Italy", "🇧🇪 Belgium", "🇪🇪 Estonia", "🇪🇸 Spain", "🇭🇺 Hungary"].map((c) => (
                <span key={c} className="text-xs px-2.5 py-1 rounded-full bg-gray-50 border border-gray-100 text-gray-500">{c}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Not enrolled */}
        <p className="mt-6 text-xs text-gray-400 text-center">
          Not enrolled yet?{" "}
          <a href="/complete-mentorship-program" className="underline underline-offset-2" style={{ color: primary }}>
            View Mentorship Program
          </a>
          {" "}or{" "}
          <a href="/services" className="underline underline-offset-2" style={{ color: primary }}>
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
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <p className="text-xs uppercase tracking-wider text-gray-500 font-medium">Class Recordings</p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-semibold text-gray-900">Your Course Videos</h2>
          <p className="mt-1 text-sm text-gray-500">
            Logged in as <span className="font-medium text-gray-700">{email}</span>
          </p>
        </div>
        <button
          onClick={() => {
            setPhase("gate");
            setEmail("");
            setInputEmail("");
            setStatus("idle");
            try { localStorage.removeItem(STORAGE_KEY); } catch {}
          }}
          className="shrink-0 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-gray-500 border border-gray-200 hover:bg-gray-50 transition"
        >
          <X className="w-3.5 h-3.5" /> Log out
        </button>
      </div>

      {/* Country tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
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
            <span>{course.id.charAt(0).toUpperCase() + course.id.slice(1)}</span>
            <span
              className="rounded-full px-2 py-0.5 text-xs font-bold"
              style={
                activeCountry === course.id
                  ? { backgroundColor: "rgba(255,255,255,0.25)", color: "#fff" }
                  : { backgroundColor: `${course.color}20`, color: course.color }
              }
            >
              {course.classes.length}
            </span>
          </button>
        ))}
      </div>

      {/* Main content + sidebar */}
      {activeCourse && (
        <div className="flex flex-col lg:flex-row gap-6 items-start">

          {/* ── Class list ── */}
          <div className="flex-1 min-w-0 space-y-5">
            <div className="flex items-center gap-2 text-sm font-medium mb-1" style={{ color: activeCourse.color }}>
              <span>{activeCourse.flag}</span>
              <span>{activeCourse.title}</span>
            </div>

            {activeCourse.classes.map((cls) => (
              <div
                key={cls.number}
                className="rounded-3xl border border-gray-100 bg-white overflow-hidden shadow-sm"
                style={{ borderTop: `3px solid ${activeCourse.color}` }}
              >
                <div className="p-4">
                  <div className="relative aspect-video rounded-2xl overflow-hidden bg-gray-100">
                    <iframe
                      src={`https://www.youtube.com/embed/${cls.youtubeId}?rel=0&modestbranding=1&iv_load_policy=3`}
                      title={`${activeCourse.title} — Class ${cls.number}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                      className="w-full h-full"
                    />
                    <div className="absolute bottom-0 left-0 right-0 h-12 z-10 bg-gradient-to-t from-black/95 to-transparent" />
                  </div>
                </div>
                <div className="px-4 pb-4 flex items-center gap-2">
                  <div
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold"
                    style={{ backgroundColor: `${activeCourse.color}12`, color: activeCourse.color }}
                  >
                    <PlayCircle className="w-3.5 h-3.5" />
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
          <div className="w-full lg:w-72 shrink-0 lg:sticky lg:top-24">
            {activeCourse.resourceGroups ? (
              /* Grouped layout (e.g. Scholarship course) */
              <div className="space-y-3">
                <div className="flex items-center gap-2 px-1 mb-1">
                  <BookOpen className="w-4 h-4 text-gray-400" />
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Course Materials</p>
                </div>
                {activeCourse.resourceGroups.map((group) => (
                  <div key={group.id} className="rounded-2xl overflow-hidden border border-gray-100 bg-white shadow-sm">
                    <button
                      onClick={() => setOpenGroups((prev) => ({ ...prev, [group.id]: !prev[group.id] }))}
                      className="w-full flex items-center justify-between px-4 py-3 text-xs font-bold transition hover:opacity-80"
                      style={{ backgroundColor: `${group.color}0d`, color: group.color }}
                    >
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{group.label}</span>
                        <span
                          className="rounded-full px-1.5 py-0.5 text-xs font-bold"
                          style={{ backgroundColor: `${group.color}20` }}
                        >
                          {group.resources.length}
                        </span>
                      </div>
                      <ChevronDown
                        className="w-3.5 h-3.5 transition-transform duration-200"
                        style={{ transform: openGroups[group.id] ? "rotate(180deg)" : "rotate(0deg)" }}
                      />
                    </button>
                    {openGroups[group.id] && (
                      <div className="p-3 space-y-1.5">
                        {group.resources.map((res) => (
                          <button
                            key={res.id}
                            onClick={() => handleDownload(res.id)}
                            disabled={downloading[res.id]}
                            className="flex items-center gap-2.5 w-full rounded-xl px-3 py-2 text-xs font-medium text-left transition hover:opacity-80 disabled:opacity-50"
                            style={{ backgroundColor: `${group.color}0a`, color: group.color }}
                          >
                            {fileIcon(res.type)}
                            <span className="flex-1 leading-snug">{res.label}</span>
                            {downloading[res.id] ? (
                              <div className="w-3 h-3 border border-current border-t-transparent rounded-full animate-spin shrink-0" />
                            ) : (
                              <Download className="w-3 h-3 shrink-0" />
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
              <div className="rounded-3xl border border-gray-100 bg-white shadow-sm overflow-hidden">
                <div
                  className="px-5 py-4 border-b border-gray-100"
                  style={{ backgroundColor: `${activeCourse.color}0d` }}
                >
                  <div className="flex items-center gap-2 mb-0.5">
                    <BookOpen className="w-4 h-4" style={{ color: activeCourse.color }} />
                    <p className="text-sm font-bold text-gray-900">Course Materials</p>
                  </div>
                  <p className="text-xs text-gray-500">
                    {activeCourse.classes.flatMap((c) => c.resources).length} file{activeCourse.classes.flatMap((c) => c.resources).length !== 1 ? "s" : ""} · {activeCourse.flag} {activeCourse.id.charAt(0).toUpperCase() + activeCourse.id.slice(1)} course
                  </p>
                </div>
                <div className="p-4 space-y-2">
                  {activeCourse.classes.flatMap((c) => c.resources).length > 0 ? (
                    activeCourse.classes.flatMap((c) => c.resources).map((res) => (
                      <button
                        key={res.id}
                        onClick={() => handleDownload(res.id)}
                        disabled={downloading[res.id]}
                        className="flex items-center gap-2.5 w-full rounded-xl px-3 py-2.5 text-xs font-medium text-left transition hover:opacity-80 disabled:opacity-50"
                        style={{ backgroundColor: `${activeCourse.color}10`, color: activeCourse.color }}
                      >
                        {fileIcon(res.type)}
                        <span className="flex-1 leading-snug">{res.label}</span>
                        {downloading[res.id] ? (
                          <div className="w-3.5 h-3.5 border border-current border-t-transparent rounded-full animate-spin shrink-0" />
                        ) : (
                          <Download className="w-3.5 h-3.5 shrink-0" />
                        )}
                      </button>
                    ))
                  ) : (
                    <p className="text-xs text-gray-400 italic text-center py-6">Resources coming soon</p>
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
