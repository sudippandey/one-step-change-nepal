import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Section, ComingSoon } from "@/components/site/Section";
import { organisation } from "@/content/organisation";

export const Route = createFileRoute("/get-involved")({
  head: () => ({
    meta: [
      { title: "Get Involved — One Step for Change" },
      { name: "description", content: "Ways to support and take part in our work will be shared here soon." },
      { property: "og:title", content: "Get Involved — One Step for Change" },
      { property: "og:description", content: "Ways to support and take part in our work will be shared here soon." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader eyebrow={organisation.name} title="Get Involved" />
      <Section>
        <ComingSoon title="Coming soon">Ways to support and take part in our work will be shared here soon.</ComingSoon>
      </Section>
    </>
  );
}
