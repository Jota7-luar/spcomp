import type { Product } from "@/data/products";
import { ProductCard } from "@/components/product-card";
import { getRelatedProducts } from "@/lib/search";

type RelatedProductsProps = {
  product: Product;
};

export function RelatedProducts({ product }: RelatedProductsProps) {
  const relatedProducts = getRelatedProducts(product, 3);

  return (
    <section className="shell mt-8 pb-16">
      <div className="mb-5">
        <span className="eyebrow">Relacionados</span>
        <h2 className="mt-3 text-3xl font-semibold text-brand-ink">
          Solucoes similares para ampliar a proposta
        </h2>
      </div>

      <div className="grid gap-6">
        {relatedProducts.map((related, index) => (
          <ProductCard
            key={related.slug}
            match={{
              product: related,
              score: 60 - index,
              compatibility: "Produto similar",
              matchedTerms: related.intentTags.slice(0, 3),
              reasons: [
                "Compartilha categoria, aplicacao ou contexto tecnico semelhante"
              ],
              relatedProducts: getRelatedProducts(related, 2)
            }}
          />
        ))}
      </div>
    </section>
  );
}
