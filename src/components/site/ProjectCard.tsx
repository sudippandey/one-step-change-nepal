import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import type { Project } from "@/content/types";
import { statusLabel } from "@/lib/content";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-card transition-shadow hover:shadow-lg">
      <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
        {project.coverImageUrl ? (
          <img
            src={project.coverImageUrl}
            alt=""
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex size-full items-center justify-center p-10">
            <p className="max-w-[12rem] text-center font-display text-lg font-semibold leading-snug text-primary/60">
              One Step for Change
            </p>
          </div>
        )}
        {project.status && (
          <span className="absolute left-3 top-3 rounded-full bg-surface/95 px-3 py-1 text-xs font-medium text-primary">
            {statusLabel[project.status]}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        {project.category && (
          <p className="text-xs font-semibold uppercase tracking-widest text-primary/70">
            {project.category}
          </p>
        )}
        <h3 className="mt-2 text-xl font-semibold text-primary">{project.title}</h3>
        {project.shortDescription && (
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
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
          className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-primary hover:gap-2.5 transition-all"
        >
          View details <ArrowRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}
