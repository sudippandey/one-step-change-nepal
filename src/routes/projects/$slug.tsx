import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft, CalendarDays, MapPin } from "lucide-react";
import { projectQuery, statusLabel, formatDate } from "@/lib/content";
import { Section, Eyebrow } from "@/components/site/Section";

const siteOrigin = "https://one-step-for-change.vercel.app";

export const Route = createFileRoute("/projects/$slug")({
  loader: async ({ context, params }) => {
    const project = await context.queryClient.ensureQueryData(projectQuery(params.slug));
    if (!project) throw notFound();
    return {
      title: project.title,
      description: project.shortDescription,
      cover: project.coverImageUrl,
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData)
      return {
        meta: [{ title: "Project — One Step for Change" }, { name: "robots", content: "noindex" }],
      };
    const desc =
      loaderData.description ?? `${loaderData.title} — a project by One Step for Change.`;
    const meta = [
      { title: `${loaderData.title} — One Step for Change` },
      { name: "description", content: desc },
      { property: "og:title", content: loaderData.title },
      { property: "og:description", content: desc },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ];
    if (loaderData.cover) {
      const imageUrl = new URL(loaderData.cover, siteOrigin).toString();
      meta.push(
        { property: "og:image", content: imageUrl },
        { name: "twitter:image", content: imageUrl },
      );
    }
    return { meta };
  },
  notFoundComponent: () => (
    <Section>
      <h1 className="text-3xl font-semibold text-primary">Project not found</h1>
      <p className="mt-3 text-muted-foreground">
        This project doesn't exist or hasn't been published yet.
      </p>
      <Link
        to="/projects"
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
      >
        <ArrowLeft className="size-4" /> Back to projects
      </Link>
    </Section>
  ),
  errorComponent: () => (
    <Section>
      <h1 className="text-2xl font-semibold text-primary">This project couldn't be loaded</h1>
    </Section>
  ),
  component: ProjectDetail,
});

function ListBlock({ title, items }: { title: string; items?: string[] | undefined }) {
  if (!items?.length) return null;
  return (
    <div>
      <h2 className="text-2xl font-semibold text-primary">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((i) => (
          <li key={i} className="flex gap-3 leading-relaxed">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" /> {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectDetail() {
  const { slug } = Route.useParams();
  const { data: p } = useSuspenseQuery(projectQuery(slug));
  if (!p) return null;
  const start = formatDate(p.startDate);
  const end = formatDate(p.endDate);
  const facts = [
    p.status && { label: "Status", value: statusLabel[p.status] },
    p.category && { label: "Category", value: p.category },
    p.location && { label: "Location", value: p.location },
    p.school && { label: "School", value: p.school },
    p.beneficiaries && {
      label: "Beneficiaries",
      value: `${p.beneficiaries.approximate ? "Approximately " : ""}${p.beneficiaries.count} ${p.beneficiaries.group}`,
    },
    p.frequency && { label: "Frequency", value: p.frequency },
    start && { label: "Start date", value: start },
    end && { label: "End date", value: end },
  ].filter((f): f is { label: string; value: string } => Boolean(f));

  return (
    <>
      <div className="border-b border-border bg-secondary">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary/80 hover:text-primary"
          >
            <ArrowLeft className="size-4" /> All projects
          </Link>
          {p.category && (
            <div className="mt-6">
              <Eyebrow>{p.category}</Eyebrow>
            </div>
          )}
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold text-primary sm:text-5xl">
            {p.title}
          </h1>
          {p.shortDescription && (
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{p.shortDescription}</p>
          )}
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {p.location && (
              <span className="flex items-center gap-1.5">
                <MapPin className="size-4" /> {p.location}
              </span>
            )}
            {start && (
              <span className="flex items-center gap-1.5">
                <CalendarDays className="size-4" /> {start}
                {end ? ` – ${end}` : ""}
              </span>
            )}
          </div>
        </div>
      </div>
      {p.coverImageUrl && (
        <div className="mx-auto max-w-7xl px-5 pt-12 sm:px-8">
          <img
            src={p.coverImageUrl}
            alt={p.title}
            fetchPriority="high"
            decoding="async"
            className="h-auto w-full rounded-lg"
          />
        </div>
      )}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.7fr_1fr]">
          <div className="space-y-12">
            {p.fullDescription && (
              <div>
                <h2 className="text-2xl font-semibold text-primary">About this project</h2>
                <p className="mt-4 whitespace-pre-line text-lg leading-relaxed text-foreground/85">
                  {p.fullDescription}
                </p>
              </div>
            )}
            <ListBlock title="Objectives" items={p.objectives} />
            <ListBlock title="Activities" items={p.activities} />
            <ListBlock title="Outcomes" items={p.outcomes} />
          </div>
          {facts.length > 0 && (
            <aside className="h-fit rounded-lg border border-border bg-surface p-6 shadow-card">
              <dl className="divide-y divide-border">
                {facts.map((f) => (
                  <div key={f.label} className="flex justify-between gap-4 py-3 text-sm">
                    <dt className="text-muted-foreground">{f.label}</dt>
                    <dd className="text-right font-medium text-primary">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          )}
        </div>
        {p.gallery && p.gallery.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-semibold text-primary">Photo gallery</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {p.gallery.map((g) => (
                <figure key={g.url}>
                  <img
                    src={g.url}
                    alt={g.caption ?? p.title}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full rounded-lg object-cover"
                  />
                  {g.caption && (
                    <figcaption className="mt-2 text-sm text-muted-foreground">
                      {g.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        )}
      </Section>
    </>
  );
}
