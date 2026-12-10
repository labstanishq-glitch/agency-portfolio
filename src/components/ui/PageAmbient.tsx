type PageAmbientProps = {
  className?: string;
  /** Softer grid/noise for interior sections below the fold */
  variant?: "hero" | "subtle";
};

export function PageAmbient({ className = "", variant = "hero" }: PageAmbientProps) {
  const subtle = variant === "subtle";

  return (
    <div
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}
      aria-hidden
    >
      <div
        className={`hero-ambient-spotlight absolute inset-0 ${subtle ? "opacity-70" : ""}`}
      />
      {!subtle ? <div className="hero-micro-grid absolute inset-0" /> : null}
      <div
        className={`hero-noise absolute inset-0 ${subtle ? "opacity-25" : "opacity-60"}`}
      />
    </div>
  );
}