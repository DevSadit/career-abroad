// Lightweight country list shared by server FAQ registry and client widgets.
// No JSON data imports here — safe for client bundles.
export const FAQ_COUNTRIES = [
  { key: "italy", name: "Italy" },
  { key: "france", name: "France" },
  { key: "belgium", name: "Belgium" },
  { key: "hungary", name: "Hungary" },
  { key: "estonia", name: "Estonia" },
  { key: "spain", name: "Spain" },
  { key: "austria", name: "Austria" },
  { key: "norway", name: "Norway" },
  { key: "germany", name: "Germany" },
  { key: "netherlands", name: "Netherlands" },
  { key: "poland", name: "Poland" },
  { key: "lithuania", name: "Lithuania" },
  { key: "sweden", name: "Sweden" },
  { key: "denmark", name: "Denmark" },
  { key: "finland", name: "Finland" },
];

export const FAQ_COUNTRY_KEYS = FAQ_COUNTRIES.map((c) => c.key);

export function getCountryName(key) {
  return FAQ_COUNTRIES.find((c) => c.key === key)?.name ?? null;
}
