"use client";
import Link from "next/link";
import React, { useState } from "react";
import { FolderOpen, FileText, X } from "lucide-react";
import RelatedServices from "@/components/sections/RelatedServices";

const Courses = ({ courses }) => {
  const primary = "#364bc5";
  const [modal, setModal] = useState(false);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");

  const closeModal = () => {
    setModal(false);
    setEmail("");
    setStatus("idle");
  };

  const handleAccess = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/resource-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (data.url) {
        window.open(data.url, "_blank", "noreferrer");
        closeModal();
      } else setStatus("error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      {/* ── Email gate modal ── */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && closeModal()}
        >
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <div className="mb-1 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FolderOpen className="h-5 w-5" style={{ color: primary }} />
                <p className="text-base font-semibold text-gray-900">
                  Higher Study Arsenal
                </p>
              </div>
              <button
                onClick={closeModal}
                className="rounded-full p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mb-5 text-sm text-gray-500">
              Enter your enrolled student email to access the resource drive.
            </p>
            <form onSubmit={handleAccess} className="space-y-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setStatus("idle");
                }}
                placeholder="your.enrolled@email.com"
                className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm transition outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              />
              {status === "error" && (
                <p className="px-1 text-xs text-red-500">
                  This email is not enrolled. Please contact us if you think
                  this is a mistake.
                </p>
              )}
              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full rounded-2xl px-4 py-3 text-sm font-semibold text-white transition disabled:opacity-60"
                style={{ backgroundColor: primary }}
              >
                {status === "loading" ? "Verifying…" : "Access Resource Drive"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ── Header ── */}
      <div className="mt-10 sm:mt-12">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-wider text-gray-500 uppercase">
              Course Contents
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-gray-900 sm:text-3xl">
              Course Contents & Students Login
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-gray-600 sm:text-base">
              Explore our available courses, course contents and resources for
              your application, scholarship and visa documentation. Only our
              enrolled students can access through their registered email.
            </p>
          </div>
          <div
            className="hidden shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium md:flex"
            style={{
              borderColor: `${primary}22`,
              backgroundColor: `${primary}08`,
              color: primary,
            }}
          >
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: primary }}
            />
            Courses
          </div>
        </div>

        {/* ── Courses grid ── */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => {
            const color = c.theme || primary;
            const isResource = c.type === "resource";
            const isFolder = c.type === "folder";

            return (
              <div
                key={c.title}
                className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md"
                style={{ borderTop: `3px solid ${color}` }}
              >
                {/* Card header */}
                <div className="px-4 pt-4 pb-3">
                  <span
                    className="mb-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold"
                    style={{ backgroundColor: `${color}12`, color }}
                  >
                    Career Abroad Mentors
                  </span>
                  <p className="text-sm leading-snug font-semibold text-gray-900">
                    {c.title}
                  </p>
                </div>

                {/* Card media */}
                {isResource ? (
                  <div className="px-4 pb-4">
                    <div
                      className="flex aspect-video flex-col items-center justify-center gap-3 rounded-2xl border border-dashed"
                      style={{
                        borderColor: `${color}44`,
                        backgroundColor: `${color}06`,
                      }}
                    >
                      <div
                        className="flex h-14 w-14 items-center justify-center rounded-2xl"
                        style={{ backgroundColor: `${color}15` }}
                      >
                        <FolderOpen className="h-7 w-7" style={{ color }} />
                      </div>
                      <div className="px-4 text-center">
                        <p className="text-sm font-semibold text-gray-800">
                          Student Resource Drive
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {c.description}
                        </p>
                      </div>
                      <span
                        className="rounded-full px-3 py-1 text-xs font-medium"
                        style={{ backgroundColor: `${color}15`, color }}
                      >
                        Access with enrolled student email
                      </span>
                    </div>
                  </div>
                ) : isFolder ? (
                  <div className="px-4 pb-4">
                    <div
                      className="flex aspect-video flex-col items-center justify-center gap-3 rounded-2xl border border-dashed"
                      style={{
                        borderColor: `${color}44`,
                        backgroundColor: `${color}06`,
                      }}
                    >
                      <div
                        className="flex h-14 w-14 items-center justify-center rounded-2xl"
                        style={{ backgroundColor: `${color}15` }}
                      >
                        <FileText className="h-7 w-7" style={{ color }} />
                      </div>
                      <div className="px-4 text-center">
                        <p className="text-sm font-semibold text-gray-800">
                          Visa Document Folder
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {c.description}
                        </p>
                      </div>
                      <span
                        className="rounded-full px-3 py-1 text-xs font-medium"
                        style={{ backgroundColor: `${color}15`, color }}
                      >
                        Enrolled students only
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="px-4 pb-4">
                    <div className="aspect-video overflow-hidden rounded-2xl border border-gray-100 bg-gray-100">
                      <iframe
                        className="h-full w-full"
                        src={c.url}
                        title={c.title}
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    </div>
                  </div>
                )}

                {/* CTA button */}
                <div className="px-4 pb-5">
                  {isResource ? (
                    <button
                      onClick={() => setModal(true)}
                      className="block w-full rounded-2xl px-4 py-3 text-center text-sm font-semibold text-white transition hover:opacity-90"
                      style={{ backgroundColor: color }}
                    >
                      Open Resource Drive
                    </button>
                  ) : isFolder ? (
                    <Link
                      className="block w-full rounded-2xl px-4 py-3 text-center text-sm font-semibold text-white transition hover:opacity-90"
                      target="_blank"
                      rel="noopener noreferrer"
                      href={c.course_link}
                      style={{ backgroundColor: color }}
                    >
                      Open Visa Folder
                    </Link>
                  ) : (
                    <Link
                      className="block w-full rounded-2xl px-4 py-3 text-center text-sm font-semibold text-white transition hover:opacity-90"
                      {...(c.course_link.startsWith("http")
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                      href={c.course_link}
                      style={{ backgroundColor: color }}
                    >
                      Course Login
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Related Services ── */}
        <RelatedServices
          exclude="/#courses"
          gridClassName="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        />
      </div>
    </>
  );
};

export default Courses;
