import { queryOptions } from "@tanstack/react-query";
import { organisation } from "@/content/organisation";
import { projects } from "@/content/projects";
import { news } from "@/content/news";
import type { ContentBlock, NewsArticle, Project } from "@/content/types";

// Single data-access layer. Replace these bodies with Lovable Cloud queries later; pages stay unchanged.
export const organisationQuery = () =>
  queryOptions({ queryKey: ["organisation"], queryFn: async () => organisation });

export const publishedProjectsQuery = () =>
  queryOptions({
    queryKey: ["projects", "published"],
    queryFn: async () => projects.filter((p) => p.publishStatus === "published"),
  });

export const publishedNewsQuery = () =>
  queryOptions({
    queryKey: ["news", "published"],
    queryFn: async (): Promise<NewsArticle[]> =>
      news.filter((article) => article.publishStatus === "published"),
  });

export const projectQuery = (slug: string) =>
  queryOptions({
    queryKey: ["projects", slug],
    queryFn: async (): Promise<Project | null> =>
      projects.find((p) => p.slug === slug && p.publishStatus === "published") ?? null,
  });

export const isVisible = (b: ContentBlock) => b.published && b.body.trim().length > 0;

export const statusLabel: Record<NonNullable<Project["status"]>, string> = {
  planned: "Planned",
  ongoing: "Ongoing",
  completed: "Completed",
};

export function formatDate(iso?: string) {
  if (!iso) return null;
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? null
    : d.toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
}
