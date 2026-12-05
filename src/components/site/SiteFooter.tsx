import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";
import { organisation } from "@/content/organisation";
import { navItems } from "./nav";

export function SiteFooter() {
  const o = organisation;
  const organisationLinks = navItems.filter((item) =>
    ["/about", "/get-involved", "/contact"].includes(item.to),
  );
  const workLinks = navItems.filter((item) => ["/work", "/projects", "/news"].includes(item.to));

  return (
    <footer className="bg-navy-deep text-primary-foreground">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-14 sm:px-8 sm:py-20 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1fr] lg:px-12">
        <div>
          <Link
            to="/"
            className="inline-block rounded-xl bg-surface p-4"
            aria-label="One Step for Change — home"
          >
            <img
              src="/images/logo_one_step.png"
              alt="One Step for Change"
              width={512}
              height={512}
              className="h-20 w-auto object-contain"
            />
          </Link>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-primary-foreground/65">
            {o.motto}
          </p>
          <p className="mt-4 text-xs uppercase tracking-[0.16em] text-primary-foreground/45">
            Established {o.established}
          </p>
        </div>
        <div>
          <p className="font-display text-lg font-medium">Organisation</p>
          <ul className="mt-5 space-y-3 text-sm">
            {organisationLinks.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-primary-foreground/65 transition-colors hover:text-primary-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-display text-lg font-medium">Explore</p>
          <ul className="mt-5 space-y-3 text-sm">
            {workLinks.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-primary-foreground/65 transition-colors hover:text-primary-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-display text-lg font-medium">Contact</p>
          <p className="mt-5 flex items-start gap-2.5 text-sm leading-relaxed text-primary-foreground/65">
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" /> {o.location}
          </p>
          {o.social.length > 0 || o.contact.email || o.contact.phone ? (
            <ul className="mt-4 space-y-3 text-sm">
              {o.contact.email && (
                <li>
                  <a href={`mailto:${o.contact.email}`} className="hover:underline">
                    {o.contact.email}
                  </a>
                </li>
              )}
              {o.contact.phone && <li>{o.contact.phone}</li>}
              {o.social.map((social) => (
                <li key={social.url}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:underline"
                  >
                    {social.label} <ArrowUpRight className="size-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/45">
              More contact details will be added when confirmed.
            </p>
          )}
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 py-6 text-xs text-primary-foreground/45 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <p>
            © {new Date().getFullYear()} {o.name}. All rights reserved.
          </p>
          <p>Sirutar, Bhaktapur, Nepal</p>
        </div>
      </div>
    </footer>
  );
}
