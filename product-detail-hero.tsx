import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";

type ProductDetailHeroProps = {
  product: Product;
};

export function ProductDetailHero({ product }: ProductDetailHeroProps) {
  return (
    <section className="shell mt-6">
      <div className="section-card overflow-hidden rounded-[36px] p-6 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-[420px_1fr] lg:items-center">
          <div className="relative overflow-hidden rounded-[30px] border border-brand-ink/10 bg-gradient-to-br from-brand-mist to-white p-5">
            <div className="absolute left-5 top-5 flex gap-2">
              <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-ocean">
                {product.category}
              </span>
            </div>

            <div className="relative mt-12 aspect-[4/3] overflow-hidden rounded-[24px] bg-white">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 420px"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              <Link
                href="/"
                className="inline-flex items-center rounded-full border border-brand-ink/10 bg-white/70 px-4 py-2 text-sm text-brand-slate transition hover:border-brand-ocean/30 hover:text-brand-ink"
              >
                Voltar para a busca
              </Link>

              <div>
                <h1 className="text-4xl font-semibold text-brand-ink">
                  {product.name}
                </h1>
                <p className="mt-4 max-w-3xl text-lg leading-8 text-brand-slate">
                  {product.description}
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-[22px] border border-brand-ink/10 bg-brand-ink p-5 text-white">
                <p className="text-xs uppercase tracking-[0.2em] text-white/70">
                  Preco base
                </p>
                <p className="mt-2 text-2xl font-semibold">
                  R$ {product.price.toFixed(2)}
                </p>
                <p className="mt-1 text-sm text-white/70">por {product.unit}</p>
              </div>

              <div className="rounded-[22px] border border-brand-ink/10 bg-white/80 p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-brand-slate">
                  Materiais
                </p>
                <p className="mt-2 text-sm leading-7 text-brand-ink">
                  {product.materials.join(", ")}
                </p>
              </div>

              <div className="rounded-[22px] border border-brand-ink/10 bg-white/80 p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-brand-slate">
                  Uso principal
                </p>
                <p className="mt-2 text-sm leading-7 text-brand-ink">
                  {product.applications[0]}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {product.characteristics.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-brand-ocean/10 px-3 py-2 text-sm text-brand-ocean"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
