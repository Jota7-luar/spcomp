import type { SearchMatch } from "@/lib/search";
import { ProductCard } from "@/components/product-card";

type ProductGridProps = {
  results: SearchMatch[];
  query: string;
};

export function ProductGrid({ results, query }: ProductGridProps) {
  if (results.length === 0) {
    return (
      <section className="shell mt-8" id="catalogo">
        <div className="section-card rounded-[30px] px-6 py-10 text-center">
          <span className="eyebrow">Nenhum produto encontrado</span>
          <h2 className="mt-4 text-3xl font-semibold text-brand-ink">
            Nenhum item aderente para &quot;{query}&quot;
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-brand-slate">
            Tente buscar por aplicacao, material ou caracteristica funcional.
            Exemplo: &quot;vedacao para bomba&quot; ou &quot;isolamento
            termico&quot;.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="shell mt-8 pb-16" id="catalogo">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="eyebrow">
            {query ? "Busca inteligente ativa" : "Catalogo em destaque"}
          </span>
          <h2 className="mt-3 text-3xl font-semibold text-brand-ink">
            {query
              ? `${results.length} resultados relevantes para "${query}"`
              : "Selecao inicial para demonstracao"}
          </h2>
        </div>

        <p className="max-w-xl text-sm leading-6 text-brand-slate">
          {query
            ? "O primeiro card recebe maior destaque como resultado mais compativel com a intencao pesquisada."
            : "Sem consulta ativa, o sistema apresenta itens com apelo comercial e cobertura de diferentes usos tecnicos."}
        </p>
      </div>

      <div className="grid gap-6">
        {results.map((match, index) => (
          <ProductCard
            key={match.product.id}
            match={match}
            featured={index === 0 && Boolean(query)}
          />
        ))}
      </div>
    </section>
  );
}
