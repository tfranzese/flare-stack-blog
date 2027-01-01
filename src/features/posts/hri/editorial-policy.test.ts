import { describe, expect, it } from "vitest";
import { editorialDecision, hriScore } from "./editorial-policy";
const verified = { score: 95, historyComplete: true, verified: true, match: "new", materialUpdateVerified: false } as const;
describe("HRI editorial gate", () => {
  it("never creates a new article for an existing event", () => {
    expect(editorialDecision({ ...verified, match: "same-event" })).toBe("MERGE_SOURCE");
    expect(editorialDecision({ ...verified, match: "same-event", materialUpdateVerified: true })).toBe("UPDATE_CANDIDATE");
  });
  it("blocks exact repeats regardless of HRI", () => expect(editorialDecision({ ...verified, match: "exact" })).toBe("DUPLICATE"));
  it("fails closed when history is incomplete", () => expect(editorialDecision({ ...verified, historyComplete: false })).toBe("REVIEW"));
  it("fails closed on missing evidence", () => expect(editorialDecision({ ...verified, verified: false })).toBe("REVIEW"));
  it("does not treat ambiguous matches as new", () => expect(editorialDecision({ ...verified, match: "ambiguous" })).toBe("REVIEW"));
  it("rejects prohibited content", () => expect(editorialDecision({ ...verified, prohibited: true })).toBe("REJECT"));
  it("weights all dimensions and applies penalties", () => {
    expect(hriScore({ strategic: 100, corporate: 100, defensive: 100, evidence: 100, freshness: 100, authority: 100, urgency: 100, executive: 100, originality: 100, brazil: 100 }, 12)).toBe(88);
  });
});
