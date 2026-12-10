type SectionProps = {
  id?: string;
  density?: "quiet" | "feature";
  tone?: "plain" | "elevated";
  className?: string;
  children: React.ReactNode;
};

export function Section({
  id,
  density = "feature",
  tone = "plain",
  className = "",
  children,
}: SectionProps) {
  const densityClass = density === "quiet" ? "section-quiet" : "section-feature";
  const toneClass = tone === "elevated" ? "section-elevated" : "";

  return (
    <section
      id={id}
      className={`scroll-mt-24 border-t border-white/[0.08] ${densityClass} ${toneClass} ${className}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">{children}</div>
    </section>
  );
}
