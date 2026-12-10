import site from "@/data/site.json";

/** The BDT/EUR session-fee pill pair shown on the home banner and /session-payment. */
export default function SessionFeePills({ euroSub = "Euro" }) {
  return (
    <div className="flex gap-2 sm:gap-3 sm:ml-auto shrink-0">
      <div className="rounded-xl sm:rounded-2xl bg-[#364bc5] px-3 sm:px-4 py-2 sm:py-2.5 text-center min-w-[88px] sm:min-w-[100px]">
        <p className="text-[10px] sm:text-xs text-blue-200 font-medium mb-0.5">From Bangladesh</p>
        <p className="text-base sm:text-lg font-bold text-white leading-tight">{site.fees.session.bdt}</p>
        <p className="text-[10px] sm:text-xs text-blue-300">BDT</p>
      </div>
      <div className="rounded-xl sm:rounded-2xl bg-[#364bc5] px-3 sm:px-4 py-2 sm:py-2.5 text-center min-w-[88px] sm:min-w-[100px]">
        <p className="text-[10px] sm:text-xs text-blue-200 font-medium mb-0.5">From Abroad</p>
        <p className="text-base sm:text-lg font-bold text-white leading-tight">{site.fees.session.eur}</p>
        <p className="text-[10px] sm:text-xs text-blue-300">{euroSub}</p>
      </div>
    </div>
  );
}
