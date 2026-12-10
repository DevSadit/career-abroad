"use client";
import { useEffect, useState } from "react";

// Static fallback rate shown immediately and kept if the live fetch fails
const APPROX_EUR_BDT = 140;

export default function PriceDisplay({ amountEur }) {
  const [liveBdt, setLiveBdt] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("https://api.exchangerate-api.com/v4/latest/EUR")
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        const rate = data.rates?.BDT;
        if (rate) setLiveBdt(Math.round(amountEur * rate));
        else setFailed(true);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [amountEur]);

  const bdt = liveBdt ?? Math.round(amountEur * APPROX_EUR_BDT);

  return (
    <div>
      <div className="flex items-baseline gap-3 flex-wrap">
        <span className="text-4xl font-semibold tracking-tight text-gray-900">
          €{amountEur}
        </span>
        <span className="text-2xl font-semibold text-gray-400">
          / {liveBdt ? "" : "~"}৳{bdt.toLocaleString("en-BD")}
        </span>
      </div>
      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-gray-400 min-h-[1rem]">
        {liveBdt ? (
          <>
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-green-400" />
            Live EUR → BDT rate
          </>
        ) : failed ? (
          "Approximate EUR → BDT rate"
        ) : (
          "Approximate rate — updating…"
        )}
      </p>
    </div>
  );
}
