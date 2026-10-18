import { describe, expect, it } from "vitest";
import { skillDetails } from "@/lib/skill-details";

describe("Supplied skill proficiency", () => {
  it.each([
    ["sql", "Advanced"], ["powerbi", "Advanced"], ["ssrs", "Advanced"],
    ["dax", "Proficient"], ["powerquery", "Proficient"], ["service", "Proficient"],
    ["ssis", "Working knowledge"], ["excel", "Advanced"], ["python", "Working knowledge"],
  ] as const)("keeps %s at the supplied level", (id, level) => {
    expect(skillDetails[id].level).toBe(level);
  });
});