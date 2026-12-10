import { getFaqEntries } from "@/lib/faqRegistry";
import { getCountryFund } from "@/lib/countryFunds";
import { getCountryName } from "@/lib/faqCountries";

const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "about",
  "for",
  "from",
  "how",
  "i",
  "in",
  "is",
  "me",
  "of",
  "on",
  "or",
  "please",
  "tell",
  "the",
  "to",
  "what",
  "when",
  "where",
  "which",
  "with",
  "you",
  "\u0986\u09ae\u09bf",
  "\u098f\u0995\u099f\u09c1",
  "\u098f\u099f\u09be",
  "\u098f\u0987",
  "\u0993\u0987",
  "\u0995\u09bf",
  "\u0995\u09c0",
  "\u0995\u09bf\u09ad\u09be\u09ac\u09c7",
  "\u0995\u09cb\u09a8",
  "\u099c\u09a8\u09cd\u09af",
  "\u09a8\u09bf\u09df\u09c7",
  "\u09ac\u09b2\u09c1\u09a8",
  "\u09ac\u09b2\u09c7\u09a8",
  "\u09b8\u09ae\u09cd\u09aa\u09b0\u09cd\u0995\u09c7",
]);

const COUNTRY_ALIASES = {
  france: "france",
  french: "france",
  italy: "italy",
  italian: "italy",
  belgium: "belgium",
  belgian: "belgium",
  hungary: "hungary",
  hungarian: "hungary",
  estonia: "estonia",
  estonian: "estonia",
  spain: "spain",
  spanish: "spain",
  austria: "austria",
  austrian: "austria",
  norway: "norway",
  norwegian: "norway",
  germany: "germany",
  german: "germany",
  netherlands: "netherlands",
  dutch: "netherlands",
  holland: "netherlands",
  poland: "poland",
  polish: "poland",
  lithuania: "lithuania",
  lithuanian: "lithuania",
  sweden: "sweden",
  swedish: "sweden",
  denmark: "denmark",
  danish: "denmark",
  finland: "finland",
  finnish: "finland",
  "ফ্রান্স": "france",
  "ইতালি": "italy",
  "ইটালি": "italy",
  "বেলজিয়াম": "belgium",
  "বেলজিয়াম": "belgium",
  "হাঙ্গেরি": "hungary",
  "হাংেরি": "hungary",
  "এস্তোনিয়া": "estonia",
  "এস্টোনিয়া": "estonia",
  "স্পেন": "spain",
  "অস্ট্রিয়া": "austria",
  "অস্ট্রিয়া": "austria",
  "নরওয়ে": "norway",
  "নরওয়ে": "norway",
  "জার্মানি": "germany",
  "নেদারল্যান্ডস": "netherlands",
  "নেদারল্যান্ড": "netherlands",
  "পোল্যান্ড": "poland",
  "লিথুয়ানিয়া": "lithuania",
  "লিথুয়ানিয়া": "lithuania",
  "সুইডেন": "sweden",
  "ডেনমার্ক": "denmark",
  "ফিনল্যান্ড": "finland",
};

const PHRASE_ALIASES = {
  "statement of purpose": "statementofpurpose",
  "motivation letter": "motivationletter",
  "recommendation letter": "recommendationletter",
  "recommendation letters": "recommendationletter",
  "cover letter": "coverletter",
  "tuition fee": "tuitionfee",
  "tuition fees": "tuitionfee",
  "living cost": "livingcost",
  "living costs": "livingcost",
  "bank statement": "bankstatement",
  "bank statements": "bankstatement",
  "financial proof": "financialproof",
  "financial documents": "financialproof",
  "visa ratio": "visachance",
  "visa chance": "visachance",
  "visa chances": "visachance",
  "pre enrolment": "preenrolment",
  "pre enrollment": "preenrolment",
  "part time": "parttime",
  "offer letter": "offerletter",
  "bank balance": "bankbalance",
  "bank balances": "bankbalance",
  "show fund": "showfund",
  "show funds": "showfund",
  "show money": "showfund",
  "blocked account": "blockedaccount",
  "block account": "blockedaccount",
  "block money": "blockedaccount",
  "part time job": "parttime",
  "ব্যাংক স্টেটমেন্ট": "bankstatement",
  "ব্যাংক ব্যালেন্স": "bankbalance",
  "পার্ট টাইম": "parttime",
  "টিউশন ফি": "tuitionfee",
};

