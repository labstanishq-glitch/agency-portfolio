import { principles } from "@/lib/data";

export function PrinciplesList() {
  return (
    <ul className="divide-y divide-border border-y border-border">
      {principles.map((item) => (
        <li key={item.title}>
          <article className="grid gap-3 py-7 transition-colors duration-200 hover:bg-surface/25 sm:grid-cols-[minmax(0,14rem)_1fr] sm:gap-10 sm:px-2 sm:py-8">
            <h3 className="font-display text-[0.9375rem] font-semibold text-light-cream sm:text-base">
              {item.title}
            </h3>
            <p className="text-[0.875rem] leading-relaxed text-muted sm:text-[0.9375rem]">
              {item.description}
            </p>
          </article>
        </li>
      ))}
    </ul>
  );
}
