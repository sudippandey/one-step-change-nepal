import { describe, expect, it } from "vitest";
import { isVisible } from "@/lib/content";

describe("content visibility", () => {
  it("hides unpublished sections even with text", () => {
    expect(isVisible({ published: false, title: "Mission", body: "Text" })).toBe(false);
  });
  it("hides published sections with no text", () => {
    expect(isVisible({ published: true, title: "Mission", body: "  " })).toBe(false);
  });
  it("shows published sections with text", () => {
    expect(isVisible({ published: true, title: "Mission", body: "Text" })).toBe(true);
  });
});
