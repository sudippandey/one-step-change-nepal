import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, Sprout } from "lucide-react";
import { organisationQuery } from "@/lib/content";
import { PageHeader, Section, SectionHeading } from "@/components/site/Section";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Our Work — One Step for Change" },
      {
        name: "description",
        content: "Explore the provisional areas of interest for One Step for Change in Nepal.",
      },
      { property: "og:title", content: "Our Work — One Step for Change" },
      {
        property: "og:description",
        content: "Our proposed areas of interest, to be shaped with communities.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(organisationQuery()),
  component: Work,
});

function Work() {
  const { data: organisation } = useSuspenseQuery(organisationQuery());
  const areas = organisation.focusAreas.published ? organisation.focusAreas.items : [];

  return (
    <>
      <PageHeader
        eyebrow="Our work"
        title="A better future is built together."
        intro="We believe lasting progress grows from local ideas, shared responsibility and opportunities for people to shape their own development."
      />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            eyebrow="Our approach"
            title="Start by listening. Move forward together."
          />
          <div className="space-y-5 text-lg leading-relaxed text-foreground/80">
            <p>
              We want to work alongside individuals and communities: understanding shared
              challenges, supporting local initiatives and making room for people to participate in
              their own development.
            </p>
            <p>
              As our work takes shape, this page will grow to include confirmed programmes and the
              communities involved. No active programmes are being presented here at this time.
            </p>
          </div>
        </div>
      </Section>
      <Section tone="white">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeading
            eyebrow="Possible areas of interest"
            title="Where we hope to contribute"
          />
          {organisation.focusAreas.provisional && (
            <span className="rounded-full border border-primary/20 bg-secondary px-3 py-1.5 text-xs font-semibold text-primary">
              Provisional
            </span>
          )}
        </div>
        {areas.length ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {areas.map((area, index) => (
              <article
                key={area.title}
                className="flex gap-5 rounded-lg border border-border bg-background p-6 sm:p-8"
              >
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <Sprout aria-hidden="true" className="size-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary/60">
                    Area {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-primary">{area.title}</h3>
                  {area.description && (
                    <p className="mt-2 leading-relaxed text-muted-foreground">{area.description}</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-lg border border-dashed border-primary/25 p-8 text-center text-muted-foreground">
            Areas of work will be shared here when confirmed.
          </div>
        )}
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          These categories are provisional ideas and do not represent active programmes or completed
          projects. They may change as the organisation and communities define priorities together.
        </p>
      </Section>
      <Section>
        <div className="dot-grid flex flex-col items-start justify-between gap-6 rounded-2xl bg-primary p-8 text-primary-foreground sm:p-10 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-semibold sm:text-3xl">
              See what we&apos;re building toward
            </h2>
            <p className="mt-3 max-w-xl leading-relaxed text-primary-foreground/75">
              Project information will be published here as details become available.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-surface px-6 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-secondary"
          >
            Explore projects <ArrowRight className="size-4" />
          </Link>
        </div>
      </Section>
    </>
  );
}
