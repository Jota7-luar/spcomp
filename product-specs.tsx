import type { Product } from "@/data/products";

type ProductSpecsProps = {
  product: Product;
};

export function ProductSpecs({ product }: ProductSpecsProps) {
  return (
    <section className="shell mt-8">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="section-card rounded-[30px] p-6">
          <span className="eyebrow">Especificacoes tecnicas</span>
          <div className="mt-5 grid gap-3">
            {product.specs.map((spec) => (
              <div
                key={spec.label}
                className="grid gap-2 rounded-[22px] border border-brand-ink/10 bg-white/70 px-4 py-4 sm:grid-cols-[180px_1fr] sm:items-center"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-slate">
                  {spec.label}
                </p>
                <p className="text-base font-semibold text-brand-ink">
                  {spec.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6">
          <div className="section-card rounded-[30px] p-6">
            <span className="eyebrow">Aplicacoes recomendadas</span>
            <div className="mt-5 flex flex-wrap gap-3">
              {product.applications.map((application) => (
                <span
                  key={application}
                  className="rounded-full bg-brand-mist px-4 py-3 text-sm text-brand-ink"
                >
                  {application}
                </span>
              ))}
            </div>
          </div>

          <div className="section-card rounded-[30px] p-6">
            <span className="eyebrow">Setores atendidos</span>
            <div className="mt-5 flex flex-wrap gap-3">
              {product.industries.map((industry) => (
                <span
                  key={industry}
                  className="rounded-full border border-brand-ink/10 bg-white px-4 py-3 text-sm text-brand-slate"
                >
                  {industry}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
