"use client";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, AlertTriangle, Wallet } from "lucide-react";
import { track } from "@/lib/analytics";
import {
  MATCH,
  BUDGET_BADGE,
  primary,
} from "@/components/home/evaluator/matchStyles";

export default function ResultCard({
  country,
  matchLevel,
  pros,
  cons,
  budgetStatus,
  reqFund,
  hasFamily,
}) {
  const m = MATCH[matchLevel] ?? MATCH.possible;
  const bb = budgetStatus ? BUDGET_BADGE[budgetStatus] : null;
  return (
    <Link
      href={`/faq/${country.id}`}
      onClick={() =>
        track("evaluator_result_click", {
          country: country.id,
          page_path: window.location.pathname,
        })
      }
      aria-label={`${country.name} — see full FAQ`}
      className="flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-md focus-visible:ring-2 focus-visible:ring-indigo-300"
      style={{ borderTop: `3px solid ${m.bg}` }}
    >
      <div className="flex items-center justify-between gap-2 px-4 pt-4 pb-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="inline-flex shrink-0 rounded-[3px] border border-gray-200 bg-white p-0.5">
            <Image
              src={`/flags/${country.flag}.svg`}
              alt=""
              width={20}
              height={14}
              className="h-3.5 w-5 object-cover"
            />
          </span>
          <span className="truncate text-sm font-bold text-gray-900">
            {country.name}
          </span>
        </div>
        <span
          className="shrink-0 rounded-full px-2 py-0.5 text-xs font-bold text-white"
          style={{ backgroundColor: m.bg }}
        >
          {m.label}
        </span>
      </div>

      <div className="px-4 pb-2">
        <p className="text-xs text-gray-500">
          <span className="text-gray-400">Tuition: </span>
          <span className="font-medium text-gray-700">
            {country.tuitionOrig}
          </span>
        </p>
      </div>

      <div className="mx-3 mb-3 rounded-xl border border-gray-100 bg-gray-50 px-3 py-2.5">
        <div className="flex items-center justify-between gap-1">
          <div className="flex min-w-0 items-center gap-1.5">
            <Wallet className="h-3 w-3 shrink-0 text-gray-400" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-gray-700">
                {country.fundType === "block" ? "Block Money" : "Show Fund"}
              </p>
              <p className="text-xs break-words text-gray-400">
                {country.fundOrig}
              </p>
            </div>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-xs font-bold" style={{ color: primary }}>
              ≈৳{reqFund ?? country.minFundLac} lac
            </p>
            {hasFamily && <p className="text-xs text-gray-400">family total</p>}
            {bb && (
              <span
                className="mt-0.5 inline-block rounded-full px-1.5 py-0.5 text-xs font-semibold"
                style={{ backgroundColor: bb.bg, color: bb.text }}
              >
                {bb.label}
              </span>
            )}
          </div>
        </div>
      </div>

      {pros.length > 0 && (
        <div className="mb-1 space-y-1 px-4">
          {pros.slice(0, 2).map((p, i) => (
            <div key={i} className="flex items-start gap-1.5">
              <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-green-500" />
              <span className="text-xs text-gray-600">{p}</span>
            </div>
          ))}
        </div>
      )}

      {cons.length > 0 && (
        <div className="mt-1 space-y-1 px-4 pb-4">
          {cons.slice(0, 2).map((c, i) => (
            <div key={i} className="flex items-start gap-1.5">
              <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0 text-amber-500" />
              <span className="text-xs text-gray-500">{c}</span>
            </div>
          ))}
        </div>
      )}
    </Link>
  );
}
