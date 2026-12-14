import Link from "next/link";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { ARTICULOS_RECOMENDADOS } from "@/lib/wikipedia";

export const metadata = {
  title: "Explorar | Booble",
  description:
    "Selección de artículos de informática, matemáticas y ciencia listos para consultar y guardar.",
};

/*
 * Índice de /explorar (Server Component estático).
 * Renderiza la rejilla en el servidor sin necesidad de JavaScript de cliente.
 */
export default function ExplorarPage() {
  return (
    <section className="space-y-6 motion-safe:animate-entrada-suave motion-reduce:animate-none">
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-bold tracking-tight text-tinta dark:text-niebla">
          Explorar artículos recomendados
        </h1>
        <p className="max-w-2xl text-base text-tinta-suave dark:text-niebla-suave">
          Elige un tema de la colección inicial o usa la barra superior para consultar
          cualquier entrada de la Wikipedia en español.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {ARTICULOS_RECOMENDADOS.map((articulo) => (
          <Link
            key={articulo.slug}
            href={`/explorar/${encodeURIComponent(articulo.slug)}`}
            className="group block rounded-card focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-cobalto focus-visible:ring-offset-2 focus-visible:ring-offset-papel dark:focus-visible:ring-cian dark:focus-visible:ring-offset-pizarra"
          >
            <Card className="flex h-full flex-col justify-between gap-4 group-hover:border-cobalto dark:group-hover:border-cian">
              <div className="space-y-3">
                <Badge variante="acento">{articulo.categoria}</Badge>
                <h2 className="font-display text-xl font-bold text-tinta transition duration-200 group-hover:text-cobalto dark:text-niebla dark:group-hover:text-cian">
                  {articulo.titulo}
                </h2>
                <p className="text-sm leading-relaxed text-tinta-suave dark:text-niebla-suave">
                  {articulo.resumen}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-cobalto dark:text-cian">
                Abrir artículo
                <span
                  aria-hidden="true"
                  className="transition duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </span>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
