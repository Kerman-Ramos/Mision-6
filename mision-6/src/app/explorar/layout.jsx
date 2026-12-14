import Link from "next/link";
import Buscador from "@/components/Buscador";
import Card from "@/components/ui/Card";
import { ARTICULOS_RECOMENDADOS } from "@/lib/wikipedia";

/*
 * Layout anidado de /explorar/* (Server Component):
 * Envuelve tanto /explorar como cualquier ficha /explorar/[slug].
 * Al cambiar de artículo, esta barra superior NO se desmonta ni parpadea.
 */
export default function ExplorarLayout({ children }) {
  return (
    <div className="space-y-8">
      <Card as="section" aria-label="Barra de exploración rápida" className="space-y-4 p-5">
        <Buscador compacto />

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-tinta-suave dark:text-niebla-suave">
            Temas rápidos:
          </span>
          {ARTICULOS_RECOMENDADOS.map((tema) => (
            <Link
              key={tema.slug}
              href={`/explorar/${encodeURIComponent(tema.slug)}`}
              className="inline-flex min-h-9 items-center rounded-pill border border-borde-claro bg-papel px-3.5 py-1.5 text-xs font-semibold text-tinta transition duration-200 hover:border-cobalto hover:text-cobalto focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-cobalto dark:border-borde-oscuro dark:bg-pizarra dark:text-niebla dark:hover:border-cian dark:hover:text-cian dark:focus-visible:ring-cian"
            >
              {tema.titulo}
            </Link>
          ))}
        </div>
      </Card>

      {children}
    </div>
  );
}
