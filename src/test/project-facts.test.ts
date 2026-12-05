import { describe, expect, it } from "vitest";
import { QueryClient } from "@tanstack/react-query";
import { projectQuery, publishedProjectsQuery } from "@/lib/content";
import { projects } from "@/content/projects";

const project = projects.find((item) => item.slug === "sweater-and-stationery-distribution");

describe("verified distribution program facts", () => {
  it("records Lalit Kalyan Basic School", () => {
    expect(project?.school).toBe("Lalit Kalyan Basic School");
  });
  it("records the supplied location", () => {
    expect(project?.location).toBe("Bholdhoka-9, Lalitpur, Nepal");
  });
  it("keeps the 50-student count approximate", () => {
    expect(project?.beneficiaries).toEqual({ approximate: true, count: 50, group: "students" });
  });
  it("records annual distribution across multiple locations", () => {
    expect(project?.frequency).toBe("Annually in multiple locations");
  });
  it("records the confirmed focus area", () => {
    expect(project?.category).toBe("Education & Child Welfare");
  });
  it("makes the completed project available through the public queries", async () => {
    const client = new QueryClient();
    expect(await client.fetchQuery(publishedProjectsQuery())).toContain(project);
    expect(await client.fetchQuery(projectQuery("sweater-and-stationery-distribution"))).toBe(
      project,
    );
    expect(project?.status).toBe("completed");
  });
});
describe("verified women skill-development training facts", () => {
  const beauty = projects.find((p) => p.slug === "beauty-parlour-training");
  const cleaner = projects.find((p) => p.slug === "harpic-and-phenyl-making-training");
  it("records exactly 30 women in beauty parlour training", () => {
    expect(beauty?.beneficiaries).toEqual({ approximate: false, count: 30, group: "women" });
  });
  it("does not invent a participant count for cleaner-making training", () => {
    expect(cleaner?.beneficiaries).toBeUndefined();
  });
});
