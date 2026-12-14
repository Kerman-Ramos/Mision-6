import Card from "@/components/ui/Card";

/*
 * loading.jsx (Server Component):
 * Next.js envuelve automáticamente la página de la ruta en un Suspense
 * y muestra este esqueleto mientras resuelve el fetch a Wikipedia.
 */
export default function LoadingArticulo() {
  return (
    <div
      role="status"
      aria-label="Cargando artículo de Wikipedia"
      className="grid grid-cols-1 gap-6 animate-pulse lg:grid-cols-12"
    >
      <Card className="space-y-5 lg:col-span-8">
        <div className="h-6 w-44 rounded-pill bg-borde-claro/60 dark:bg-borde-oscuro" />
        <div className="h-10 w-3/4 rounded-lg bg-borde-claro/70 dark:bg-borde-oscuro" />
        <div className="h-5 w-1/2 rounded-lg bg-borde-claro/50 dark:bg-borde-oscuro" />
        <div className="h-56 w-full rounded-card bg-borde-claro/50 dark:bg-borde-oscuro" />
        <div className="space-y-2.5">
          <div className="h-4 w-full rounded bg-borde-claro/60 dark:bg-borde-oscuro" />
          <div className="h-4 w-11/12 rounded bg-borde-claro/60 dark:bg-borde-oscuro" />
          <div className="h-4 w-4/5 rounded bg-borde-claro/60 dark:bg-borde-oscuro" />
        </div>
      </Card>

      <Card className="space-y-4 lg:col-span-4">
        <div className="h-6 w-36 rounded bg-borde-claro/70 dark:bg-borde-oscuro" />
        <div className="h-28 w-full rounded-card bg-borde-claro/50 dark:bg-borde-oscuro" />
        <div className="h-11 w-full rounded-pill bg-borde-claro/70 dark:bg-borde-oscuro" />
      </Card>
    </div>
  );
}
