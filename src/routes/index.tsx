import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, ArrowUpRight, Eye, MapPin, Rocket } from "lucide-react";
import { organisationQuery, publishedProjectsQuery, isVisible } from "@/lib/content";
import { Section, SectionHeading, ComingSoon } from "@/components/site/Section";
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
    projects.some((project) => project.featured)
      ? projects.filter((project) => project.featured)
      : projects
  ).slice(0, 3);
  const missionAndVision = [org.vision, org.mission].filter(isVisible);
  const values = org.coreValues.published ? org.coreValues.items : [];
  const focusAreas = org.focusAreas.published ? org.focusAreas.items : [];
  const showImpact = org.impactStats.published && org.impactStats.items.length > 0;
  const heroAccent = "One Step.";
  const heroMain = org.heroHeadline.endsWith(heroAccent)
    ? org.heroHeadline.slice(0, -heroAccent.length).trim()
    : org.heroHeadline;

  return (
    <>
      <section className="overflow-hidden bg-background">
        <div className="mx-auto grid max-w-[1440px] items-stretch gap-12 px-5 py-10 sm:px-8 sm:py-14 lg:min-h-[calc(100svh-6rem)] lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-16">
          <div className="flex flex-col justify-center">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-primary">
              <MapPin className="size-3.5" aria-hidden="true" /> Sirutar, Bhaktapur
            </p>
            <p className="mt-8 max-w-xl text-xl leading-relaxed text-foreground/75 sm:text-2xl">
              {org.heroDescription}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/get-involved"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-navy-deep"
              >
                Join Our Mission <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                to="/work"
                className="inline-flex items-center rounded-full border border-primary/25 px-6 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-secondary"
              >
                Discover Our Work
              </Link>
            </div>
            <h1 className="mt-12 text-[clamp(3.5rem,7vw,7rem)] font-normal leading-[0.94] tracking-[-0.06em] text-foreground lg:mt-16">
              {heroMain}
              {org.heroHeadline.endsWith(heroAccent) && (
                <em className="mt-2 block font-medium text-primary">{heroAccent}</em>
              )}
            </h1>
          </div>
          <div className="relative min-h-[24rem] lg:min-h-[38rem]">
            <img
              src="/images/community-dialogue.png"
              alt="Illustrative photograph of community members in discussion; not a depiction of the organisation's activities"
              width={1376}
              height={768}
              fetchPriority="high"
              className="absolute inset-0 size-full rounded-2xl object-cover"
            />
            <p className="absolute right-4 top-4 rounded-full bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-primary backdrop-blur-sm">
              Illustrative image
            </p>
          </div>
        </div>
      </section>

      <Section className="border-t border-border/70">
        <div className="grid gap-8 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
          <div>
            <h2 className="text-3xl font-medium tracking-[-0.035em] text-foreground sm:text-4xl">
              Who We Are
            </h2>
            <div className="mt-5 h-0.5 w-16 bg-primary" />
          </div>
          <div>
            <p className="text-2xl leading-[1.45] tracking-[-0.02em] text-foreground sm:text-3xl lg:text-4xl">
              {isVisible(org.whoWeAre) ? org.whoWeAre.body : org.philosophy}
            </p>
            <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
              <p className="italic">{org.motto}</p>
              <p className="shrink-0 font-medium text-primary">Established {org.established}</p>
            </div>
          </div>
        </div>
      </Section>

      {missionAndVision.length > 0 && (
        <section className="bg-primary text-primary-foreground">
          <div className="mx-auto grid max-w-[1440px] md:grid-cols-2">
            {missionAndVision.map((block, index) => {
              const Icon = block.title === "Our Vision" ? Eye : Rocket;
              return (
                <article
                  key={block.title}
                  className={`px-5 py-14 sm:px-10 sm:py-20 lg:px-16 lg:py-24 ${
                    index > 0
                      ? "border-t border-primary-foreground/15 md:border-l md:border-t-0"
                      : ""
                  }`}
                >
                  <div className="flex size-14 items-center justify-center rounded-full bg-primary-foreground/10">
                    <Icon className="size-6" aria-hidden="true" />
                  </div>
                  <h2 className="mt-8 text-4xl font-medium tracking-[-0.04em] sm:text-5xl">
                    {block.title}
                  </h2>
                  <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/65">
                    {block.body}
                  </p>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {values.length > 0 && (
        <Section tone="white">
          <SectionHeading
            eyebrow="What guides us"
            title="Core Principles"
            intro="The values that guide our organisational approach and community interactions."
          />
          <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => (
              <article key={value.title} className="border-t border-border pt-6">
                <span className="text-xs font-semibold tracking-[0.16em] text-primary/45">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-2xl font-medium tracking-[-0.025em] text-foreground">
                  {value.title}
                </h3>
                {value.description && (
                  <p className="mt-3 leading-relaxed text-muted-foreground">{value.description}</p>
                )}
              </article>
            ))}
          </div>
        </Section>
      )}

      <Section>
        <SectionHeading
          eyebrow="Our focus"
          title="Focus Areas"
          intro="These are proposed areas of interest, not a list of active programmes."
        />
        <div className="mt-14">
          {focusAreas.length > 0 ? (
            <div className="border-t border-border">
              {focusAreas.map((area, index) => (
                <Link
                  key={area.title}
                  to="/work"
                  className="group grid gap-4 border-b border-border py-7 sm:grid-cols-[3rem_1fr_auto] sm:items-center sm:py-9"
                >
                  <span className="text-sm font-medium tracking-[0.14em] text-primary/40">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-3xl font-medium tracking-[-0.035em] text-foreground sm:text-4xl">
                      {area.title}
                    </h3>
                    {area.description && (
                      <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
                        {area.description}
                      </p>
                    )}
                  </div>
                  <span className="flex size-11 items-center justify-center rounded-full border border-primary/20 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowUpRight className="size-5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <ComingSoon title="Focus areas will be announced soon">
              We are preparing details of the areas we work in.
            </ComingSoon>
          )}
          {org.focusAreas.provisional && (
            <p className="mt-6 text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
              * Provisional focus areas, to be shaped with communities
            </p>
          )}
        </div>
      </Section>

      <Section tone="white">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeading eyebrow="Our projects" title="Work, shared openly" />
          {projects.length > 0 && (
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              All projects <ArrowRight className="size-4" />
            </Link>
          )}
        </div>
        <div className="mt-12">
          {featured.length > 0 ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          ) : (
            <ComingSoon title="Project information coming soon">
              Confirmed projects, photographs and outcomes will be published here. We will not use
              sample projects as a substitute for real work.
            </ComingSoon>
          )}
        </div>
      </Section>

      {showImpact && (
        <Section tone="blue">
          <SectionHeading eyebrow="Impact" title="Our impact" />
          <dl className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {org.impactStats.items.map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-surface p-6 shadow-card">
                <dd className="font-display text-4xl font-medium text-primary">{stat.value}</dd>
                <dt className="mt-2 text-sm text-muted-foreground">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </Section>
      )}

      <section className="dot-grid bg-primary text-primary-foreground">
        <div className="mx-auto max-w-[1440px] px-5 py-20 text-center sm:px-8 sm:py-28 lg:px-12 lg:py-32">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground/55">
            One step at a time
          </p>
          <h2 className="mx-auto mt-6 max-w-5xl text-5xl font-normal leading-[1.02] tracking-[-0.05em] text-primary-foreground sm:text-6xl lg:text-7xl">
            Create Change With Us
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/65">
            Ways to support and get involved with our work will be shared as opportunities are
            confirmed. Every future step begins with a conversation.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link
              to="/get-involved"
              className="inline-flex items-center gap-2 rounded-full bg-surface px-7 py-4 text-sm font-semibold text-primary transition-colors hover:bg-secondary"
            >
              Explore Ways to Take Part <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center rounded-full border border-primary-foreground/30 px-7 py-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
