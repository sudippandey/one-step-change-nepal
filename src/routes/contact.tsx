import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Section, ComingSoon } from "@/components/site/Section";
import { organisation } from "@/content/organisation";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — One Step for Change" },
      { name: "description", content: "Our contact details will be published here soon." },
      { property: "og:title", content: "Contact — One Step for Change" },
      { property: "og:description", content: "Our contact details will be published here soon." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader eyebrow={organisation.name} title="Contact" />
      <Section>
        <p className="mb-6 text-lg text-muted-foreground">{organisation.location}</p>
        <ComingSoon title="Coming soon">Our contact details will be published here soon.</ComingSoon>
      </Section>
    </>
  );
}
