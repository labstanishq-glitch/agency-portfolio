import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/motion/Reveal";
import { products } from "@/lib/products";
import { pageMetadata } from "@/lib/metadata";
import { bookCallHref } from "@/lib/navigation";

export const metadata: Metadata = pageMetadata(
  "Products",
  "Valtrex Gym — gym management software from Valtrex Studios. In development; learn more and get in touch.",
  "/products",
);

export default function ProductsPage() {
  return (
    <PageShell>
      <main id="main" tabIndex={-1} className="outline-none">
        <PageHero
          eyebrow="Products"
          title="Valtrex Gym."
          description="Gym management software built by Valtrex Studios. The status label reflects what is publicly available today — not a future roadmap promise."
        />
        <section className="section-pad border-b border-white/[0.08] pt-0">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <ul className="mx-auto grid max-w-md gap-5 sm:gap-6">
              {products.map((product) => (
                <li key={product.slug} id={product.slug} className="h-full scroll-mt-28">
                  <ProductCard product={product} />
                </li>
              ))}
            </ul>
            <Reveal delay={0.1}>
              <p className="mt-12 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">
                Want early access or partnership conversations?{" "}
                <Link href={bookCallHref} className="text-light-cream hover:text-accent">
                  Book a call
                </Link>{" "}
                about Valtrex Gym.
              </p>
            </Reveal>
          </div>
        </section>
      </main>
    </PageShell>
  );
}