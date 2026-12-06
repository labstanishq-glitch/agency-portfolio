import { homeFeaturedProducts } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/motion/Reveal";
import { TextLink } from "@/components/ui/TextLink";

export function ProductsSection() {
  return (
    <section
      id="products"
      className="section-feature relative scroll-mt-24 overflow-hidden border-t border-border"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-0"
        aria-hidden="true"
      >
        <div className="absolute left-[-6%] top-[20%] h-[min(50vw,420px)] w-[min(50vw,420px)] rounded-full bg-[radial-gradient(circle,rgba(255,109,31,0.05)_0%,transparent_72%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <header className="mx-auto max-w-2xl text-center">
          <Reveal delay={0}>
            <p className="eyebrow mb-4">Software product</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="section-title text-pretty">Valtrex Gym.</h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mx-auto mt-5 max-w-xl text-[0.9375rem] leading-[1.68] text-muted text-pretty sm:mt-6 sm:text-base">
              Gym management software we are building alongside our client services.
              Status and availability are listed on the product page — nothing is
              described as live until deployment is verified.
            </p>
          </Reveal>
        </header>

        <ul className="mx-auto mt-12 grid max-w-md gap-5 sm:mt-14 sm:gap-6">
          {homeFeaturedProducts.map((product, index) => (
            <li key={product.slug} className="h-full">
              <Reveal delay={0.06 + index * 0.04} className="h-full">
                <ProductCard product={product} />
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal delay={0.2}>
          <p className="mt-10 text-center text-[0.8125rem] leading-relaxed text-muted sm:mt-12">
            Availability reflects our current build stage — we do not list features
            or integrations as live until they are shipped and verified.
          </p>
          <p className="mt-6 text-center sm:mt-8">
            <TextLink href="/products">View full product catalogue →</TextLink>
          </p>
        </Reveal>
      </div>
    </section>
  );
}