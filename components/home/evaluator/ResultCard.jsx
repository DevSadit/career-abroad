"use client";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, AlertTriangle, Wallet } from "lucide-react";
import { track } from "@/lib/analytics";
import { MATCH, BUDGET_BADGE, primary } from "@/components/home/evaluator/matchStyles";

export default function ResultCard({ country, matchLevel, pros, cons, budgetStatus, reqFund, hasFamily }) {
  const m = MATCH[matchLevel] ?? MATCH.possible;
  const bb = budgetStatus ? BUDGET_BADGE[budgetStatus] : null;
  return (
    <Link
      href={`/faq/${country.id}`}
      onClick={() => track("evaluator_result_click", { country: country.id, page_path: window.location.pathname })}
      aria-label={`${country.name} — see full FAQ`}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col transition-shadow hover:shadow-md focus-visible:ring-2 focus-visible:ring-indigo-300"
      style={{ borderTop: `3px solid ${m.bg}` }}
    >
      <div className="px-4 pt-4 pb-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex shrink-0 rounded-[3px] border border-gray-200 bg-white p-0.5">
            <Image
              src={`/flags/${country.flag}.svg`}
              alt=""
              width={20}
              height={14}
              className="h-3.5 w-5 object-cover"
            />
          </span>
          <span className="font-bold text-gray-900 text-sm truncate">{country.name}</span>
        </div>
        <span className="rounded-full px-2 py-0.5 text-xs font-bold text-white shrink-0" style={{ backgroundColor: m.bg }}>
          {m.label}
        </span>
      </div>

      <div className="px-4 pb-2">
        <p className="text-xs text-gray-500">
          <span className="text-gray-400">Tuition: </span>
          <span className="font-medium text-gray-700">{country.tuitionOrig}</span>
        </p>
      </div>

      <div className="mx-3 mb-3 rounded-xl px-3 py-2.5 bg-gray-50 border border-gray-100">
        <div className="flex items-center justify-between gap-1">
          <div className="flex items-center gap-1.5 min-w-0">
            <Wallet className="w-3 h-3 text-gray-400 shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-gray-700">
                {country.fundType === "block" ? "Block Money" : "Show Fund"}
              </p>
              <p className="text-xs text-gray-400 break-words">{country.fundOrig}</p>
            </div>
          </div>
          <div className="text-right shrink-0">
            <p className="text-xs font-bold" style={{ color: primary }}>
              ≈৳{reqFund ?? country.minFundLac} lac
            </p>
            {hasFamily && (
              <p className="text-xs text-gray-400">family total</p>
            )}
            {bb && (
              <span className="inline-block rounded-full px-1.5 py-0.5 text-xs font-semibold mt-0.5" style={{ backgroundColor: bb.bg, color: bb.text }}>
                {bb.label}
              </span>
            )}
          </div>
        </div>
      </div>

      {pros.length > 0 && (
        <div className="px-4 space-y-1 mb-1">
          {pros.slice(0, 2).map((p, i) => (
            <div key={i} className="flex items-start gap-1.5">
              <CheckCircle2 className="w-3 h-3 text-green-500 mt-0.5 shrink-0" />
              <span className="text-xs text-gray-600">{p}</span>
            </div>
          ))}
        </div>
      )}

      {cons.length > 0 && (
        <div className="px-4 pb-4 space-y-1 mt-1">
          {cons.slice(0, 2).map((c, i) => (
            <div key={i} className="flex items-start gap-1.5">
              <AlertTriangle className="w-3 h-3 text-amber-500 mt-0.5 shrink-0" />
              <span className="text-xs text-gray-500">{c}</span>
            </div>
          ))}
        </div>
      )}
    </Link>
  );
}
