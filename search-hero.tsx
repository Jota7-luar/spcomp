"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type SearchHeroProps = {
  initialQuery: string;
  suggestedQueries: string[];
};

export function SearchHero({
  initialQuery,
  suggestedQueries
}: SearchHeroProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  function submitSearch(nextQuery: string) {
    const formatted = nextQuery.trim();
    router.push(formatted ? `/?q=${encodeURIComponent(formatted)}` : "/");
  }

  return (
    <section className="shell mt-6">
      <div className="section-card hero-grid relative overflow-hidden rounded-[36px] px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div className="absolute inset-y-0 right-0 hidden w-1/3 bg-gradient-to-l from-brand-ocean/10 to-transparent lg:block" />

        <div className="relative grid gap-10 lg:grid-cols-[1.3fr_0.9fr] lg:items-end">
          <div className="space-y-6">
            <span className="eyebrow">Piloto de demonstracao B2B</span>

            <div className="max-w-3xl space-y-4">
              <h1 className="text-balance text-4xl font-semibold leading-tight text-brand-ink sm:text-5xl">
                Descoberta de produtos com linguagem natural para catalogos
                tecnicos.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-brand-slate">
                Uma experiencia projetada para parecer um sistema corporativo
                real: busca por intencao, priorizacao de aderencia e detalhes
                tecnicos prontos para apresentacao comercial.
              </p>
            </div>

            <form
              className="soft-ring flex flex-col gap-3 rounded-[28px] border border-white/80 bg-white/90 p-3 sm:flex-row"
              onSubmit={(event) => {
                event.preventDefault();
                submitSearch(query);
              }}
            >
              <input
                className="min-h-14 flex-1 rounded-[22px] border border-brand-ink/10 bg-brand-sand/40 px-5 text-base text-brand-ink outline-none transition placeholder:text-brand-slate/80 focus:border-brand-ocean/40 focus:bg-white"
                placeholder="Ex.: componente resistente a calor"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              <button
                className="min-h-14 rounded-[22px] bg-brand-ink px-6 text-base font-semibold text-white transition hover:bg-brand-ocean"
                type="submit"
              >
                Buscar produtos
              </button>
            </form>

            <div className="flex flex-wrap gap-3">
              {suggestedQueries.map((suggestion) => (
                <button
                  key={suggestion}
                  className="rounded-full border border-brand-ink/10 bg-white/70 px-4 py-2 text-sm text-brand-slate transition hover:border-brand-ocean/30 hover:bg-white hover:text-brand-ink"
                  type="button"
                  onClick={() => submitSearch(suggestion)}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 rounded-[28px] border border-brand-ink/10 bg-white/75 p-5">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-slate">
                Como o piloto simula IA
              </p>
              <p className="mt-3 text-lg font-semibold text-brand-ink">
                Rankeamento semantico simples e explicavel
              </p>
            </div>

            <div className="grid gap-3">
              {[
                "Leitura por nome, aplicacao, material e caracteristicas",
                "Mapeamento de intencoes como vedacao, calor e isolamento",
                "Resultado mais compativel destacado no topo da busca"
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-brand-ink/10 bg-brand-mist/70 px-4 py-3 text-sm leading-6 text-brand-ink"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
