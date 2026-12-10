import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  productAvailabilityLabels,
  type Product,
} from "@/lib/products";
import { bookCallHref } from "@/lib/navigation";

type ProductCardProps = {
  product: Product;
};

function availabilityBadgeClass(availability: Product["availability"]): string {
  if (availability === "available") {
    return "border-accent/35 bg-accent/10 text-accent";
  }
  if (availability === "early-access") {
    return "border-accent/30 bg-accent/[0.07] text-accent";
  }
  return "border-border bg-surface/30 text-muted";
}

export function ProductCard({ product }: ProductCardProps) {
  const Icon = product.icon;
  const statusLabel = productAvailabilityLabels[product.availability];
  const detailHref = product.detailPath;

  return (
    <article className="offer-card flex h-full flex-col rounded-xl p-6 sm:p-7">
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-zinc-950/50 text-orange-400">
          <Icon className="h-[1.125rem] w-[1.125rem]" aria-hidden />
        </span>
        <span
          className={`rounded-sm border px-2 py-1 text-[0.625rem] font-medium uppercase tracking-[0.08em] ${availabilityBadgeClass(product.availability)}`}
        >
          {statusLabel}
        </span>
      </div>

      <h3 className="mt-5 font-display text-lg font-semibold tracking-[-0.02em] text-light-cream sm:text-xl">
        {product.name}
      </h3>
      <p className="mt-3 flex-1 text-[0.875rem] leading-[1.6] text-pretty text-zinc-400 sm:text-[0.9375rem]">
        {product.shortDescription}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {detailHref ? (
          <Button href={detailHref} variant="secondary" className="min-h-10 text-[0.8125rem]">
            View product
          </Button>
        ) : (
          <Button href={bookCallHref} variant="secondary" className="min-h-10 text-[0.8125rem]">
            Express interest
          </Button>
        )}
        {detailHref ? (
          <Link
            href={detailHref}
            className="inline-flex items-center gap-1 text-[0.8125rem] font-medium text-light-cream/90 transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Details
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        ) : null}
      </div>
    </article>
  );
}