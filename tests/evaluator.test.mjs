// Pins the Profile Evaluator matching rules (B6). These values were generated
// from the code as it stood in ProfileEvaluator.jsx before the logic moved to
// lib/evaluator/ — any diff means the rules changed behaviour.
import test from "node:test";
import assert from "node:assert/strict";
import {
  toFundLac,
  formatLac,
  effectiveFundLac,
  isEligible,
  evaluate,
  isEligibleBachelor,
  evaluateBachelor,
} from "../lib/evaluator/rules.mjs";
import { COUNTRIES, BACHELOR_COUNTRIES } from "../lib/evaluator/countries.mjs";

// The UI's pre-fetch default rates; tests are deterministic on these.
const RATES = { EUR: 125, PLN: 28, NOK: 11 };
const compute = (list) =>
  list.map((c) => ({
    ...c,
    minFundLac: formatLac(toFundLac(c.fundAmount, c.fundCurrency, RATES)),
  }));
const M = compute(COUNTRIES);
const B = compute(BACHELOR_COUNTRIES);

const run = (p) =>
  M.filter((c) => isEligible(c, p))
    .map((c) => ({ id: c.id, ...evaluate(c, p) }))
    .sort((a, b) => b.score - a.score)
    .map((r) => [r.id, r.score, r.matchLevel, r.budgetStatus, r.reqFund]);

const runB = (p) =>
  B.filter((c) => isEligibleBachelor(c, p))
    .map((c) => ({ id: c.id, ...evaluateBachelor(c, p) }))
    .sort((a, b) => b.score - a.score)
    .map((r) => [r.id, r.score, r.matchLevel, r.budgetStatus, r.reqFund]);

const masters = (over) => ({
  cgpa: 0,
  ielts: 0,
  budget: 0,
  publications: 0,
  workExp: 0,
  hasSpouse: false,
  hasChild: false,
  wantScholarship: false,
  canTravelIndia: false,
  ...over,
});
const bachelor = (over) => ({
  combinedPct: 0,
  ielts: 0,
  budget: 0,
  hasSpouse: false,
  hasChild: false,
  canTravelIndia: false,
  ...over,
});

test("CGPA 3.2 / no IELTS / 15 lac — third-country OFF", () => {
  assert.deepEqual(run(masters({ cgpa: 3.2, budget: 15 })), [
    ["hungary", 105, "good", "ok", 15],
    ["germany", 105, "good", "ok", 15],
  ]);
});

test("CGPA 3.2 / no IELTS / 15 lac — third-country ON adds 3 countries", () => {
  const on = run(masters({ cgpa: 3.2, budget: 15, canTravelIndia: true }));
  assert.deepEqual(on, [
    ["hungary", 105, "good", "ok", 15],
    ["germany", 105, "good", "ok", 15],
    ["poland", 95, "good", "ok", 3.1],
    ["lithuania", 95, "good", "ok", 12.5],
    ["finland", 95, "good", "ok", 15],
  ]);
  assert.equal(on.length - run(masters({ cgpa: 3.2, budget: 15 })).length, 3);
});

test("strong profile with scholarship (+15) reaches Strong >=110", () => {
  assert.deepEqual(
    run(
      masters({
        cgpa: 3.8,
        ielts: 7.0,
        budget: 40,
        publications: 1,
        workExp: 2,
        wantScholarship: true,
        canTravelIndia: true,
      }),
    ),
    [
      ["france", 120, "strong", "ok", 18.8],
      ["italy", 120, "strong", "ok", 16.3],
      ["belgium", 120, "strong", "ok", 17.5],
      ["spain", 120, "strong", "ok", 17.5],
      ["hungary", 120, "strong", "ok", 15],
      ["germany", 120, "strong", "ok", 15],
      ["sweden", 120, "strong", "ok", 16],
      ["norway", 105, "good", "ok", 22.2],
      ["netherlands", 105, "good", "ok", 20],
      ["denmark", 105, "good", "ok", 16],
      ["estonia", 95, "good", "ok", 17.5],
      ["austria", 95, "good", "ok", 25],
      ["poland", 95, "good", "ok", 3.1],
      ["lithuania", 95, "good", "ok", 12.5],
      ["finland", 95, "good", "ok", 15],
    ],
  );
});

test("good profile 3.1 / 6.0 / 20 lac", () => {
  assert.deepEqual(run(masters({ cgpa: 3.1, ielts: 6.0, budget: 20 })), [
    ["france", 105, "good", "ok", 18.8],
    ["italy", 105, "good", "ok", 16.3],
    ["spain", 105, "good", "ok", 17.5],
    ["hungary", 105, "good", "ok", 15],
    ["germany", 105, "good", "ok", 15],
    ["netherlands", 105, "good", "ok", 20],
    ["sweden", 105, "good", "ok", 16],
    ["denmark", 105, "good", "ok", 16],
  ]);
});

