import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SkillsSection } from "@/components/skills-section";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("Skills interactions", () => {
  it("never opens a popup when any skill is hovered or clicked", () => {
    render(<SkillsSection />);
    for (const card of screen.getAllByRole("article")) {
      fireEvent.pointerEnter(card, { pointerType: "mouse" });
      fireEvent.click(card);
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    }
  });

  it("continues automatically scrolling every 2.5 seconds", () => {
    vi.useFakeTimers();
    const { container } = render(<SkillsSection />);
    const row = container.querySelector("#skills > div");
    if (!(row instanceof HTMLElement)) throw new Error("Skills row missing");
    Object.defineProperty(row, "clientWidth", { value: 800 });
    Object.defineProperty(row, "scrollWidth", { value: 2600 });
    const card = row.firstElementChild;
    if (!(card instanceof HTMLElement)) throw new Error("Skill card missing");
    Object.defineProperty(card, "offsetWidth", { value: 256 });
    const scrollBy = vi.fn();
    row.scrollBy = scrollBy;
    vi.advanceTimersByTime(2500);
    expect(scrollBy).toHaveBeenCalledWith({ left: 272, behavior: "smooth" });
  });
});