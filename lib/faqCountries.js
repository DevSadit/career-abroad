// Country membership comes from data/countries.json — the single source of
// truth. Add a country there and it propagates to the nav dropdown, home FAQ
// chips, /faq page, FAQ registry, MentorBOT and sitemap.
// Safe for client bundles: countries.json holds no FAQ data.
import countries from "@/data/countries.json";

// Display order used by the FAQ registry, /faq page and MentorBOT greeting.
// Countries missing from this list are appended in countries.json order.
const DISPLAY_ORDER = [
  "italy",
  "france",
  "belgium",
  "hungary",
  "estonia",
  "spain",
  "austria",
  "norway",
  "germany",
  "netherlands",
  "poland",
  "lithuania",
  "sweden",
  "denmark",
  "finland",
];

const byKey = new Map(countries.map((c) => [c.key, c]));

export const FAQ_COUNTRIES = [
  ...DISPLAY_ORDER.filter((k) => byKey.has(k)),
  ...countries.map((c) => c.key).filter((k) => !DISPLAY_ORDER.includes(k)),
].map((k) => {
  const { key, name, code } = byKey.get(k);
  return { key, name, code };
});

export const FAQ_COUNTRY_KEYS = FAQ_COUNTRIES.map((c) => c.key);

export function getCountryName(key) {
  return FAQ_COUNTRIES.find((c) => c.key === key)?.name ?? null;
}
