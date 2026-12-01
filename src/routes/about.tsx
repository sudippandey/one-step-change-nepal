import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { organisationQuery, isVisible } from "@/lib/content";
import { PageHeader, Section, SectionHeading, Eyebrow, ComingSoon } from "@/components/site/Section";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — One Step for Change" },
      { name: "description", content: "About One Step for Change, an NGO established in 2019 in Sirutar, Bhaktapur, Nepal." },
      { property: "og:title", content: "About Us — One Step for Change" },
      { property: "og:description", content: "An NGO established in 2019 in Sirutar, Bhaktapur, Nepal." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(organisationQuery()),
  component: About,
});

function About() {
  const { data: org } = useSuspenseQuery(organisationQuery());
  const blocks = [org.background, org.whoWeAre].filter(isVisible);
  const mv = [org.mission, org.vision].filter(isVisible);
  const showObjectives = org.objectives.published && org.objectives.items.length > 0;
  const showValues = org.coreValues.published && org.coreValues.items.length > 0;
  const showTeam = org.leadership.published && org.leadership.members.length > 0;
  const nothingYet = blocks.length + mv.length === 0 && !showObjectives && !showValues && !showTeam;

  return (
    <>
      <PageHeader
        eyebrow="About us"
        title={org.name}
        intro={`A non-governmental organisation established in ${org.established}, based in ${org.location}.`}
      />

      {blocks.map((b, i) => (
        <Section key={b.title} tone={i % 2 ? "white" : "default"}>
          <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr]">
            <SectionHeading title={b.title} />
            <p className="whitespace-pre-line text-lg leading-relaxed text-foreground/80">{b.body}</p>
          </div>
        </Section>
      ))}

      {mv.length > 0 && (
        <Section tone="white">
          <div className="grid gap-6 md:grid-cols-2">
            {mv.map((b) => (
              <div key={b.title} className="rounded-lg border border-border bg-secondary p-8">
                <Eyebrow>{b.title}</Eyebrow>
                <p className="mt-4 text-lg leading-relaxed">{b.body}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {showObjectives && (
        <Section>
          <SectionHeading title="Objectives" />
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {org.objectives.items.map((o, i) => (
              <li key={o} className="flex gap-4 rounded-lg border border-border bg-surface p-5">
                <span className="font-display text-lg font-semibold text-primary/60">{String(i + 1).padStart(2, "0")}</span>
                <span className="leading-relaxed">{o}</span>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {showValues && (
        <Section tone="blue">
          <SectionHeading title="Core values" />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {org.coreValues.items.map((v) => (
              <div key={v.title} className="rounded-lg bg-surface p-6 shadow-card">
                <h3 className="text-lg font-semibold text-primary">{v.title}</h3>
                {v.description && <p className="mt-2 text-sm text-muted-foreground">{v.description}</p>}
              </div>
            ))}
          </div>
        </Section>
      )}

      {showTeam && (
        <Section tone="white">
          <SectionHeading title="Leadership & team" />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {org.leadership.members.map((m) => (
              <div key={m.name} className="overflow-hidden rounded-lg border border-border bg-card">
                {m.photoUrl && <img src={m.photoUrl} alt={m.name} loading="lazy" className="aspect-square w-full object-cover" />}
                <div className="p-5">
                  <p className="font-display font-semibold text-primary">{m.name}</p>
                  <p className="text-sm text-muted-foreground">{m.role}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {nothingYet && (
        <Section>
          <ComingSoon title="More about us is on its way">
            Our history, mission, vision, objectives and team will be published here soon.
          </ComingSoon>
        </Section>
      )}
    </>
  );
}
