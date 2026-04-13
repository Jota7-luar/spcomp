import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

export default function NotFound() {
  return (
    <main className="pb-10">
      <SiteHeader />
      <section className="shell mt-8">
        <div className="section-card rounded-[30px] px-6 py-12 text-center">
          <span className="eyebrow">Produto nao encontrado</span>
          <h1 className="mt-4 text-3xl font-semibold text-brand-ink">
            Este item nao existe no catalogo demonstrativo.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-brand-slate">
            Volte para a busca principal e explore o catalogo usando linguagem
            natural.
          </p>
          <Link
            className="mt-6 inline-flex rounded-full bg-brand-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-ocean"
            href="/"
          >
            Retornar a homepage
          </Link>
        </div>
      </section>
    </main>
  );
}
