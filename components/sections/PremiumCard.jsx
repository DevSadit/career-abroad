import Link from "next/link";
import React from "react";
import { Video, PlayCircle } from "lucide-react";
import site from "@/data/site.json";
const PremiumCard = () => {
  return (
    <div className="mx-auto my-8 max-w-full px-4 sm:px-6 md:my-10 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#1E2A78] via-[#485dd7] to-[#1E2A78] shadow-[0_30px_80px_rgba(72,93,215,0.4)] sm:rounded-4xl md:shadow-[0_40px_120px_rgba(72,93,215,0.45)]">
        {/* Luxury overlay */}
        <div className="absolute inset-0 bg-linear-to-tr from-white/10 via-transparent to-white/10 opacity-60"></div>

        {/* Ambient lights (scaled for screens) */}
        <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-yellow-400/10 blur-[120px] sm:-top-24 sm:-right-24 sm:h-96 sm:w-96"></div>

        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-white/10 blur-[120px] sm:-bottom-24 sm:-left-24 sm:h-96 sm:w-96"></div>

        {/* Corner ribbon */}
        <div
          className="absolute top-[29px] right-[-38px] z-20 w-[160px] py-1.5 text-center text-[8px] font-extrabold tracking-[0.1em] whitespace-nowrap sm:top-[46px] sm:right-[-38px] sm:w-[200px] sm:py-2 sm:text-[11px] sm:tracking-[0.14em]"
          style={{
            transform: "rotate(45deg)",
            background: "linear-gradient(to right, #FDE047, #EAB308)",
            color: "#1E2A78",
            boxShadow: "0 4px 14px rgba(0,0,0,0.3)",
          }}
        >
          Flagship Program
        </div>

        {/* Content */}
        <div className="relative z-10 px-6 pt-12 pb-6 text-center sm:p-10 md:p-14">
          <p className="mb-3 text-[10px] tracking-[0.25em] text-white/70 uppercase sm:mb-4 sm:text-xs sm:tracking-[0.35em]">
            Most Popular Program
          </p>

          <h2 className="text-2xl leading-tight font-extrabold text-white sm:text-3xl md:text-4xl lg:text-5xl">
            Complete Mentorship Program
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm text-white/90 sm:mt-4 sm:text-base md:max-w-2xl md:text-lg">
            A premium guidance program designed to guide you step-by-step
            towards your study abroad success.
          </p>

          {/* Price Section */}
          <div className="my-8 flex flex-col items-center justify-center gap-4 sm:my-10 sm:flex-row sm:gap-6">
            <div className="rounded-xl border border-white/25 bg-white/15 px-6 py-3 shadow-lg backdrop-blur-xl sm:rounded-2xl sm:px-8 sm:py-4">
              <span className="text-xl font-black text-yellow-300 sm:text-4xl">
                {site.fees.program.eur}
              </span>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-white/25 bg-white/15 px-6 py-3 text-lg font-bold text-white shadow-lg backdrop-blur-xl sm:rounded-2xl sm:px-8 sm:py-4 sm:text-xl">
              <Video size={24} /> 20 Live Sessions
            </div>
            <div className="text-md flex items-center gap-2 rounded-xl border border-white/25 bg-white/15 px-6 py-3 font-bold text-white shadow-lg backdrop-blur-xl sm:rounded-2xl sm:px-8 sm:py-4 sm:text-xl">
              {" "}
              <PlayCircle size={24} />
              10 Recorded Sessions
            </div>
          </div>

          {/* CTA */}
          <Link
            href="/complete-mentorship-program"
            data-track="enroll_click"
            data-track-item="mentorship"
            className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-yellow-300 to-yellow-400 px-8 py-3.5 text-base font-bold text-[#1E2A78] shadow-[0_18px_50px_rgba(255,215,0,0.45)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_80px_rgba(255,215,0,0.6)] sm:px-10 sm:py-4 sm:text-lg"
          >
            Explore Program
            <span className="text-xl">→</span>
          </Link>
        </div>

        {/* Bottom accent */}
        <div className="absolute right-0 bottom-0 left-0 h-0.5 bg-linear-to-r from-transparent via-yellow-300 to-transparent"></div>
      </div>
    </div>
  );
};

export default PremiumCard;
