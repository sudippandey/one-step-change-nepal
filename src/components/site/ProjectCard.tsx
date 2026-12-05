import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Project } from "@/content/types";
import { statusLabel } from "@/lib/content";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-secondary">
        {project.coverImageUrl ? (
          <img
            src={project.coverImageUrl}
            alt=""
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex size-full items-center justify-center p-10">
            <p className="max-w-[12rem] text-center font-display text-lg font-medium leading-snug text-primary/60">
              One Step for Change
            </p>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <div className="flex flex-wrap items-center gap-2">
          {project.category && (
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
              {project.category}
            </span>
          )}
          {project.status && (
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
              {statusLabel[project.status]}
            </span>
          )}
        </div>
        <h3 className="mt-4 text-2xl font-medium tracking-[-0.025em] text-foreground">
          {project.title}
        </h3>
        {project.shortDescription && (
          <p className="mt-3 line-clamp-3 leading-relaxed text-muted-foreground">
            {project.shortDescription}
          </p>
        )}
        {project.location && (
          <p className="mt-4 flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="size-4 shrink-0" /> {project.location}
          </p>
        )}
        <Link
          to="/projects/$slug"
          params={{ slug: project.slug }}
          className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary hover:underline"
        >
          View details <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}