const TERM_SYNONYMS = {
  application: [
    "apply",
    "applies",
    "applied",
    "applying",
    "application",
    "applications",
    "admission",
    "admissions",
    "admit",
    "portal",
    "portals",
    "preenrolment",
    "enrollment",
    "enrolment",
    "shortlist",
    "shortlisting",
    "universitaly",
    "\u0986\u09ac\u09c7\u09a6\u09a8",
    "\u098f\u09aa\u09cd\u09b2\u09be\u0987",
  ],
  scholarship: [
    "scholarship",
    "scholarships",
    "funding",
    "funded",
    "grant",
    "grants",
    "waiver",
    "waivers",
    "stipend",
    "stipendium",
    "dsu",
    "eiffel",
    "maeci",
    "\u09b8\u09cd\u0995\u09b2\u09be\u09b0\u09b6\u09bf\u09aa",
    "\u09ab\u09be\u09a8\u09cd\u09a1\u09bf\u0982",
    "\u09ac\u09c3\u09a4\u09cd\u09a4\u09bf",
  ],
  visa: [
    "visa",
    "visas",
    "embassy",
    "consulate",
    "vfs",
    "permit",
    "permits",
    "clearance",
    "refusal",
    "rejection",
    "reject",
    "visachance",
    "\u09ad\u09bf\u09b8\u09be",
    "\u098f\u09ae\u09cd\u09ac\u09be\u09b8\u09bf",
    "\u09a6\u09c2\u09a4\u09be\u09ac\u09be\u09b8",
    "\u0995\u09a8\u09b8\u09cd\u09af\u09c1\u09b2\u09c7\u099f",
  ],
  tuition: [
    "tuition",
    "tuitionfee",
    "fee",
    "fees",
    "cost",
    "costs",
    "expense",
    "expenses",
    "budget",
    "price",
    "livingcost",
    "\u099f\u09bf\u0989\u09b6\u09a8",
    "\u09ab\u09bf",
    "\u0996\u09b0\u099a",
  ],
  funds: [
    "fund",
    "funds",
    "showfund",
    "bankstatement",
    "bankbalance",
    "financialproof",
    "solvency",
    "blockedaccount",
    "sponsor",
    "sponsorship",
    "\u09ac\u09cd\u09af\u09be\u0982\u0995",
    "\u09b8\u09cd\u099f\u09c7\u099f\u09ae\u09c7\u09a8\u09cd\u099f",
    "\u09ac\u09cd\u09af\u09be\u09b2\u09c7\u09a8\u09cd\u09b8",
    "\u09b8\u09b2\u09ad\u09c7\u09a8\u09cd\u09b8\u09bf",
    "\u09ab\u09be\u09a8\u09cd\u09a1",
  ],
  work: [
    "work",
    "working",
    "job",
    "jobs",
    "parttime",
    "earn",
    "earning",
    "salary",
    "\u099a\u09be\u0995\u09b0\u09bf",
    "\u0995\u09be\u099c",
    "\u099c\u09ac",
  ],
  housing: [
    "housing",
    "accommodation",
    "accomodation",
    "dorm",
    "dormitory",
    "hostel",
    "apartment",
    "flat",
    "rent",
    "\u09b9\u09be\u0989\u099c\u09bf\u0982",
    "\u09ac\u09be\u09b8\u09be",
    "\u0985\u09cd\u09af\u09be\u0995\u09cb\u09ae\u09cb\u09a1\u09c7\u09b6\u09a8",
    "\u09ad\u09be\u09dc\u09be",
  ],
  insurance: [
    "insurance",
    "\u0987\u09a8\u09b8\u09cd\u09af\u09c1\u09b0\u09c7\u09a8\u09cd\u09b8",
    "\u09ac\u09c0\u09ae\u09be",
  ],
  documents: [
    "document",
    "documents",
    "paper",
    "papers",
    "checklist",
    "passport",
    "transcript",
    "transcripts",
    "certificate",
    "certificates",
    "affidavit",
    "nid",
    "\u09a1\u0995\u09c1\u09ae\u09c7\u09a8\u09cd\u099f",
    "\u0995\u09be\u0997\u099c",
  ],
  sop: [
    "sop",
    "statementofpurpose",
    "motivationletter",
    "coverletter",
    "motivation",
    "\u098f\u09b8\u0993\u09aa",
    "\u09ae\u09cb\u099f\u09bf\u09ad\u09c7\u09b6\u09a8",
  ],
  lor: [
    "lor",
    "recommendationletter",
    "recommendation",
    "recommendations",
    "reference",
    "references",
  ],
  deadline: [
    "deadline",
    "deadlines",
    "opening",
    "open",
    "opens",
    "start",
    "starts",
    "intake",
    "timeline",
    "timing",
    "date",
    "dates",
    "\u09a1\u09c7\u09a1\u09b2\u09be\u0987\u09a8",
    "\u09b6\u09c1\u09b0\u09c1",
  ],
  english: [
    "ielts",
    "toefl",
    "moi",
    "det",
    "duolingo",
    "language",
    "english",
  ],
  profile: [
    "cgpa",
    "gpa",
    "profile",
    "background",
    "experience",
    "internship",
    "research",
    "project",
    "projects",
    "portfolio",
    "cv",
    "resume",
    "linkedin",
  ],
};

