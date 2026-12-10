"use client";
import { useEffect, useState } from "react";
import { CheckCircle2, Calendar, ArrowRight, Info, Tag } from "lucide-react";

const primary = "#364bc5";
const palette = [
  "#364bc5",
  "#7c3aed",
  "#0891b2",
  "#059669",
  "#d97706",
  "#0369a1",
];
const registerUrl = "https://forms.gle/sKHwjRax2GVn3Seq7";

export default function ScholarshipsGrid({ scholarships }) {
  const [bdtRate, setBdtRate] = useState(null);

  useEffect(() => {
    fetch("https://api.exchangerate-api.com/v4/latest/EUR")
      .then((r) => r.json())
      .then((data) => {
        if (data.rates?.BDT) setBdtRate(data.rates.BDT);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {scholarships.map((s, idx) => {
        const color = palette[idx % palette.length];
        return (
          <div
            key={s.id}
            className="group relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            {/* Hover border overlay */}
            <div
              className="pointer-events-none absolute inset-0 rounded-xl border-2 opacity-0 transition-opacity group-hover:opacity-100"
              style={{ borderColor: color }}
            />

            {/* Top accent bar */}
            <div
              className="h-1.5 w-full"
              style={{
                background: `linear-gradient(to right, ${color}, ${color}99)`,
              }}
            />

            <div className="flex grow flex-col p-5">
              {/* Logo(s) or flag fallback */}
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {s.logos.length > 0 ? (
                    s.logos.map((logo, li) => (
                      <div
                        key={li}
                        className="flex h-10 w-auto items-center rounded-lg border border-gray-100 bg-white px-2 py-1 shadow-sm"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={logo}
                          alt={s.name}
                          loading="lazy"
                          className="h-8 w-auto object-contain"
                        />
                      </div>
                    ))
                  ) : (
                    <span className="text-3xl leading-none">{s.flag}</span>
                  )}
                </div>
                <span
                  className="shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold"
                  style={{ backgroundColor: `${color}14`, color }}
                >
                  {s.badge}
                </span>
              </div>

              {/* Name */}
              <h3 className="mb-3 text-xl leading-snug font-bold text-gray-900">
                {s.name}
              </h3>

              {/* Fees with BDT */}
              <div
                className={`mb-3 gap-2 ${s.fees.length > 1 ? "grid grid-cols-2" : "flex flex-col"}`}
              >
                {s.fees.map((f, fi) => (
                  <div
                    key={fi}
                    className="rounded-lg px-3 py-2"
                    style={{
                      background: `linear-gradient(to right, ${color}18, ${color}0a)`,
                    }}
                  >
                    {f.label && (
                      <p className="mb-0.5 text-xs font-semibold text-gray-500">
                        {f.label}
                      </p>
                    )}
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="text-xl font-bold" style={{ color }}>
                        €{f.amountEur}
                      </span>
                      {bdtRate ? (
                        <span className="text-sm font-semibold text-gray-400">
                          ≈ ৳
                          {Math.round(f.amountEur * bdtRate).toLocaleString(
                            "en-BD",
                          )}
                        </span>
                      ) : (
                        <span className="text-xs text-gray-300">loading…</span>
                      )}
                    </div>
                    {f.note && (
                      <p className="mt-0.5 text-xs text-gray-400">{f.note}</p>
                    )}
                  </div>
                ))}
              </div>

              {/* Application window */}
              <div className="mb-4">
                {s.windows.map((w, wi) => (
                  <div
                    key={wi}
                    className="mb-1 flex items-start gap-2 text-xs text-gray-500"
                  >
                    <Calendar
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      style={{ color }}
                    />
                    <span>
                      {w.label && (
                        <span className="font-semibold text-gray-600">
                          {w.label}:{" "}
                        </span>
                      )}
                      {w.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* What's included */}
              <div className="mb-4 grow">
                <p className="mb-2 text-xs font-semibold tracking-wide text-gray-500 uppercase">
                  What&apos;s Included
                </p>
                <ul className="space-y-1.5">
                  {s.includes.map((item, ii) => (
                    <li
                      key={ii}
                      className="flex items-start gap-2 text-sm text-gray-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0"
                        style={{ color }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="mt-auto">
                <a
                  href={registerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="enroll_click"
                  data-track-item={s.id}
                  className="flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:brightness-90"
                  style={{ backgroundColor: color }}
                >
                  Register Now
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
