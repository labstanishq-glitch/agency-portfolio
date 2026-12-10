import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  external?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
  /** Opens the site-wide Project Qualifier modal (delegated in ProjectQualifierHost). */
  projectQualifier?: boolean;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-sm px-5 py-2.5 text-sm font-medium tracking-wide transition-[color,background-color,border-color,box-shadow,transform] duration-300 hover:-translate-y-px active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const variants: Record<ButtonVariant, string> = {
  primary:
    "min-h-11 bg-accent text-zinc-950 hover:bg-accent-hover btn-primary-luxury",
  secondary:
    "min-h-11 border border-border bg-transparent text-light-cream hover:border-light-cream/35 hover:bg-surface/40",
  ghost:
    "min-h-0 text-light-cream hover:translate-y-0 hover:text-accent px-0 py-0 rounded-none font-medium",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  external,
  type = "button",
  onClick,
  projectQualifier = false,
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`;
  const qualifierProps = projectQualifier
    ? ({ "data-project-qualifier": "" } as const)
    : {};

  if (href && !projectQualifier) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      {...qualifierProps}
    >
      {children}
    </button>
  );
}
