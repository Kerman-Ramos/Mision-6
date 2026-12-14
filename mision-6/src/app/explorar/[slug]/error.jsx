"use client";

/*
 * error.jsx SIEMPRE debe ser un Client Component en Next.js App Router
 * para capturar fallos en tiempo de ejecución y ofrecer el reintento con reset().
 */
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Boton from "@/components/ui/Boton";

export default function ErrorArticulo({ error, reset }) {
  return (
    <Card
      as="section"
      role="alert"
      className="mx-auto max-w-xl space-y-4 text-center"
    >
      <Badge variante="neutro">Error al cargar</Badge>
      <h1 className="font-display text-2xl font-bold text-tinta dark:text-niebla">
        No hemos podido obtener este artículo
      </h1>
      <p className="text-sm text-tinta-suave dark:text-niebla-suave">
        {error?.message || "Ha ocurrido un fallo inesperado al conectar con Wikipedia."}
      </p>
      <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
        <Boton type="button" onClick={reset}>
          Reintentar
        </Boton>
        <Boton href="/explorar" variante="secundario">
          Volver a Explorar
        </Boton>
      </div>
    </Card>
  );
}
