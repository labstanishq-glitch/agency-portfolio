import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/data";

type LogoProps = {
  size?: "sm" | "md";
  priority?: boolean;
  linked?: boolean;
  showWordmark?: boolean;
  markVariant?: "default" | "badge";
  className?: string;
  wordmarkClassName?: string;
  imageAlt?: string;
};

const markClass = {
  sm: "h-[1.3rem] w-[1.3rem] sm:h-6 sm:w-6",
  md: "h-7 w-7 sm:h-8 sm:w-8",
} as const;

const badgeShellClass = {
  sm: "h-7 w-7 sm:h-8 sm:w-8",
  md: "h-8 w-8 sm:h-9 sm:w-9",
} as const;

const badgeMarkClass = {
  sm: "h-[0.95rem] w-[0.95rem] sm:h-[1.15rem] sm:w-[1.15rem]",
  md: "h-[1.15rem] w-[1.15rem] sm:h-[1.3rem] sm:w-[1.3rem]",
} as const;

export function Logo({
  size = "sm",
  priority = false,
  linked = true,
  showWordmark = true,
  markVariant = "default",
  className = "",
  wordmarkClassName = "",
  imageAlt,
}: LogoProps) {
  const resolvedAlt =
    imageAlt ?? (showWordmark ? "" : "Valtrex Studios logo");

  const markImage = (
    <Image
      src="/branding/valtrex-logo.jpg"
      alt={resolvedAlt}
      width={64}
      height={64}
      priority={priority}
      className={`${
        markVariant === "badge" ? badgeMarkClass[size] : markClass[size]
      } shrink-0 rounded-[0.2rem] object-cover`}
    />
  );

  const mark =
    markVariant === "badge" ? (
      <span
        className={`flex shrink-0 items-center justify-center rounded-lg border border-orange-500/30 bg-orange-500/10 shadow-[0_0_20px_rgba(249,115,22,0.18)] ${badgeShellClass[size]}`}
      >
        {markImage}
      </span>
    ) : (
      markImage
    );

  const content = (
    <>
      {mark}
      {showWordmark ? (
        <span
          className={`wordmark text-[0.68rem] tracking-[0.1em] text-inherit min-[360px]:text-[0.7rem] min-[360px]:tracking-[0.12em] sm:text-xs ${wordmarkClassName}`}
        >
          {site.name}
        </span>
      ) : null}
    </>
  );

  if (!linked) {
    return (
      <span className={`inline-flex min-w-0 items-center gap-2 sm:gap-2.5 ${className}`}>
        {content}
      </span>
    );
  }

  return (
    <Link
      href="/"
      aria-label="Valtrex Studios home"
      className={`group inline-flex min-w-0 items-center gap-2 text-light-cream transition-colors hover:text-cream sm:gap-2.5 ${className}`}
    >
      {content}
    </Link>
  );
}
