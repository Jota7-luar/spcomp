export function CatalogInsights() {
  const cards = [
    {
      title: "Busca orientada por intencao",
      text: "A interface traduz linguagem natural em priorizacao simples por aderencia de uso, material e contexto industrial."
    },
    {
      title: "Detalhe tecnico pronto para venda",
      text: "Cada item exibe especificacoes, aplicacoes e produtos relacionados para sustentar a conversa comercial."
    },
    {
      title: "Sensacao de plataforma escalavel",
      text: "O piloto foi desenhado para parecer um sistema corporativo premium, mesmo com dados locais mockados."
    }
  ];

  return (
    <section className="shell mt-8" id="explorar">
      <div className="grid gap-5 lg:grid-cols-3">
        {cards.map((card) => (
          <article
            key={card.title}
            className="section-card rounded-[28px] px-6 py-6"
          >
            <p className="text-lg font-semibold text-brand-ink">{card.title}</p>
            <p className="mt-3 text-base leading-7 text-brand-slate">
              {card.text}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
