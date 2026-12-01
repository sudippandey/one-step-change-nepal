import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Section, ComingSoon } from "@/components/site/Section";
import { organisation } from "@/content/organisation";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News & Updates — One Step for Change" },
      { name: "description", content: "News and updates from One Step for Change will appear here." },
      { property: "og:title", content: "News & Updates — One Step for Change" },
      { property: "og:description", content: "News and updates from One Step for Change will appear here." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader eyebrow={organisation.name} title="News & Updates" />
      <Section>
        <ComingSoon title="Coming soon">News and updates from One Step for Change will appear here.</ComingSoon>
      </Section>
    </>
  );
}
