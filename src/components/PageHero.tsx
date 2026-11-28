import Link from "next/link";
import { site } from "@/lib/data";
import { Logo } from "@/components/ui/Logo";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  showTagline?: boolean;
  showLogo?: boolean;
  breadcrumb?: { label: string; href: string }[];
};

export function PageHero({
  eyebrow,
  title,
  description,
  showTagline = false,
  showLogo = false,
  breadcrumb,
}: PageHeroProps) {
  return (
    <section className="border-b border-border pt-28 pb-14 sm:pt-36 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {breadcrumb && breadcrumb.length > 0 ? (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-[0.75rem] text-muted">
              {breadcrumb.map((item, index) => (
                <li key={item.href} className="flex items-center gap-2">
                  {index > 0 ? (
                    <span className="text-border" aria-hidden>
                      /
                    </span>
                  ) : null}
                  {index === breadcrumb.length - 1 ? (
                    <span className="text-light-cream/80">{item.label}</span>
                  ) : (
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-accent"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        {showLogo ? (
          <Logo
            size="md"
            linked={false}
            showWordmark={false}
            imageAlt="Valtrex Studios"
            className="mb-5"
          />
        ) : null}
        {eyebrow ? <p className="eyebrow mb-4">{eyebrow}</p> : null}
        <h1 className="display-title text-pretty">{title}</h1>
        {showTagline ? (
          <p className="brand-tagline mt-4 sm:mt-5">
            {site.tagline.replace(" Our Code.", "")}{" "}
            <span className="text-accent">Our Code.</span>
          </p>
        ) : null}
        {description ? (
          <p className="reading-width mt-6 text-[0.9375rem] leading-[1.65] text-muted sm:mt-7 sm:text-base">
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
}