const TOKEN_TO_CANONICAL = Object.entries(TERM_SYNONYMS).reduce(
  (map, [canonical, aliases]) => {
    map.set(canonical, canonical);

    aliases.forEach((alias) => {
      map.set(alias, canonical);
    });

    return map;
  },
  new Map(),
);

const CONCEPT_TOKENS = new Set(Object.keys(TERM_SYNONYMS));

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function singularizeToken(token) {
  if (token.length > 4 && token.endsWith("ies")) {
    return `${token.slice(0, -3)}y`;
  }

  if (token.length > 4 && token.endsWith("s")) {
    return token.slice(0, -1);
  }

  return token;
}

function normalizeText(text) {
  let normalized = (text ?? "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

  for (const [phrase, canonical] of Object.entries(PHRASE_ALIASES)) {
    normalized = normalized.replace(
      new RegExp(`\\b${escapeRegex(phrase)}\\b`, "g"),
      canonical,
    );
  }

  return normalized;
}

function tokenize(text) {
  return normalizeText(text)
    .split(" ")
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token))
    .map((token) => {
      const singularToken = singularizeToken(token);

      return (
        TOKEN_TO_CANONICAL.get(token) ??
        TOKEN_TO_CANONICAL.get(singularToken) ??
        singularToken
      );
    });
}

function countOverlap(queryTokens, targetTokens) {
  if (!queryTokens.length || !targetTokens.length) return 0;

  const targetSet = new Set(targetTokens);

  return queryTokens.filter((token) => targetSet.has(token)).length;
}

function extractConcepts(tokens) {
  return tokens.filter((token) => CONCEPT_TOKENS.has(token));
}

function normalizeCountryScope(country) {
  if (!country || country === "all") return "all";

  const normalized = normalizeText(country);

  if (COUNTRY_ALIASES[normalized]) {
    return COUNTRY_ALIASES[normalized];
  }

  return Object.values(COUNTRY_ALIASES).includes(normalized)
    ? normalized
    : "all";
}

function extractCountryScope(text) {
  const normalized = normalizeText(text);

  for (const [alias, country] of Object.entries(COUNTRY_ALIASES)) {
    if (normalized.includes(alias)) {
      return country;
    }
  }

  return null;
}

function isLikelyFollowUp(query) {
  const normalized = normalizeText(query);
  const tokens = tokenize(query);

  if (!tokens.length) return false;

  if (tokens.length <= 4) return true;

  return [
    "what about",
    "how about",
    "and ",
    "then ",
    "there ",
    "that ",
    "this ",
    "visa",
    "fee",
    "cost",
    "tuition",
    "document",
    "documents",
    "scholarship",
    "application",
    "\u0986\u09b0",
    "\u09a4\u09be\u09b9\u09b2\u09c7",
    "\u09ad\u09bf\u09b8\u09be",
    "\u09b8\u09cd\u0995\u09b2\u09be\u09b0\u09b6\u09bf\u09aa",
    "\u09a1\u0995\u09c1\u09ae\u09c7\u09a8\u09cd\u099f",
  ].some((pattern) => normalized.includes(pattern));
}

