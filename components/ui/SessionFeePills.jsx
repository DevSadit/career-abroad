import site from "@/data/site.json";

/** The BDT/EUR session-fee pill pair shown on the home banner and /session-payment. */
export default function SessionFeePills({ euroSub = "Euro" }) {
  return (
    <div className="flex shrink-0 gap-2 sm:ml-auto sm:gap-3">
      <div className="min-w-[88px] rounded-xl bg-[#364bc5] px-3 py-2 text-center sm:min-w-[100px] sm:rounded-2xl sm:px-4 sm:py-2.5">
        <p className="mb-0.5 text-[10px] font-medium text-blue-200 sm:text-xs">
          From Bangladesh
        </p>
        <p className="text-base leading-tight font-bold text-white sm:text-lg">
          {site.fees.session.bdt}
        </p>
        <p className="text-[10px] text-blue-300 sm:text-xs">BDT</p>
      </div>
      <div className="min-w-[88px] rounded-xl bg-[#364bc5] px-3 py-2 text-center sm:min-w-[100px] sm:rounded-2xl sm:px-4 sm:py-2.5">
        <p className="mb-0.5 text-[10px] font-medium text-blue-200 sm:text-xs">
          From Abroad
        </p>
        <p className="text-base leading-tight font-bold text-white sm:text-lg">
          {site.fees.session.eur}
        </p>
        <p className="text-[10px] text-blue-300 sm:text-xs">{euroSub}</p>
      </div>
    </div>
  );
}
