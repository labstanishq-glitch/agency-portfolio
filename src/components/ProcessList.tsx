import { processSteps } from "@/lib/data";

export function ProcessList() {
  return (
    <ol className="grid gap-0 border-t border-border sm:grid-cols-2 lg:grid-cols-4">
      {processSteps.map((step, i) => (
        <li key={step.number}>
          <article
            className={`h-full border-b border-border px-0 py-8 sm:border-b-0 sm:py-0 sm:pl-6 sm:pr-4 ${
              i > 0 ? "sm:border-l sm:border-border" : ""
            } lg:pr-6`}
          >
            <span className="eyebrow text-[0.625rem] text-accent/90">
              {step.number}
            </span>
            <h3 className="mt-3 font-display text-base font-semibold tracking-wide text-light-cream">
              {step.title}
            </h3>
            <p className="mt-2 text-[0.875rem] leading-relaxed text-muted">
              {step.description}
            </p>
          </article>
        </li>
      ))}
    </ol>
  );
}
