import Link from "next/link";
import { notFound } from "next/navigation";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Boton from "@/components/ui/Boton";
import BotonGuardar from "@/components/BotonGuardar";
import { obtenerResumenArticulo } from "@/lib/wikipedia";
import { estaGuardado } from "@/lib/guardados";
import { esEnlaceSeguroHttps } from "@/lib/url";

/*
 * Metadatos SEO dinámicos por artículo (Next.js 16: await params obligatorio).
 * Next.js deduplica la llamada fetch con el mismo slug durante el render de la página.
 */
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const articulo = await obtenerResumenArticulo(slug);

  if (!articulo) {
    return {
      title: "Artículo no encontrado | Booble",
      description: "No existe ningún artículo con ese identificador en Wikipedia.",
    };
  }

  return {
    title: `${articulo.titulo} | Booble`,
    description:
      articulo.descripcion || articulo.extracto.slice(0, 155),
  };
}

/*
 * Ficha dinámica de artículo (Server Component).
 * - Lee params de forma asíncrona (await params).
 * - Consulta Wikipedia en servidor con ISR (revalidate: 3600 en src/lib/wikipedia.js).
 * - Si Wikipedia responde 404, dispara notFound() para emitir un 404 HTTP real.
 * - Comprueba en servidor si el artículo ya existe en el cuaderno (src/lib/guardados.js).
 */
export default async function ArticuloPage({ params }) {
  const { slug } = await params;
  const articulo = await obtenerResumenArticulo(slug);

  if (!articulo) {
    notFound();
  }

  const yaGuardado = estaGuardado(articulo.slug);
  const enlaceWikipediaSeguro = esEnlaceSeguroHttps(articulo.urlWikipedia)
    ? articulo.urlWikipedia
    : null;

  return (
    <div className="space-y-6 motion-safe:animate-entrada-suave motion-reduce:animate-none">
      <nav aria-label="Migas de pan" className="text-sm text-tinta-suave dark:text-niebla-suave">
        <Link
          href="/explorar"
          className="font-semibold text-cobalto underline underline-offset-4 hover:text-cobalto-hover focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-cobalto dark:text-cian dark:hover:text-cian-hover dark:focus-visible:ring-cian"
        >
          ← Volver a Explorar
        </Link>
      </nav>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Columna izquierda: contenido del artículo */}
        <Card as="article" className="space-y-6 lg:col-span-8">
          <header className="space-y-3">
            <Badge variante="acento">Wikipedia · Resumen verificado</Badge>
            <h1 className="font-display text-3xl font-bold tracking-tight text-tinta sm:text-4xl dark:text-niebla">
              {articulo.titulo}
            </h1>
            {articulo.descripcion && (
              <p className="text-base font-medium text-tinta-suave dark:text-niebla-suave">
                {articulo.descripcion}
              </p>
            )}
          </header>

          {articulo.imagen ? (
            <div className="overflow-hidden rounded-card border border-borde-claro bg-papel dark:border-borde-oscuro dark:bg-pizarra">
              <img
                src={articulo.imagen}
                alt={`Imagen ilustrativa de ${articulo.titulo}`}
                className="max-h-80 w-full object-contain"
              />
            </div>
          ) : (
            <div className="flex min-h-36 items-center justify-center rounded-card border border-dashed border-borde-claro bg-papel p-6 text-center dark:border-borde-oscuro dark:bg-pizarra">
              <p className="text-sm text-tinta-suave dark:text-niebla-suave">
                Este artículo de Wikipedia no incluye miniatura principal.
              </p>
            </div>
          )}

          <p className="text-base leading-relaxed text-tinta dark:text-niebla">
            {articulo.extracto}
          </p>

          {enlaceWikipediaSeguro && (
            <div className="border-t border-borde-claro pt-5 dark:border-borde-oscuro">
              <Boton
                href={enlaceWikipediaSeguro}
                variante="secundario"
                target="_blank"
                rel="noopener noreferrer"
              >
                Leer artículo completo en Wikipedia ↗
              </Boton>
            </div>
          )}
        </Card>

        {/* Columna derecha: tarjeta de guardado (solo alta; edición/borrado viven en /guardados) */}
        <aside className="lg:col-span-4">
          <Card destacada className="space-y-4">
            <div className="space-y-1">
              <h2 className="font-display text-lg font-bold text-tinta dark:text-niebla">
                Cuaderno personal
              </h2>
              <p className="text-xs text-tinta-suave dark:text-niebla-suave">
                Guarda este concepto con tu propia nota de estudio.
              </p>
            </div>

            <BotonGuardar
              slug={articulo.slug}
              titulo={articulo.titulo}
              descripcion={articulo.descripcion}
              yaGuardado={yaGuardado}
            />
          </Card>
        </aside>
      </div>
    </div>
  );
}
