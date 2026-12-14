import Link from "next/link";
import Buscador from "@/components/Buscador";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Boton from "@/components/ui/Boton";
import { ARTICULOS_RECOMENDADOS } from "@/lib/wikipedia";

/*
 * Portada (Server Component, renderizado estático SSG en build).
 * Renderiza toda la estructura en servidor y deja únicamente <Buscador /> en cliente.
 */
export default function HomePage() {
  return (
    <div className="space-y-12 motion-safe:animate-entrada-suave motion-reduce:animate-none">
      <section className="mx-auto flex max-w-3xl flex-col items-center space-y-6 text-center">
        <Badge variante="acento">Informática · Matemáticas · Ciencia</Badge>

        <img src="/Logo.png" alt="Logotipo de Booble" className="h-16 w-auto sm:h-20" />

        <div className="space-y-3">
          <h1 className="font-display text-3xl font-bold tracking-tight text-tinta sm:text-5xl dark:text-niebla">
            Explora el conocimiento y construye tu cuaderno de estudio
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-tinta-suave sm:text-lg dark:text-niebla-suave">
            Consulta artículos reales de Wikipedia sin ruido, abre enlaces directos con
            seguridad y guarda tus notas personales en un solo lugar.
          </p>
        </div>

        <div className="w-full pt-2 text-left">
          <Buscador />
        </div>

        <div className="flex w-full flex-col justify-center gap-3 pt-2 sm:w-auto sm:flex-row">
          <Boton href="/explorar" tamano="lg">
            Explorar temas recomendados
          </Boton>
          <Boton href="/guardados" variante="secundario" tamano="lg">
            Abrir mi cuaderno
          </Boton>
        </div>
      </section>

      <section aria-labelledby="titulo-accesos" className="space-y-5">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2
              id="titulo-accesos"
              className="font-display text-2xl font-bold tracking-tight text-tinta dark:text-niebla"
            >
              Accesos directos de estudio
            </h2>
            <p className="text-sm text-tinta-suave dark:text-niebla-suave">
              Entra directamente a fichas verificadas de informática, matemáticas y ciencia.
            </p>
          </div>
          <Link
            href="/explorar"
            className="text-sm font-semibold text-cobalto underline underline-offset-4 hover:text-cobalto-hover focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-cobalto dark:text-cian dark:hover:text-cian-hover dark:focus-visible:ring-cian"
          >
            Ver sección Explorar
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ARTICULOS_RECOMENDADOS.map((articulo) => (
            <Link
              key={articulo.slug}
              href={`/explorar/${encodeURIComponent(articulo.slug)}`}
              className="group block rounded-card focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-cobalto focus-visible:ring-offset-2 focus-visible:ring-offset-papel dark:focus-visible:ring-cian dark:focus-visible:ring-offset-pizarra"
            >
              <Card className="flex h-full flex-col justify-between gap-4 group-hover:border-cobalto dark:group-hover:border-cian">
                <div className="space-y-3">
                  <Badge variante="neutro">{articulo.categoria}</Badge>
                  <h3 className="font-display text-lg font-bold text-tinta transition duration-200 group-hover:text-cobalto dark:text-niebla dark:group-hover:text-cian">
                    {articulo.titulo}
                  </h3>
                  <p className="text-sm leading-relaxed text-tinta-suave dark:text-niebla-suave">
                    {articulo.resumen}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-cobalto dark:text-cian">
                  Leer ficha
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
    </div>
  );
}
