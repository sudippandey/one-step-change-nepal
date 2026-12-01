import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { publishedProjectsQuery } from "@/lib/content";
import { PageHeader, Section, ComingSoon } from "@/components/site/Section";
import { ProjectCard } from "@/components/site/ProjectCard";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Our Projects — One Step for Change" },
      { name: "description", content: "Projects by One Step for Change in Nepal." },
      { property: "og:title", content: "Our Projects — One Step for Change" },
      { property: "og:description", content: "Projects by One Step for Change in Nepal." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(publishedProjectsQuery()),
  component: Projects,
});

function Projects() {
  const { data: projects } = useSuspenseQuery(publishedProjectsQuery());
  return (
    <>
      <PageHeader eyebrow="Our projects" title="Our work in the community" />
      <Section>
        {projects.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        ) : (
          <ComingSoon title="Project information coming soon">
            Details of our projects will be published here.
          </ComingSoon>
        )}
      </Section>
    </>
  );
}
