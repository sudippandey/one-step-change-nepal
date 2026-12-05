import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { navItems } from "./nav";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const primaryNav = navItems.filter((item) => item.to !== "/get-involved");

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-24 lg:px-12">
        <Link to="/" className="shrink-0" aria-label="One Step for Change — home">
          <img
            src="/images/logo_one_step.png"
            alt="One Step for Change, established 2019"
            width={512}
            height={512}
            className="h-14 w-auto max-w-[9.5rem] object-contain lg:h-16 lg:max-w-[10.5rem]"
          />
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-2">
            {primaryNav.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  className="rounded-full px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-primary data-[status=active]:text-primary data-[status=active]:underline data-[status=active]:decoration-primary/30 data-[status=active]:underline-offset-8 xl:px-4"
                >
                  {item.label === "Our Projects"
                    ? "Projects"
                    : item.label === "News & Updates"
                      ? "News"
                      : item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            to="/get-involved"
            className="hidden items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-navy-deep sm:inline-flex"
          >
            Get Involved <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-border text-primary transition-colors hover:bg-secondary lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-border bg-background lg:hidden">
          <ul className="mx-auto flex max-w-[1440px] flex-col px-5 py-4 sm:px-8">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={() => setOpen(false)}
                  activeOptions={{ exact: item.to === "/" }}
                  className="block rounded-xl px-4 py-3.5 font-medium text-foreground/80 data-[status=active]:bg-secondary data-[status=active]:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
