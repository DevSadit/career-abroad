import { FAQ_COUNTRIES } from "@/lib/faqCountries";
import site from "@/data/site.json";

const COUNTRY_LIST_TEXT = (() => {
  const names = FAQ_COUNTRIES.map((c) => c.name);
  return `${names.slice(0, -1).join(", ")}, or ${names[names.length - 1]}`;
})();

export const INITIAL_MESSAGE = {
  id: "welcome",
  role: "assistant",
  text: `Hey! I'm MentorBOT — your study-abroad guide. Ask me anything about applying to ${COUNTRY_LIST_TEXT}. I'll do my best to help!`,
};

export const BOOKING_LINK = "https://cal.com/ahsansuny2026/40min";
// WhatsApp personal number removed — contact via email only
export const CONTACT_EMAIL = `mailto:${site.contact.email}`;
export const COURSES_LINK = "/courses";
export const STORAGE_KEY = "mentorbot-session-v2";
export const SOUND_PREF_KEY = "mentorbot-sound-enabled-v2";
export const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7;
export const MAX_PERSISTED_MESSAGES = 20;

export const PROMPT_SUGGESTIONS = {
  all: [
    "Which country is better for scholarship?",
    "What documents do I need for application?",
    "How does the visa process usually work?",
  ],
  france: [
    "When does France application usually open?",
    "What should I know about Eiffel scholarship?",
    "Can I apply before finishing my bachelor?",
  ],
  italy: [
    "How do I apply for masters in Italy?",
    "What documents are needed for Italy application?",
    "Is Italy visa risk manageable?",
  ],
  belgium: [
    "What are scholarship options in Belgium?",
    "Do universities in Belgium accept DET?",
    "How should I prepare Belgium application documents?",
  ],
  hungary: [
    "How does Stipendium Hungaricum work?",
    "What should I know before applying to Hungary?",
    "What documents are important for Hungary visa?",
  ],
  estonia: [
    "Is Estonia good for affordable study?",
    "What should I know about Estonia application?",
    "How can I improve my Estonia visa profile?",
  ],
  spain: [
    "When does Spain application usually open?",
    "What documents are needed for Spain application?",
    "How does Spain student visa work?",
  ],
  austria: [
    "How do I apply for masters in Austria?",
    "What scholarships are available in Austria?",
    "What documents are needed for Austria visa?",
  ],
  norway: [
    "Is Norway free for international students?",
    "What should I know about studying in Norway?",
    "How does Norway student visa process work?",
  ],
  germany: [
    "How do I apply for masters in Germany?",
    "What is a blocked account for Germany?",
    "Which scholarships are available in Germany?",
  ],
  netherlands: [
    "How does the Netherlands application work?",
    "What scholarships are available in the Netherlands?",
    "What documents are needed for a Dutch student visa?",
  ],
  poland: [
    "How do I apply for masters in Poland?",
    "How much bank balance is needed for Poland?",
    "How does the Poland student visa process work?",
  ],
  lithuania: [
    "Is Lithuania affordable for international students?",
    "What should I know about Lithuania application?",
    "What documents are needed for Lithuania visa?",
  ],
  sweden: [
    "When does Sweden application usually open?",
    "What scholarships are available in Sweden?",
    "How does the Sweden student visa work?",
  ],
  denmark: [
    "How do I apply for masters in Denmark?",
    "What should I know about studying in Denmark?",
    "What documents are needed for Denmark visa?",
  ],
  finland: [
    "How do I apply for masters in Finland?",
    "What scholarships are available in Finland?",
    "How does the Finland residence permit work?",
  ],
};

export function containsBangla(text) {
  return /[ঀ-৿]/.test(text ?? "");
}

export function getCountryFromPathname(pathname) {
  if (!pathname?.startsWith("/faq/")) return "all";

  const country = pathname.split("/")[2]?.toLowerCase();

  return PROMPT_SUGGESTIONS[country] ? country : "all";
}

export function formatCountryLabel(country) {
  if (country === "all") return "All countries";

  return country.charAt(0).toUpperCase() + country.slice(1);
}

export function normalizeScopeCountry(country, fallback = "all") {
  if (!country) return fallback;

  const normalized = country.toLowerCase();

  if (normalized === "all") return "all";

  return PROMPT_SUGGESTIONS[normalized] ? normalized : fallback;
}

export function normalizeWidgetCountry(country) {
  if (!country) return "all";

  const normalized = country.toLowerCase();

  return PROMPT_SUGGESTIONS[normalized] ? normalized : "all";
}

export function getFaqHref(country) {
  if (!country || country === "all") return "/faq";

  return `/faq/${country}`;
}

export function detectAnalyticsTopic(text) {
  const normalized = (text ?? "").toLowerCase();

  if (/visa|embassy|vfs|permit|rejection|visachance/.test(normalized)) {
    return "visa";
  }

  if (/scholarship|funding|waiver|stipend|eiffel|dsu|maeci/.test(normalized)) {
    return "scholarship";
  }

  if (
    /document|documents|paper|papers|bank|financial|statement|checklist/.test(
      normalized,
    )
  ) {
    return "documents";
  }

  if (/sop|motivation|lor|cv|linkedin|resume|portfolio/.test(normalized)) {
    return "profile";
  }

  if (
    /apply|application|admission|deadline|intake|portal|pre enrol/.test(
      normalized,
    )
  ) {
    return "application";
  }

  if (/tuition|fee|cost|living/.test(normalized)) {
    return "cost";
  }

  return "general";
}

export function getMessageShortcutCountry(message, fallbackCountry) {
  return normalizeWidgetCountry(
    message.sourceCountry ?? message.activeCountry ?? fallbackCountry,
  );
}
