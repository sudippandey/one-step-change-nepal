import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { projects } from "@/content/projects";

describe("project image hosting", () => {
  for (const project of projects) {
    it(`${project.slug} references existing local files or absolute hosted images`, () => {
      const urls = [project.coverImageUrl, ...(project.gallery ?? []).map((image) => image.url)];
      expect(urls.length).toBeGreaterThan(0);
      for (const url of urls) {
        expect(url).toBeTruthy();
        if (!url) continue;
        if (url.startsWith("https://")) {
          expect(new URL(url).pathname).toMatch(/^\/__l5e\/assets-v1\//);
        } else {
          expect(existsSync(`public${url}`)).toBe(true);
        }
      }
    });
  }
});