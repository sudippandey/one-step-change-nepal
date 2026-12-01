import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Handshake, Heart, Users, Lightbulb, ArrowRight } from "lucide-react";
import { organisationQuery } from "@/lib/content";
import { PageHeader, Section, SectionHeading } from "@/components/site/Section";

export const Route = createFileRoute("/get-involved")({
  head: () => ({
    meta: [
      { title: "Get Involved — One Step for Change" },
      {
        name: "description",
        content: "Learn about future ways to take part in the work of One Step for Change.",
      },
      { property: "og:title", content: "Get Involved — One Step for Change" },
      {
        property: "og:description",
        content: "Small steps and shared effort can create meaningful change.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(organisationQuery()),
  component: Page,
});

const ways = [
  {
    title: "Volunteering",
    description: "Share your time and skills when suitable opportunities are confirmed.",
    Icon: Heart,
  },
  {
    title: "Partnerships",
    description: "Explore shared goals and possibilities for working together.",
    Icon: Handshake,
  },
  {
    title: "Community participation",
    description: "Help shape locally grounded priorities by listening and taking part.",
    Icon: Users,
  },
  {
    title: "Supporting initiatives",
    description: "Stand alongside community-led ideas as future initiatives take shape.",
    Icon: Lightbulb,
  },
];

function Page() {
  const { data: organisation } = useSuspenseQuery(organisationQuery());

  return (
    <>
      <PageHeader
        eyebrow={organisation.motto}
        title="Take a step with us."
        intro="Meaningful change is a shared effort. There may be different ways to contribute as our work and opportunities develop."
      />
      <Section>
        <SectionHeading
          eyebrow="Ways to take part"
          title="Different steps. A shared direction."
          intro="These are possible ways people may be able to contribute in the future, not currently open opportunities."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {ways.map(({ title, description, Icon }) => (
            <article
              key={title}
              className="rounded-lg border border-border bg-surface p-6 shadow-card sm:p-8"
            >
              <div className="flex size-11 items-center justify-center rounded-full bg-secondary text-primary">
                <Icon aria-hidden="true" className="size-5" />
              </div>
              <h2 className="mt-5 text-xl font-semibold text-primary">{title}</h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">{description}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section tone="white">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary/70">
            Stay connected
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-primary sm:text-4xl">
            More details will follow.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Specific opportunities and ways to get in touch will be shared once confirmed. We
            haven&apos;t opened applications or sign-ups yet.
          </p>
          <Link
            to="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            View contact information <ArrowRight className="size-4" />
          </Link>
        </div>
      </Section>
    </>
  );
}
