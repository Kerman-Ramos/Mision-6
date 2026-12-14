import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Boton from "@/components/ui/Boton";

/*
 * 404 específico de la ruta /explorar/[slug] (Server Component).
 * Se muestra cuando obtenerResumenArticulo() devuelve null y la página ejecuta notFound().
 */
export default function ArticuloNoEncontrado() {
  return (
    <Card as="section" className="mx-auto max-w-xl space-y-5 text-center">
      <Badge variante="neutro">404 · Artículo no encontrado</Badge>
      <h1 className="font-display text-2xl font-bold tracking-tight text-tinta sm:text-3xl dark:text-niebla">
        Ese artículo no existe en Wikipedia
      </h1>
      <p className="text-sm leading-relaxed text-tinta-suave dark:text-niebla-suave">
        Revisa el nombre en la barra superior o elige uno de los temas recomendados para
        continuar explorando.
      </p>
      <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
        <Boton href="/explorar">Explorar recomendados</Boton>
        <Boton href="/guardados" variante="secundario">
          Ir a mi cuaderno
        </Boton>
      </div>
    </Card>
  );
}
