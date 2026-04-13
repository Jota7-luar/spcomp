import Image from "next/image";
import Link from "next/link";
import type { SearchMatch } from "@/lib/search";

type ProductCardProps = {
  match: SearchMatch;
  featured?: boolean;
};

export function ProductCard({ match, featured = false }: ProductCardProps) {
  const { product, compatibility, matchedTerms, reasons, relatedProducts } = match;

  return (
    <article className="section-card overflow-hidden rounded-[30px] p-5 sm:p-6">
      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        <div className="relative overflow-hidden rounded-[24px] border border-brand-ink/10 bg-gradient-to-br from-brand-mist to-white p-4">
          <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
            <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-ocean">
              {featured ? "Mais compativel" : compatibility}
            </span>
            <span className="rounded-full border border-brand-ink/10 bg-white/85 px-3 py-1 text-xs text-brand-slate">
              R$ {product.price.toFixed(2)}/{product.unit}
            </span>
          </div>

          <div className="relative mt-12 aspect-[4/3] overflow-hidden rounded-[18px] bg-white">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 220px"
            />
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-2">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-slate">
                {product.category}
              </p>
              <h2 className="text-2xl font-semibold text-brand-ink">
                {product.name}
              </h2>
              <p className="max-w-3xl text-base leading-7 text-brand-slate">
                {product.description}
              </p>
            </div>

            <Link
              className="rounded-full border border-brand-ink/10 bg-brand-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-ocean"
              href={`/products/${product.slug}`}
            >
              Ver detalhes
            </Link>
          </div>

          <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[22px] border border-brand-ink/10 bg-brand-sand/45 p-4">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-slate">
                Especificacoes
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {product.specs.slice(0, 4).map((spec) => (
                  <div key={spec.label} className="rounded-2xl bg-white/80 p-3">
                    <p className="text-xs uppercase tracking-[0.18em] text-brand-slate">
                      {spec.label}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-brand-ink">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[22px] border border-brand-ink/10 bg-white/70 p-4">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-slate">
                  Aplicacoes
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.applications.map((application) => (
                    <span
                      key={application}
                      className="rounded-full bg-brand-mist px-3 py-2 text-sm text-brand-ink"
                    >
                      {application}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-[22px] border border-brand-ink/10 bg-white/70 p-4">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-slate">
                  Produtos relacionados
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {relatedProducts.map((related) => (
                    <Link
                      key={related.slug}
                      href={`/products/${related.slug}`}
                      className="rounded-full border border-brand-ocean/15 bg-brand-ocean/5 px-3 py-2 text-sm text-brand-ocean transition hover:border-brand-ocean/30 hover:bg-brand-ocean/10"
                    >
                      {related.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-[22px] border border-brand-ink/10 bg-white/70 p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-slate">
                Por que esse item apareceu
              </p>
              <div className="flex flex-wrap gap-2">
                {matchedTerms.length > 0 ? (
                  matchedTerms.map((term) => (
                    <span
                      key={term}
                      className="rounded-full bg-brand-ink px-3 py-2 text-sm text-white"
                    >
                      {term}
                    </span>
                  ))
                ) : (
                  <span className="rounded-full bg-brand-ink px-3 py-2 text-sm text-white">
                    destaque inicial
                  </span>
                )}
              </div>
            </div>

            <div className="max-w-xl text-sm leading-6 text-brand-slate">
              {reasons.join(" • ")}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
