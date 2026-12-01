import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { organisation } from "@/content/organisation";
import { navItems } from "./nav";

export function SiteFooter() {
  const o = organisation;
  return (
    <footer className="bg-navy-deep text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-semibold">{o.name}</p>
          <p className="mt-3 text-sm text-primary-foreground/70">
            Non-governmental organisation · Established {o.established}
          </p>
          <p className="mt-4 flex items-start gap-2 text-sm text-primary-foreground/80">
            <MapPin className="mt-0.5 size-4 shrink-0" /> {o.location}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary-foreground/60">
            Explore
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {navItems.map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  className="text-primary-foreground/80 hover:text-primary-foreground"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary-foreground/60">
            Connect
          </p>
          {o.social.length > 0 || o.contact.email || o.contact.phone ? (
            <ul className="mt-4 space-y-2 text-sm">
              {o.contact.email && (
                <li>
                  <a href={`mailto:${o.contact.email}`} className="hover:underline">
                    {o.contact.email}
                  </a>
                </li>
              )}
              {o.contact.phone && <li>{o.contact.phone}</li>}
              {o.social.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noreferrer" className="hover:underline">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-primary-foreground/60">
              Contact details and social links coming soon.
            </p>
          )}
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <p className="mx-auto max-w-7xl px-5 py-5 text-xs text-primary-foreground/60 sm:px-8">
          © {new Date().getFullYear()} {o.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
