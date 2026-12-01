import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { MapPin, Mail, Phone, Globe2 } from "lucide-react";
import { organisationQuery } from "@/lib/content";
import { PageHeader, Section, SectionHeading } from "@/components/site/Section";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — One Step for Change" },
      {
        name: "description",
        content: "Contact information for One Step for Change in Sirutar, Bhaktapur, Nepal.",
      },
      { property: "og:title", content: "Contact — One Step for Change" },
      {
        property: "og:description",
        content: "Find One Step for Change in Sirutar, Bhaktapur, Nepal.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(organisationQuery()),
  component: Page,
});

function Page() {
  const { data: organisation } = useSuspenseQuery(organisationQuery());
  const contacts = [
    { label: "Email", value: organisation.contact.email, Icon: Mail },
    { label: "Phone", value: organisation.contact.phone, Icon: Phone },
  ];
  const social = organisation.social;

  return (
    <>
      <PageHeader
        eyebrow={organisation.name}
        title="Contact"
        intro="We are based in Sirutar, Bhaktapur, Nepal. More ways to reach us will be added as details are confirmed."
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            eyebrow="Find us"
            title="Our location"
            intro="One Step for Change is based in Sirutar, Bhaktapur, Nepal."
          />
          <div className="rounded-lg border border-border bg-surface p-7 shadow-card sm:p-9">
            <div className="flex items-start gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                <MapPin aria-hidden="true" className="size-5" />
              </div>
              <div>
                <h2 className="font-semibold text-primary">Location</h2>
                <p className="mt-2 text-lg text-foreground/80">{organisation.location}</p>
              </div>
            </div>
            <div className="mt-7 border-t border-border pt-6">
              <h3 className="text-sm font-semibold text-primary">Other contact details</h3>
              {contacts.some((contact) => contact.value) || social.length > 0 ? (
                <ul className="mt-4 space-y-3">
                  {contacts
                    .filter((contact) => contact.value)
                    .map(({ label, value, Icon }) => (
                      <li key={label} className="flex items-center gap-3 text-sm">
                        <Icon aria-hidden="true" className="size-4 text-primary" />
                        {label === "Email" ? (
                          <a
                            className="underline decoration-primary/30 underline-offset-4"
                            href={`mailto:${value}`}
                          >
                            {value}
                          </a>
                        ) : (
                          <a
                            className="underline decoration-primary/30 underline-offset-4"
                            href={`tel:${value}`}
                          >
                            {value}
                          </a>
                        )}
                      </li>
                    ))}
                  {social.map((item) => (
                    <li key={item.url} className="flex items-center gap-3 text-sm">
                      <Globe2 aria-hidden="true" className="size-4 text-primary" />
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="underline decoration-primary/30 underline-offset-4"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Email, phone, map and social links will be added once official details are
                  available.
                </p>
              )}
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
