import type { Answers } from "@/lib/answers";
import type { Explanation } from "@/lib/explain/explanation";
import type { Outcome, Source } from "@/lib/rules/types";

export type SchemeResult = {
  schemeId: string;
  outcome: Outcome;
  explanation: Explanation;
  sources: Source[];
  stateTopUpPossible: boolean;
  /**
   * The `describe` string of every criterion this person failed — the plain-language
   * restatement of the rule the spec asks each card to carry, and for a near miss the
   * fact(s) that disqualified them.
   *
   * Deliberately the whole set, not `Determination.blocking`: `blocking` is only
   * `failedCriteria[0]`, so for a 58-year-old with no ration card it names the BPL list
   * and says nothing about his being two years short.
   */
  failedCriteria: string[];
  /** Set when the scheme details are a translation no fluent speaker has checked. */
  translationNote?: string;
};

export type PendingResults = {
  results: SchemeResult[];
  langCode: string;
};

/**
 * Passes one set of results from the questionnaire to the results page without
 * persisting it anywhere. This is a plain module-level variable, not a browser storage API:
 * it lives only in this JS module's memory for the lifetime of the tab, and Next.js
 * client-side navigation (Link/router.push, no full page reload) keeps that memory intact
 * between the two routes. A hard refresh or a fresh tab on /[lang]/results empties it, which
 * is the point — nothing here should outlive the one flow it was set for.
 *
 * `takePendingResults` clears the slot on read so a stale answer set can never leak into a
 * later, unrelated visit to the results page.
 */
let pending: PendingResults | null = null;

export function setPendingResults(value: PendingResults): void {
  pending = value;
}

export function takePendingResults(): PendingResults | null {
  const value = pending;
  pending = null;
  return value;
}

/** The answers behind the latest results, and which question was shown at each step. */
export type FinishedAnswers = {
  answers: Partial<Answers>;
  visited: number[];
};

/**
 * Lets Back on the results page open the last question with the answers still there. Kept in
 * memory only, for the same reason as the results. Not cleared on read, because React can
 * render a page twice. The questions page clears it whenever it begins empty.
 */
let finished: FinishedAnswers | null = null;

export function keepFinishedAnswers(value: FinishedAnswers | null): void {
  finished = value;
}

export function finishedAnswers(): FinishedAnswers | null {
  return finished;
}