function buildHistoryContext(query, history) {
  if (!Array.isArray(history) || history.length === 0) {
    return { memoryContext: "", memoryCountry: "all" };
  }

  const recentHistory = [...history].slice(-6).reverse();
  const recentAssistant = recentHistory.find(
    (item) => item.role === "assistant" && (item.sourceQuestion || item.text),
  );
  const recentUser = recentHistory.find(
    (item) => item.role === "user" && item.text,
  );
  const recentCountry =
    recentHistory
      .map((item) => {
        const sourceCountry = item.sourceCountry
          ? normalizeCountryScope(item.sourceCountry)
          : null;

        if (sourceCountry && sourceCountry !== "all") {
          return sourceCountry;
        }

        return (
          extractCountryScope(item.text) || extractCountryScope(item.sourceQuestion)
        );
      })
      .find((country) => country && country !== "all") ?? "all";

  if (!isLikelyFollowUp(query)) {
    return { memoryContext: "", memoryCountry: recentCountry };
  }

  const contextParts = [];

  if (recentAssistant?.sourceCountry) {
    contextParts.push(recentAssistant.sourceCountry);
  }

  if (recentAssistant?.sourceQuestion) {
    contextParts.push(recentAssistant.sourceQuestion);
  }

  if (recentUser?.text) {
    contextParts.push(recentUser.text);
  }

  return {
    memoryContext: contextParts.join(" "),
    memoryCountry: recentCountry,
  };
}

function resolveSearchCountry(query, requestedCountry, history) {
  const explicitCountry = extractCountryScope(query);

  if (explicitCountry) return explicitCountry;

  const normalizedRequested = normalizeCountryScope(requestedCountry);

  if (normalizedRequested !== "all") {
    return normalizedRequested;
  }

  const { memoryCountry } = buildHistoryContext(query, history);

  return memoryCountry;
}

function scoreEntry(query, entry, memoryContext = "") {
  const queryText = normalizeText(query);
  const questionText = normalizeText(entry.question);
  const answerText = normalizeText(entry.answer);
  const queryTokens = tokenize(query);
  const questionTokens = tokenize(entry.question);
  const answerTokens = tokenize(entry.answer);
  const memoryTokens = tokenize(memoryContext);
  const queryConcepts = extractConcepts(queryTokens);
  const questionConcepts = extractConcepts(questionTokens);
  const answerConcepts = extractConcepts(answerTokens);
  const memoryConcepts = extractConcepts(memoryTokens);

  const exactQuestionMatch =
    queryText.length >= 4 && questionText.includes(queryText);
  const exactAnswerMatch = queryText.length >= 4 && answerText.includes(queryText);
  const questionOverlap = countOverlap(queryTokens, questionTokens);
  const answerOverlap = countOverlap(queryTokens, answerTokens);
  const memoryQuestionOverlap = countOverlap(memoryTokens, questionTokens);
  const memoryAnswerOverlap = countOverlap(memoryTokens, answerTokens);
  const questionConceptOverlap = countOverlap(queryConcepts, questionConcepts);
  const answerConceptOverlap = countOverlap(queryConcepts, answerConcepts);
  const memoryConceptQuestionOverlap = countOverlap(memoryConcepts, questionConcepts);
  const memoryConceptAnswerOverlap = countOverlap(memoryConcepts, answerConcepts);

  const score =
    (exactQuestionMatch ? 30 : 0) +
    (exactAnswerMatch ? 18 : 0) +
    questionOverlap * 8 +
    answerOverlap * 3 +
    questionConceptOverlap * 10 +
    answerConceptOverlap * 5 +
    memoryQuestionOverlap * 2 +
    memoryAnswerOverlap +
    memoryConceptQuestionOverlap * 4 +
    memoryConceptAnswerOverlap * 2;

  return {
    score,
    exactQuestionMatch,
    exactAnswerMatch,
    questionOverlap,
    answerOverlap,
    questionConceptOverlap,
  };
}

function isConfidentCandidate(candidate) {
  const match = candidate?.match;

  return Boolean(
    match &&
      (match.exactQuestionMatch ||
        match.exactAnswerMatch ||
        match.score >= 20 ||
        match.questionConceptOverlap >= 2 ||
        (match.questionOverlap >= 2 && match.score >= 12)),
  );
}

const MONEY_CONCEPTS = new Set(["funds", "tuition"]);

