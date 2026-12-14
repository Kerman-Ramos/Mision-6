import Link from "next/link";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Boton from "@/components/ui/Boton";
import AccionesGuardado from "@/components/AccionesGuardado";
import { obtenerGuardados } from "@/lib/guardados";

export const metadata = {
  title: "Mi cuaderno | Booble",
  description:
    "Biblioteca personal de artículos guardados con tus notas de estudio editables.",
};

/*
 * force-dynamic obliga a renderizar esta ruta en el servidor en cada petición (SSR),
 * garantizando que el cuaderno refleje siempre el estado actual de globalThis
 * sin quedarse congelado con datos del build.
 */
export const dynamic = "force-dynamic";

function formatearFecha(iso) {
  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

/*
 * Cuaderno de guardados (Server Component):
 * Lee los artículos directamente desde src/lib/guardados.js (SIN fetch a localhost),
 * pinta todas las tarjetas en servidor y delega solo editar/eliminar a <AccionesGuardado />.
 */
export default function GuardadosPage() {
  const guardados = obtenerGuardados();

  return (
    <section className="space-y-8 motion-safe:animate-entrada-suave motion-reduce:animate-none">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <Badge variante="acento">
            {guardados.length}{" "}
            {guardados.length === 1 ? "artículo guardado" : "artículos guardados"}
          </Badge>
          <h1 className="font-display text-3xl font-bold tracking-tight text-tinta dark:text-niebla">
            Mi cuaderno de conocimiento
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-tinta-suave sm:text-base dark:text-niebla-suave">
            Gestiona tus artículos de estudio guardados: abre su ficha completa, actualiza
            tus apuntes o elimina los que ya hayas dominado.
          </p>
        </div>

        <Boton href="/explorar" variante="secundario">
          Explorar más artículos
        </Boton>
      </header>

      {guardados.length === 0 ? (
        <Card className="mx-auto max-w-xl space-y-4 text-center">
          <h2 className="font-display text-xl font-bold text-tinta dark:text-niebla">
            Tu cuaderno está vacío
          </h2>
          <p className="text-sm text-tinta-suave dark:text-niebla-suave">
            Busca cualquier tema en Booble y guárdalo con una nota personal para verlo
            aquí.
          </p>
          <div className="pt-2">
            <Boton href="/explorar">Ir a Explorar</Boton>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {guardados.map((articulo) => (
            <Card key={articulo.slug} className="flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge variante="neutro">
                    Guardado el {formatearFecha(articulo.guardadoEn)}
                  </Badge>
                  <Link
                    href={`/explorar/${encodeURIComponent(articulo.slug)}`}
                    className="text-xs font-semibold text-cobalto underline underline-offset-4 hover:text-cobalto-hover focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-cobalto dark:text-cian dark:hover:text-cian-hover dark:focus-visible:ring-cian"
                  >
                    Ver ficha →
                  </Link>
                </div>

                <h2 className="font-display text-xl font-bold text-tinta dark:text-niebla">
                  <Link
                    href={`/explorar/${encodeURIComponent(articulo.slug)}`}
                    className="rounded hover:text-cobalto focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-cobalto dark:hover:text-cian dark:focus-visible:ring-cian"
                  >
                    {articulo.titulo}
                  </Link>
                </h2>

                {articulo.descripcion && (
                  <p className="text-xs font-medium text-tinta-suave dark:text-niebla-suave">
                    {articulo.descripcion}
                  </p>
                )}

                <blockquote className="rounded-card border-l-4 border-cobalto bg-papel p-3.5 text-sm leading-relaxed text-tinta dark:border-cian dark:bg-pizarra dark:text-niebla">
                  {articulo.nota}
                </blockquote>
              </div>

              <AccionesGuardado
                slug={articulo.slug}
                titulo={articulo.titulo}
                notaInicial={articulo.nota}
              />
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
