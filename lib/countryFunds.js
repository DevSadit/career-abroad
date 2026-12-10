// Per-country show-fund / blocked-account figures for MentorBOT money fallbacks.
// Figures mirror the Profile Evaluator country data (app/_landing/faq/ProfileEvaluator.jsx).
// fundType: "show" = show fund / bank solvency, "block" = blocked account (block money).
// approxBdt is omitted when the figure is already in BDT.
export const COUNTRY_FUNDS = {
  france: {
    fundType: "show",
    figure: "€14,000–16,000",
    approxBdt: "about ৳20–22 lac",
    tuition: "€4,000–6,000/yr",
  },
  italy: {
    fundType: "show",
    figure: "€12,000–14,000",
    approxBdt: "about ৳17–20 lac",
    tuition: "€300–4,000/yr",
  },
  belgium: {
    fundType: "block",
    figure: "€14,000/yr",
    approxBdt: "about ৳20 lac",
    tuition: "€1,200–7,000/yr",
  },
  spain: {
    fundType: "show",
    figure: "€13,000–15,000",
    approxBdt: "about ৳18–21 lac",
    tuition: "€3,000–7,000/yr",
  },
  hungary: {
    fundType: "show",
    figure: "€600/mo + tuition",
    approxBdt: "about ৳17 lac",
    tuition: "€1,500–8,000/yr",
  },
  germany: {
    fundType: "block",
    figure: "€12,000/yr",
    approxBdt: "about ৳17 lac",
    tuition: "FREE (0 tuition!)",
  },
  norway: {
    fundType: "block",
    figure: "৳22,15,000/yr",
    tuition: "৳9–30 lac/yr",
  },
  netherlands: {
    fundType: "show",
    figure: "৳20–25 lac + tuition",
    tuition: "€10,000–30,000/yr",
  },
  sweden: {
    fundType: "show",
    figure: "৳16–20 lac + tuition",
    tuition: "€12,000–25,000/yr",
  },
  estonia: {
    fundType: "show",
    figure: "€700/mo + tuition (1yr)",
    approxBdt: "about ৳20 lac",
    tuition: "€4,000–8,000/yr",
  },
  austria: {
    fundType: "show",
    figure: "৳25–30 lac (6 months)",
    tuition: "Section 1 unis only",
  },
  poland: {
    fundType: "show",
    figure: "10,912 PLN + tuition",
    approxBdt: "about ৳3.3 lac",
    tuition: "€500–6,000/yr",
  },
  lithuania: {
    fundType: "show",
    figure: "€10,000 + tuition",
    approxBdt: "about ৳14 lac",
    tuition: "€1,500–6,000/yr",
  },
  denmark: {
    fundType: "show",
    figure: "৳16–20 lac + tuition",
    tuition: "€10,000–15,000/yr",
  },
  finland: {
    fundType: "show",
    figure: "৳15–20 lac + tuition",
    tuition: "€12,000–20,000/yr",
  },
};

export function getCountryFund(countryKey) {
  return COUNTRY_FUNDS[countryKey] ?? null;
}