export function getMoneyFallback(query, country) {
  const normalizedCountry = normalizeCountryScope(country);

  if (normalizedCountry === "all") return null;

  const hasMoneyConcept = tokenize(query).some((token) =>
    MONEY_CONCEPTS.has(token),
  );

  if (!hasMoneyConcept) return null;

  const fund = getCountryFund(normalizedCountry);

  if (!fund) return null;

  const countryName = getCountryName(normalizedCountry) ?? normalizedCountry;
  const fundLabel =
    fund.fundType === "block"
      ? "blocked account (block money)"
      : "show fund (bank solvency)";
  const approxPart = fund.approxBdt ? ` (${fund.approxBdt})` : "";
  const tuitionPart = fund.tuition ? ` Tuition: ${fund.tuition}.` : "";

  return {
    found: true,
    activeCountry: normalizedCountry,
    reply: `For ${countryName}, the ${fundLabel} requirement is ${fund.figure}${approxPart}.${tuitionPart} See the ${countryName} FAQ for full details, or book a 1:1 session for personalised guidance.`,
    country: countryName,
    sourceHref: `/faq/${normalizedCountry}`,
    sourceLabel: `${countryName} FAQ`,
  };
}

function toSuggestion(entry) {
  return {
    question: entry.question,
    country: entry.countryName,
    href: entry.href,
  };
}

export function retrieveFaqCandidates(query, options = {}) {
  const cleanedQuery = query?.trim();
  const requestedCountry = options.country ?? "all";
  const history = Array.isArray(options.history) ? options.history : [];

  if (!cleanedQuery || cleanedQuery.length < 3) {
    return {
      validQuery: false,
      activeCountry: normalizeCountryScope(requestedCountry),
      candidates: [],
      bestCandidate: null,
      isConfident: false,
      suggestions: [],
      reply:
        "Could you be a bit more specific? You can ask me about applications, scholarships, SOP, visas, documents, or living costs.",
    };
  }

  const activeCountry = resolveSearchCountry(cleanedQuery, requestedCountry, history);
  const { memoryContext } = buildHistoryContext(cleanedQuery, history);
  const entries = getFaqEntries(activeCountry);

  const rankedEntries = entries
    .map((entry) => ({
      entry,
      match: scoreEntry(cleanedQuery, entry, memoryContext),
    }))
    .sort((left, right) => right.match.score - left.match.score);

  const candidates = rankedEntries
    .filter(
      ({ match }) =>
        match.score > 0 || match.exactQuestionMatch || match.exactAnswerMatch,
    )
    .slice(0, 3)
    .map(({ entry, match }, index) => ({
      index,
      question: entry.question,
      answer: entry.answer,
      country: entry.countryName,
      href: entry.href,
      sourceLabel: `${entry.countryName} FAQ`,
      score: match.score,
      match,
    }));
  const bestCandidate = candidates[0] ?? null;
  const isConfident = isConfidentCandidate(bestCandidate);
  const suggestions = rankedEntries
    .filter(({ match }) => match.score > 0)
    .slice(0, 3)
    .map(({ entry }) => toSuggestion(entry));

  return {
    validQuery: true,
    activeCountry,
    candidates,
    bestCandidate,
    isConfident,
    suggestions,
  };
}

export function findFaqAnswer(query, options = {}) {
  const searchResult = retrieveFaqCandidates(query, options);

  if (!searchResult.validQuery) {
    return {
      found: false,
      activeCountry: searchResult.activeCountry,
      reply: searchResult.reply,
      suggestions: searchResult.suggestions,
    };
  }

  if (!searchResult.isConfident || !searchResult.bestCandidate) {
    const moneyFallback = getMoneyFallback(query, searchResult.activeCountry);

    if (moneyFallback) return moneyFallback;

    return {
      found: false,
      activeCountry: searchResult.activeCountry,
      reply:
        "I couldn't find a confident answer for that in our FAQ. Try rephrasing or picking a specific country — or book a 1:1 session with a mentor for a personalised answer.",
      suggestions: searchResult.suggestions,
    };
  }

  return {
    found: true,
    activeCountry: searchResult.activeCountry,
    reply: searchResult.bestCandidate.answer,
    country: searchResult.bestCandidate.country,
    matchedQuestion: searchResult.bestCandidate.question,
    sourceHref: searchResult.bestCandidate.href,
    sourceLabel: searchResult.bestCandidate.sourceLabel,
  };
}
