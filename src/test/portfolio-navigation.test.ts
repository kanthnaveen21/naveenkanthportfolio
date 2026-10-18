import { describe, expect, it } from "vitest";
import { portfolioSections } from "@/lib/portfolio-navigation";

describe("Continuous portfolio navigation", () => {
  it("follows the requested section order with no separate Works section", () => {
    expect(portfolioSections.map(section => section.id)).toEqual([
      "home", "skills", "about", "experience", "projects", "contact",
    ]);
  });
});