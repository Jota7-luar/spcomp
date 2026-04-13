import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="shell pt-5 sm:pt-6">
      <div className="panel rounded-[26px] px-5 py-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-ink text-sm font-bold uppercase tracking-[0.25em] text-white">
              SP
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-brand-slate">
                SP Compo
              </p>
              <p className="text-lg font-semibold text-brand-ink">
                Discovery Pilot
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-3 text-sm text-brand-slate">
            <Link
              className="rounded-full border border-brand-ink/10 bg-white/60 px-4 py-2 transition hover:border-brand-ocean/30 hover:text-brand-ink"
              href="/"
            >
              Busca inteligente
            </Link>
            <a
              className="rounded-full border border-brand-ink/10 bg-white/60 px-4 py-2 transition hover:border-brand-ocean/30 hover:text-brand-ink"
              href="/#catalogo"
            >
              Catalogo
            </a>
            <a
              className="rounded-full border border-brand-ink/10 bg-white/60 px-4 py-2 transition hover:border-brand-ocean/30 hover:text-brand-ink"
              href="/#explorar"
            >
              Casos de uso
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
