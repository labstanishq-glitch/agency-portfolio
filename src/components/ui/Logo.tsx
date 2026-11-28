import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/data";

type LogoProps = {
  size?: "sm" | "md";
  priority?: boolean;
  linked?: boolean;
  showWordmark?: boolean;
  className?: string;
  wordmarkClassName?: string;
  imageAlt?: string;
};

const markClass = {
  sm: "h-[1.3rem] w-[1.3rem] sm:h-6 sm:w-6",
  md: "h-7 w-7 sm:h-8 sm:w-8",
} as const;

export function Logo({
  size = "sm",
  priority = false,
  linked = true,
  showWordmark = true,
  className = "",
  wordmarkClassName = "",
  imageAlt,
}: LogoProps) {
  const resolvedAlt =
    imageAlt ?? (showWordmark ? "" : "Valtrex Studios logo");
  const content = (
    <>
      <Image
        src="/branding/valtrex-logo.jpg"
        alt={resolvedAlt}
        width={64}
        height={64}
        priority={priority}
        className={`${markClass[size]} shrink-0`}
      />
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
