import Boton from "@/components/ui/Boton";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

/*
 * Página 404 global (Server Component).
 * Next.js la sirve automáticamente ante cualquier URL inexistente de la app.
 */
export default function NotFoundGlobal() {
  return (
    <Card
      as="section"
      className="mx-auto max-w-xl space-y-5 text-center"
    >
      <Badge variante="neutro">Error 404</Badge>
      <h1 className="font-display text-3xl font-bold tracking-tight text-tinta dark:text-niebla">
        Página no encontrada
      </h1>
      <p className="text-sm leading-relaxed text-tinta-suave dark:text-niebla-suave">
        La ruta que intentas visitar no existe en Booble. Vuelve a la portada o explora
        los artículos recomendados.
      </p>
      <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
        <Boton href="/">Volver al inicio</Boton>
        <Boton href="/explorar" variante="secundario">
          Ir a Explorar
        </Boton>
      </div>
    </Card>
  );
}
