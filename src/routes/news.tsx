import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { organisationQuery, publishedNewsQuery } from "@/lib/content";
import { PageHeader, Section, ComingSoon } from "@/components/site/Section";
import { NewsCard } from "@/components/site/NewsCard";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News & Updates — One Step for Change" },
      {
        name: "description",
        content: "Announcements, updates and stories from One Step for Change.",
      },
      { property: "og:title", content: "News & Updates — One Step for Change" },
      {
        property: "og:description",
        content: "Announcements, updates and stories from One Step for Change.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) =>
    Promise.all([
      context.queryClient.ensureQueryData(organisationQuery()),
      context.queryClient.ensureQueryData(publishedNewsQuery()),
    ]),
  component: News,
});

function News() {
  const { data: organisation } = useSuspenseQuery(organisationQuery());
  const { data: articles } = useSuspenseQuery(publishedNewsQuery());

  return (
    <>
      <PageHeader
        eyebrow={organisation.name}
        title="News & Updates"
        intro="Announcements, updates and stories will be shared here as our work develops."
      />
      <Section>
        {articles.length ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <NewsCard key={article.slug} article={article} />
            ))}
          </div>
        ) : (
          <ComingSoon title="Our first updates are on their way">
            There are no published announcements yet. Updates will appear here when confirmed
            information is ready to share.
          </ComingSoon>
        )}
      </Section>
    </>
  );
}