test("flexible-CGPA shortfall (-15) and non-Dhaka visa (-10)", () => {
  assert.deepEqual(
    run(masters({ cgpa: 2.8, ielts: 6.0, budget: 30, canTravelIndia: true })),
    [
      ["italy", 90, "good", "ok", 16.3], // 100 +5 budget -15 flexible
      ["hungary", 90, "good", "ok", 15],
      ["lithuania", 80, "possible", "ok", 12.5], // + -10 India visa
    ],
  );
});

test("IELTS 0 skips the minimum-IELTS check", () => {
  const ids = run(masters({ cgpa: 3.6, budget: 25 })).map((r) => r[0]);
  assert.ok(ids.includes("belgium")); // minIelts 6.5 would otherwise block
  assert.ok(ids.includes("norway"));
  assert.equal(ids.length, 10);
});

test("spouse multiplies required fund x2; child adds x0.5 more", () => {
  const spouse = run(
    masters({
      cgpa: 3.5,
      ielts: 6.5,
      budget: 60,
      hasSpouse: true,
      canTravelIndia: true,
    }),
  );
  assert.deepEqual(
    spouse.map((r) => [r[0], r[4]]),
    [
      ["belgium", 35],
      ["spain", 35],
      ["norway", 44.4],
      ["netherlands", 40],
      ["sweden", 32],
      ["estonia", 35],
      ["austria", 50],
      ["lithuania", 25],
    ],
  );
  const family = run(
    masters({
      cgpa: 3.5,
      ielts: 6.5,
      budget: 60,
      hasSpouse: true,
      hasChild: true,
      canTravelIndia: true,
    }),
  );
  assert.deepEqual(
    family.map((r) => [r[0], r[4]]),
    [
      ["spain", 43.8],
      ["norway", 55.5],
      ["netherlands", 50],
      ["sweden", 40],
      ["estonia", 43.8],
      ["lithuania", 31.3],
    ],
  );
});

test("budget branches in evaluate(): ok +5, tight -20, low -40", () => {
  // These branches are unreachable through isEligible (it filters under-budget
  // profiles first) but are pinned directly so the scoring table can't drift.
  const hungary = M.find((c) => c.id === "hungary"); // minFundLac 15
  const ok = evaluate(hungary, masters({ cgpa: 3.2, budget: 15 }));
  assert.equal(ok.score, 105);
  assert.equal(ok.budgetStatus, "ok");
  const tight = evaluate(hungary, masters({ cgpa: 3.2, budget: 12 })); // 20% short
  assert.equal(tight.score, 80);
  assert.equal(tight.budgetStatus, "tight");
  assert.equal(tight.matchLevel, "possible");
  const low = evaluate(hungary, masters({ cgpa: 3.2, budget: 10 })); // >25% short
  assert.equal(low.score, 60);
  assert.equal(low.budgetStatus, "low");
});

test("scholarship gate: unmet requirements add a cons line, no +15", () => {
  const france = M.find((c) => c.id === "france");
  const r = evaluate(
    france,
    masters({ cgpa: 3.2, ielts: 6.0, budget: 25, wantScholarship: true }),
  );
  assert.equal(r.score, 105); // +5 budget only
  assert.ok(r.cons.some((c) => c.startsWith("Scholarship needs:")));
});

test("bachelor 85% / 6.5 / 25 lac", () => {
  assert.deepEqual(
    runB(bachelor({ combinedPct: 85, ielts: 6.5, budget: 25 })),
    [
      ["hungary", 120, "strong", "ok", 15],
      ["italy", 115, "strong", "ok", 16.3],
      ["belgium", 105, "good", "ok", 17.5],
      ["netherlands", 105, "good", "ok", 20],
      ["sweden", 105, "good", "ok", 16],
    ],
  );
});

test("bachelor low profile 62% / no IELTS / 14 lac via third country", () => {
  assert.deepEqual(
    runB(bachelor({ combinedPct: 62, budget: 14, canTravelIndia: true })),
    [["lithuania", 95, "good", "ok", 12.5]],
  );
});

test("bachelor with spouse and child", () => {
  assert.deepEqual(
    runB(
      bachelor({
        combinedPct: 85,
        ielts: 6.5,
        budget: 60,
        hasSpouse: true,
        hasChild: true,
        canTravelIndia: true,
      }),
    ),
    [
      ["netherlands", 105, "good", "ok", 50],
      ["sweden", 105, "good", "ok", 40],
      ["estonia", 95, "good", "ok", 43.8],
      ["lithuania", 95, "good", "ok", 31.3],
    ],
  );
});

test("fund conversion helpers", () => {
  assert.equal(formatLac(toFundLac(12000, "EUR", RATES)), 15);
  assert.equal(formatLac(toFundLac(10912, "PLN", RATES)), 3.1);
  assert.equal(formatLac(toFundLac(2215000, "BDT", RATES)), 22.2);
  assert.equal(toFundLac(100, "USD", RATES), 0);
  const est = M.find((c) => c.id === "estonia");
  assert.equal(
    effectiveFundLac(est, { hasSpouse: true, hasChild: true }),
    43.8,
  );
});
