import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, MapPin } from "lucide-react";
import { organisationQuery } from "@/lib/content";
import {
  PageHeader,
  Section,
  SectionHeading,
  Eyebrow,
  ComingSoon,
} from "@/components/site/Section";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — One Step for Change" },
      {
        name: "description",
        content:
          "Learn about One Step for Change, a community-centred NGO established in 2019 in Sirutar, Bhaktapur, Nepal.",
      },
      { property: "og:title", content: "About Us — One Step for Change" },
      {
        property: "og:description",
        content: "Our approach, proposed mission and vision, and the values that guide us.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(organisationQuery()),
  component: About,
});

function About() {
  const { data: org } = useSuspenseQuery(organisationQuery());
  const values = org.coreValues.published ? org.coreValues.items : [];
  const objectives = org.objectives.published ? org.objectives.items : [];

  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Change begins when we take a step together."
        intro={`${org.name} is a non-governmental organisation established in ${org.established}, based in ${org.location}.`}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold text-primary sm:text-4xl">
              Rooted in community. Open to possibility.
            </h2>
          </div>
          <div>
            <p className="text-lg leading-relaxed text-foreground/80">
              {org.whoWeAre.published && org.whoWeAre.body.trim()
                ? org.whoWeAre.body
                : `${org.name} is a Nepal-based non-governmental organisation working from ${org.location}. Our name reflects a simple belief: meaningful social change starts with individual action and grows through collective effort.`}
            </p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-border bg-surface p-5">
                <dt className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Established
                </dt>
                <dd className="mt-2 font-display text-2xl font-semibold text-primary">
                  {org.established}
                </dd>
              </div>
              <div className="rounded-lg border border-border bg-surface p-5">
                <dt className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Based in
                </dt>
                <dd className="mt-2 flex items-center gap-2 font-semibold text-primary">
                  <MapPin className="size-4" />
                  {org.location}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading eyebrow="Our story" title="A story still being written" />
          {org.background.published && org.background.body.trim() ? (
            <p className="whitespace-pre-line text-lg leading-relaxed text-foreground/80">
              {org.background.body}
            </p>
          ) : (
            <ComingSoon title="Our history will be shared here">
              We are preparing a fuller account of the organisation&apos;s history. This space will
              be updated with confirmed details.
            </ComingSoon>
          )}
        </div>
      </Section>

      <Section tone="blue">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading eyebrow="Our philosophy" title={org.motto} />
          <p className="text-xl leading-relaxed text-foreground/80">{org.philosophy}</p>
        </div>
      </Section>

      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {[org.vision, org.mission]
            .filter((block) => block.published && block.body.trim())
            .map((block) => (
              <article
                key={block.title}
                className="rounded-lg border border-border bg-surface p-8 shadow-card sm:p-10"
              >
                <Eyebrow>{block.title}</Eyebrow>
                <p className="mt-5 text-xl leading-relaxed text-foreground/85">{block.body}</p>
              </article>
            ))}
        </div>
      </Section>

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading eyebrow="Our objectives" title="Progress shaped with people" />
          {objectives.length ? (
            <ol className="grid gap-4 sm:grid-cols-2">
              {objectives.map((objective, index) => (
                <li
                  key={objective}
                  className="flex gap-4 rounded-lg border border-border bg-background p-5"
                >
                  <span className="font-display text-sm font-semibold text-primary/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="leading-relaxed">{objective}</span>
                </li>
              ))}
            </ol>
          ) : (
            <ComingSoon title="Objectives are being developed">
              Confirmed organisational objectives will be added here when available.
            </ComingSoon>
          )}
        </div>
      </Section>

      {values.length > 0 && (
        <Section tone="blue">
          <SectionHeading eyebrow="What guides us" title="Our core values" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => (
              <article key={value.title} className="rounded-lg border border-border bg-surface p-6">
                <span className="font-display text-sm font-semibold text-primary/55">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-primary">{value.title}</h3>
                {value.description && (
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                )}
              </article>
            ))}
          </div>
        </Section>
      )}

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading eyebrow="Leadership and team" title="The people behind our work" />
          {org.leadership.published && org.leadership.members.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2">
              {org.leadership.members.map((member) => (
                <article
                  key={member.name}
                  className="rounded-lg border border-border bg-surface p-5"
                >
                  {member.photoUrl && (
                    <img
                      src={member.photoUrl}
                      alt={member.name}
                      loading="lazy"
                      className="mb-4 aspect-square w-full rounded-md object-cover"
                    />
                  )}
                  <h3 className="font-semibold text-primary">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                  {member.bio && <p className="mt-3 text-sm leading-relaxed">{member.bio}</p>}
                </article>
              ))}
            </div>
          ) : (
            <ComingSoon title="Team profiles will be added">
              Leadership and team information will be published after details are confirmed.
            </ComingSoon>
          )}
        </div>
        <Link
          to="/work"
          className="mt-12 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          Explore our areas of interest <ArrowRight className="size-4" />
        </Link>
      </Section>
    </>
  );
}
