// Deterministic editorial policy. A candidate decision is NOT publication authorization.
export const HRI_WEIGHTS = {
  strategic: 25, corporate: 15, defensive: 12, evidence: 12,
  freshness: 10, authority: 8, urgency: 6, executive: 5,
  originality: 4, brazil: 3,
} as const;
type Scores = Record<keyof typeof HRI_WEIGHTS, number>;
export function hriScore(scores: Scores, penalties = 0): number {
  if (!Number.isFinite(penalties) || penalties < 0) throw new Error("Invalid penalties");
  let score = 0;
  for (const key of Object.keys(HRI_WEIGHTS) as Array<keyof Scores>) {
    const value = scores[key];
    if (!Number.isFinite(value) || value < 0 || value > 100) throw new Error("Invalid HRI dimension");
    score += value * HRI_WEIGHTS[key] / 100;
  }
  return Math.max(0, Math.min(100, score - penalties));
}
export type EventMatch = "new" | "exact" | "same-event" | "ambiguous" | "related";
export function editorialDecision(input: {
  score: number; historyComplete: boolean; verified: boolean;
  match: EventMatch; materialUpdateVerified: boolean; prohibited?: boolean;
}) {
  if (!Number.isFinite(input.score) || input.score < 0 || input.score > 100) return "REVIEW";
  if (input.prohibited) return "REJECT";
  if (!input.historyComplete || input.match === "ambiguous") return "REVIEW";
  if (input.match === "exact") return "DUPLICATE";
  if (!input.verified) return "REVIEW";
  if (input.match === "same-event") return input.materialUpdateVerified ? "UPDATE_CANDIDATE" : "MERGE_SOURCE";
  if (input.score >= 70) return "CREATE_CANDIDATE";
  if (input.score >= 60) return "REVIEW";
  if (input.score >= 45) return "MONITOR";
  return "DISCARD";
}
