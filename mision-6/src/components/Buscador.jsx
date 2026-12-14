"use client";

/*
 * Client Component porque gestiona estado local (useState), maneja onSubmit
 * y abre URLs externas seguras con window.open.
 * Actúa únicamente al enviar el formulario (sin búsqueda en vivo ni debounce).
 */
import { useId, useState } from "react";
import Link from "next/link";
import Boton from "@/components/ui/Boton";
import Card from "@/components/ui/Card";
import { esquemaBusqueda } from "@/lib/schemas";
import { normalizarURLSegura } from "@/lib/url";

export default function Buscador({ compacto = false }) {
  const idInput = useId();
  const idError = useId();

  const [consulta, setConsulta] = useState("");
  const [resultados, setResultados] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [avisoEstado, setAvisoEstado] = useState("");

  async function manejarEnvio(evento) {
    evento.preventDefault();
    setError("");
    setAvisoEstado("");

    // 1. Comprobación de URL directa segura antes de consultar Wikipedia
    const urlSegura = normalizarURLSegura(consulta);
    if (urlSegura) {
      setResultados([]);
      window.open(urlSegura, "_blank", "noopener,noreferrer");
      setAvisoEstado(`Enlace abierto en una nueva pestaña: ${urlSegura}`);
      return;
    }

    // 2. Validación cliente con Zod v4 (mismo esquema que el Route Handler)
    const validacion = esquemaBusqueda.safeParse({ q: consulta });
    if (!validacion.success) {
      setResultados([]);
      setError(validacion.error.issues[0]?.message ?? "Consulta inválida.");
      return;
    }

    // 3. Petición a nuestro Route Handler propio GET /api/buscar
    setCargando(true);
    try {
      const respuesta = await fetch(
        `/api/buscar?q=${encodeURIComponent(validacion.data.q)}`,
      );
      const datos = await respuesta.json();

      if (respuesta.status === 404) {
        setResultados([]);
        setAvisoEstado(
          datos.error ?? "No se encontraron artículos en Wikipedia para esa búsqueda.",
        );
        return;
      }

      if (!respuesta.ok) {
        setResultados([]);
        setError(datos.error ?? "No se pudo completar la búsqueda.");
        return;
      }

      setResultados(datos.resultados ?? []);
      setAvisoEstado(
        `Mostrando ${datos.resultados?.length ?? 0} resultados para «${validacion.data.q}».`,
      );
    } catch {
      setResultados([]);
      setError("Error de conexión al consultar el buscador de Booble.");
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="w-full space-y-4">
      <form
        onSubmit={manejarEnvio}
        role="search"
        aria-label="Buscador de conocimiento Booble"
        className="flex flex-col gap-3 sm:flex-row"
      >
        <div className="flex-1">
          <label htmlFor={idInput} className="sr-only">
            Buscar un concepto en Wikipedia o escribir una URL
          </label>
          <input
            id={idInput}
            type="search"
            name="q"
            value={consulta}
            onChange={(evento) => setConsulta(evento.target.value)}
            placeholder="Busca un tema (ej. Algoritmo) o escribe una URL (ej. mozilla.org)..."
            aria-invalid={Boolean(error)}
            aria-describedby={error ? idError : undefined}
            className="min-h-11 w-full rounded-pill border border-borde-claro bg-superficie px-5 py-2.5 text-sm text-tinta placeholder:text-tinta-suave/70 transition duration-200 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-cobalto focus-visible:ring-offset-2 focus-visible:ring-offset-papel dark:border-borde-oscuro dark:bg-pizarra-card dark:text-niebla dark:placeholder:text-niebla-suave/70 dark:focus-visible:ring-cian dark:focus-visible:ring-offset-pizarra"
          />
        </div>

        <Boton
          type="submit"
          tamano={compacto ? "md" : "lg"}
          disabled={cargando}
          className="shrink-0"
        >
          {cargando ? "Buscando..." : "Buscar"}
        </Boton>
      </form>

      {error && (
        <p
          id={idError}
          role="alert"
          className="rounded-card border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-800 dark:border-red-900 dark:bg-red-950/60 dark:text-red-200"
        >
          {error}
        </p>
      )}

      {cargando && (
        <p
          role="status"
          className="text-sm font-medium text-tinta-suave dark:text-niebla-suave"
        >
          Consultando artículos en Wikipedia...
        </p>
      )}

      {!cargando && avisoEstado && !error && (
        <p
          role="status"
          className="text-sm text-tinta-suave dark:text-niebla-suave"
        >
          {avisoEstado}
        </p>
      )}

      {resultados.length > 0 && (
        <Card as="section" aria-label="Resultados de búsqueda" className="p-4">
          <ul className="divide-y divide-borde-claro dark:divide-borde-oscuro">
            {resultados.map((item) => (
              <li key={item.id} className="py-3 first:pt-0 last:pb-0">
                <Link
                  href={`/explorar/${encodeURIComponent(item.slug)}`}
                  onClick={() => setResultados([])}
                  className="group block rounded-lg p-2 transition duration-200 hover:bg-papel focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-cobalto dark:hover:bg-pizarra dark:focus-visible:ring-cian"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-tinta transition duration-200 group-hover:text-cobalto dark:text-niebla dark:group-hover:text-cian">
                      {item.titulo}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="text-sm font-semibold text-cobalto transition duration-200 group-hover:translate-x-1 dark:text-cian"
                    >
                      →
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm text-tinta-suave dark:text-niebla-suave">
                    {item.extracto}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}
