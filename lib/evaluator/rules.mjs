// Pure matching rules. Extracted verbatim from ProfileEvaluator.jsx (B6).
export function toFundLac(amount, currency, rates) {
  if (currency === "BDT") return amount / 100000;
  if (currency === "EUR") return (amount * rates.EUR) / 100000;
  if (currency === "PLN") return (amount * rates.PLN) / 100000;
  return 0;
}

export function formatLac(val) {
  return Math.round(val * 10) / 10;
}

export function effectiveFundLac(country, p) {
  let mult = 1;
  if (p.hasSpouse) mult += 1;
  if (p.hasChild) mult += 0.5;
  return Math.round(country.minFundLac * mult * 10) / 10;
}

export function isEligible(country, p) {
  if (p.cgpa > 0 && p.cgpa < country.minCgpa && !country.cgpaFlexible)
    return false;
  if (p.ielts > 0 && p.ielts < country.minIelts) return false;
  if (p.budget > 0 && p.budget < effectiveFundLac(country, p)) return false;
  if (p.hasSpouse && !country.spouseAllowed) return false;
  if (p.hasChild && !country.childAllowed) return false;
  if (!p.canTravelIndia && !country.visaCities.includes("Dhaka")) return false;
  return true;
}

export function evaluate(country, p) {
  let score = 100;
  const pros = [];
  const cons = [];
  let budgetStatus = null;

  if (p.cgpa > 0 && p.cgpa < country.minCgpa && country.cgpaFlexible) {
    score -= 15;
    cons.push(
      `CGPA ${country.minCgpa}+ preferred (flexible admission possible)`,
    );
  }

  const reqFund = effectiveFundLac(country, p);
  if (p.budget > 0) {
    const diff = p.budget - reqFund;
    if (diff >= 0) {
      budgetStatus = "ok";
      score += 5;
    } else if (diff >= -(reqFund * 0.25)) {
      budgetStatus = "tight";
      score -= 20;
    } else {
      budgetStatus = "low";
      score -= 40;
    }
  }

  const dhakaVisa = country.visaCities.includes("Dhaka");
  if (!dhakaVisa) {
    cons.push(`Visa submit in ${country.visaCities[0]}`);
    score -= 10;
  }

  if (p.hasSpouse && country.spouseAllowed)
    pros.push("Spouse dependent allowed");
  if (p.hasChild && country.childAllowed) pros.push("Child dependent allowed");

  if (p.wantScholarship && country.hasScholarship) {
    const cgpaOk =
      !country.scholarshipCgpa || p.cgpa >= country.scholarshipCgpa;
    const pubsOk =
      !country.scholarshipPubs || p.publications >= country.scholarshipPubs;
    const workOk =
      !country.scholarshipWorkExp || p.workExp >= country.scholarshipWorkExp;
    const ieltsOk =
      !country.scholarshipMinIelts ||
      p.ielts <= 0 ||
      p.ielts >= country.scholarshipMinIelts;
    if (cgpaOk && pubsOk && workOk && ieltsOk && p.cgpa > 0) {
      score += 15;
      pros.push(`Scholarship: ${country.scholarships.join(", ")}`);
    } else {
      const need = [];
      if (!cgpaOk) need.push(`${country.scholarshipCgpa}+ CGPA`);
      if (!pubsOk) need.push(`${country.scholarshipPubs}+ pub`);
      if (!workOk) need.push(`${country.scholarshipWorkExp}yr exp`);
      if (!ieltsOk) need.push(`IELTS ${country.scholarshipMinIelts}+`);
      cons.push(`Scholarship needs: ${need.join(", ")}`);
    }
  } else if (p.wantScholarship && country.dsuForAll) {
    pros.push("DSU scholarship for all students");
    score += 10;
  }

  let matchLevel = "possible";
  if (score >= 110) matchLevel = "strong";
  else if (score >= 90) matchLevel = "good";

  return { score, matchLevel, pros, cons, budgetStatus, reqFund };
}

export function isEligibleBachelor(country, p) {
  if (p.combinedPct > 0 && p.combinedPct < country.minPct) return false;
  if (p.ielts > 0 && p.ielts < country.minIelts) return false;
  if (p.budget > 0 && p.budget < effectiveFundLac(country, p)) return false;
  if (p.hasSpouse && !country.spouseAllowed) return false;
  if (p.hasChild && !country.childAllowed) return false;
  if (!p.canTravelIndia && !country.visaCities.includes("Dhaka")) return false;
  return true;
}

export function evaluateBachelor(country, p) {
  let score = 100;
  const pros = [];
  const cons = [];
  let budgetStatus = null;

  const reqFund = effectiveFundLac(country, p);
  if (p.budget > 0) {
    const diff = p.budget - reqFund;
    if (diff >= 0) {
      budgetStatus = "ok";
      score += 5;
    } else if (diff >= -(reqFund * 0.25)) {
      budgetStatus = "tight";
      score -= 20;
    } else {
      budgetStatus = "low";
      score -= 40;
    }
  }

  const dhakaVisa = country.visaCities.includes("Dhaka");
  if (!dhakaVisa) {
    cons.push(`Visa submit in ${country.visaCities[0]}`);
    score -= 10;
  }

  if (p.hasSpouse && country.spouseAllowed)
    pros.push("Spouse dependent allowed");
  if (p.hasChild && country.childAllowed) pros.push("Child dependent allowed");
  if (country.entranceExam)
    cons.push(`Entrance exam required: ${country.entranceExam}`);

  if (country.hasScholarship) {
    if (country.scholarshipForAll) {
      pros.push(`Scholarship: ${country.scholarshipName} (all students)`);
      score += 10;
    } else {
      const pctOk =
        !country.scholarshipMinPct ||
        p.combinedPct <= 0 ||
        p.combinedPct >= country.scholarshipMinPct;
      const ieltsOk =
        !country.scholarshipMinIelts ||
        p.ielts <= 0 ||
        p.ielts >= country.scholarshipMinIelts;
      if (pctOk && ieltsOk) {
        pros.push(`Scholarship: ${country.scholarshipName}`);
        score += 15;
      } else {
        const need = [];
        if (!pctOk) need.push(`${country.scholarshipMinPct}% combined`);
        if (!ieltsOk) need.push(`IELTS ${country.scholarshipMinIelts}+`);
        cons.push(`${country.scholarshipName} needs: ${need.join(", ")}`);
      }
    }
  }

  let matchLevel = "possible";
  if (score >= 110) matchLevel = "strong";
  else if (score >= 90) matchLevel = "good";

  return { score, matchLevel, pros, cons, budgetStatus, reqFund };
}
