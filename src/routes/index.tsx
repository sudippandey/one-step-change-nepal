import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, MapPin } from "lucide-react";
import { organisationQuery, publishedProjectsQuery, isVisible } from "@/lib/content";
import { Section, SectionHeading, Eyebrow, ComingSoon } from "@/components/site/Section";
import { ProjectCard } from "@/components/site/ProjectCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "One Step for Change — NGO in Bhaktapur, Nepal" },
      {
        name: "description",
        content:
          "One Step for Change is a non-governmental organisation based in Sirutar, Bhaktapur, Nepal, established in 2019.",
      },
      { property: "og:title", content: "One Step for Change" },
      {
        property: "og:description",
        content: "A non-governmental organisation based in Sirutar, Bhaktapur, Nepal, since 2019.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) =>
    Promise.all([
      context.queryClient.ensureQueryData(organisationQuery()),
      context.queryClient.ensureQueryData(publishedProjectsQuery()),
    ]),
  component: Home,
});

function Home() {
  const { data: org } = useSuspenseQuery(organisationQuery());
  const { data: projects } = useSuspenseQuery(publishedProjectsQuery());
  const featured = (
    projects.some((p) => p.featured) ? projects.filter((p) => p.featured) : projects
  ).slice(0, 3);
  const showMV = isVisible(org.mission) || isVisible(org.vision);
  const showImpact = org.impactStats.published && org.impactStats.items.length > 0;

  return (
    <>
      {/* Hero */}
      <section className="bg-surface">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:py-20">
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-primary/65">
              One Step for Change
            </p>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-primary/70">
              {org.motto}
            </p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight text-primary sm:text-5xl">
              {org.heroHeadline}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {org.heroDescription}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/work"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                Discover our work <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/get-involved"
                className="inline-flex items-center rounded-md border border-primary/20 px-5 py-3 text-sm font-semibold text-primary hover:bg-secondary"
              >
                Get involved
              </Link>
            </div>
          </div>
          <div className="relative">
            <img
              src="/images/community-dialogue.png"
              alt="Illustrative photograph of community members in discussion; not a depiction of the organisation's activities"
              width={1536}
              height={1024}
              fetchPriority="high"
              className="aspect-[4/3] w-full rounded-lg object-cover shadow-card"
            />
            <p className="absolute right-3 top-3 rounded bg-surface/90 px-3 py-1 text-xs font-medium text-primary">
              Illustrative image
            </p>
            <div className="absolute -bottom-5 left-5 flex items-center gap-2 rounded-md bg-surface px-4 py-3 text-sm font-medium text-primary shadow-card">
              <MapPin className="size-4" /> {org.location}
            </div>
          </div>
        </div>
      </section>

      {/* About preview */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <SectionHeading eyebrow="About us" title="A community-centred approach to change" />
          <div>
            <p className="text-lg leading-relaxed text-foreground/80">
              {isVisible(org.whoWeAre)
                ? org.whoWeAre.body
                : `${org.name} is a non-governmental organisation established in ${org.established} and based in ${org.location}. More about our story, people and work will be shared here soon.`}
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-4 sm:max-w-md">
              <div className="rounded-lg border border-border bg-surface p-5">
                <dt className="text-xs uppercase tracking-widest text-muted-foreground">
                  Established
                </dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-primary">
                  {org.established}
                </dd>
              </div>
              <div className="rounded-lg border border-border bg-surface p-5">
                <dt className="text-xs uppercase tracking-widest text-muted-foreground">
                  Based in
                </dt>
                <dd className="mt-1 font-display text-lg font-semibold text-primary">Bhaktapur</dd>
              </div>
            </dl>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
            >
              Learn more about us <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </Section>

      {showMV && (
        <Section tone="white">
          <div className="grid gap-6 md:grid-cols-2">
            {[org.mission, org.vision].filter(isVisible).map((b) => (
              <div key={b.title} className="rounded-lg border border-border bg-secondary p-8">
                <Eyebrow>{b.title}</Eyebrow>
                <p className="mt-4 text-lg leading-relaxed text-foreground/85">{b.body}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Focus areas */}
      <Section tone="white">
        <SectionHeading
          eyebrow="Focus areas"
          title="Where we hope to contribute"
          intro="These are proposed areas of interest, not a list of active programmes."
        />
        <div className="mt-10">
          {org.focusAreas.published && org.focusAreas.items.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {org.focusAreas.items.map((f) => (
                <div key={f.title} className="rounded-lg border border-border bg-background p-6">
                  <h3 className="text-lg font-semibold text-primary">{f.title}</h3>
                  {f.description && (
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {f.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <ComingSoon title="Focus areas will be announced soon">
              We are preparing details of the areas we work in.
            </ComingSoon>
          )}
        </div>
      </Section>

      {org.coreValues.published && org.coreValues.items.length > 0 && (
        <Section tone="blue">
          <SectionHeading eyebrow="What guides us" title="Our core values" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {org.coreValues.items.map((value, index) => (
              <div
                key={value.title}
                className="flex items-start gap-4 rounded-lg border border-border bg-surface p-5"
              >
                <span className="font-display text-sm font-semibold text-primary/55">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-semibold text-primary">{value.title}</h3>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Featured projects */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Our projects" title="Featured projects" />
          {projects.length > 0 && (
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
            >
              All projects <ArrowRight className="size-4" />
            </Link>
          )}
        </div>
        <div className="mt-10">
          {featured.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          ) : (
            <ComingSoon title="Project information coming soon">
              Details of our projects will be published here.
            </ComingSoon>
          )}
        </div>
      </Section>

      {showImpact && (
        <Section tone="blue">
          <SectionHeading eyebrow="Impact" title="Our impact" />
          <dl className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {org.impactStats.items.map((s) => (
              <div key={s.label} className="rounded-lg bg-surface p-6 shadow-card">
                <dd className="font-display text-4xl font-semibold text-primary">{s.value}</dd>
                <dt className="mt-2 text-sm text-muted-foreground">{s.label}</dt>
              </div>
            ))}
          </dl>
        </Section>
      )}

      {/* Get involved CTA */}
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-16 sm:px-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold sm:text-4xl">Take one step with us</h2>
            <p className="mt-3 text-lg text-primary-foreground/80">
              Ways to support and get involved with our work will be shared soon.
            </p>
          </div>
          <Link
            to="/get-involved"
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-surface px-6 py-3 text-sm font-semibold text-primary hover:bg-secondary"
          >
            Get involved <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
