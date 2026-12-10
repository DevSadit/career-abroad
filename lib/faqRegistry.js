import franceFaq from "@/data/france_faq.json";
import italyFaq from "@/data/italy_faq.json";
import belgiumFaq from "@/data/belgium_faq.json";
import hungaryFaq from "@/data/hungary_faq.json";
import estoniaFaq from "@/data/estonia_faq.json";
import spainFaq from "@/data/spain_faq.json";
import austriaFaq from "@/data/austria_faq.json";
import norwayFaq from "@/data/norway_faq.json";
import germanyFaq from "@/data/germany_faq.json";
import netherlandsFaq from "@/data/netherlands_faq.json";
import polandFaq from "@/data/poland_faq.json";
import lithuaniaFaq from "@/data/lithuania_faq.json";
import swedenFaq from "@/data/sweden_faq.json";
import denmarkFaq from "@/data/denmark_faq.json";
import finlandFaq from "@/data/finland_faq.json";
import { FAQ_COUNTRIES } from "@/lib/faqCountries";

const FAQ_DATA = {
  italy: italyFaq,
  france: franceFaq,
  belgium: belgiumFaq,
  hungary: hungaryFaq,
  estonia: estoniaFaq,
  spain: spainFaq,
  austria: austriaFaq,
  norway: norwayFaq,
  germany: germanyFaq,
  netherlands: netherlandsFaq,
  poland: polandFaq,
  lithuania: lithuaniaFaq,
  sweden: swedenFaq,
  denmark: denmarkFaq,
  finland: finlandFaq,
};

export const FAQ_REGISTRY = Object.fromEntries(
  FAQ_COUNTRIES.map(({ key, name, code }) => [
    key,
    { name, flag: `/flags/${code}.svg`, data: FAQ_DATA[key] },
  ]),
);

export { FAQ_COUNTRIES } from "@/lib/faqCountries";
export const FAQ_COUNTRY_KEYS = Object.keys(FAQ_REGISTRY);

export function getFaqConfig(country) {
  if (!country) return null;

  return FAQ_REGISTRY[country.toLowerCase()] ?? null;
}

export function getFaqEntries(country = "all") {
  const keys =
    country && country !== "all"
      ? FAQ_COUNTRY_KEYS.filter((key) => key === country.toLowerCase())
      : FAQ_COUNTRY_KEYS;

  return keys.flatMap((key) => {
    const config = FAQ_REGISTRY[key];

    return config.data.map((faq) => ({
      ...faq,
      country: key,
      countryName: config.name,
      flagSrc: config.flag,
      href: `/faq/${key}#faq-${faq.id}`,
    }));
  });
}
