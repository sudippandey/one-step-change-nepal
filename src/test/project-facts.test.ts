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
    expect(await client.fetchQuery(projectQuery("sweater-and-stationery-distribution"))).toBe(project);
    expect(project?.status).toBe("completed");
  });
});