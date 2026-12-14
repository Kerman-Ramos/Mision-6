"use client";

/*
 * Client Component hoja para editar nota (PATCH) y eliminar (DELETE) en /guardados.
 * La tarjeta y el listado completo siguen renderizándose en el servidor;
 * solo estos controles interactivos cruzan al cliente.
 */
import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import Boton from "@/components/ui/Boton";
import { esquemaEditarNota } from "@/lib/schemas";

export default function AccionesGuardado({ slug, titulo, notaInicial }) {
  const router = useRouter();
  const idCampo = useId();
  const idError = useId();

  const [editando, setEditando] = useState(false);
  const [nota, setNota] = useState(notaInicial);
  const [procesando, setProcesando] = useState(false);
  const [error, setError] = useState("");
  const [estado, setEstado] = useState("");

  async function manejarEdicion(evento) {
    evento.preventDefault();
    setError("");
    setEstado("");

    const validacion = esquemaEditarNota.safeParse({ nota });
    if (!validacion.success) {
      setError(validacion.error.issues[0]?.message ?? "La nota no es válida.");
      return;
    }

    setProcesando(true);
    try {
      const respuesta = await fetch(`/api/guardados/${encodeURIComponent(slug)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validacion.data),
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        setError(datos.error ?? "No se pudo actualizar la nota.");
        return;
      }

      setEditando(false);
      setEstado("Nota actualizada.");
      router.refresh();
    } catch {
      setError("Error de red al guardar los cambios.");
    } finally {
      setProcesando(false);
    }
  }

  async function manejarEliminacion() {
    const confirmado = window.confirm(
      `¿Seguro que quieres eliminar «${titulo}» de tu cuaderno?`,
    );
    if (!confirmado) return;

    setError("");
    setEstado("");
    setProcesando(true);

    try {
      const respuesta = await fetch(`/api/guardados/${encodeURIComponent(slug)}`, {
        method: "DELETE",
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        setError(datos.error ?? "No se pudo eliminar el artículo.");
        return;
      }

      // Refresca el Server Component /guardados para retirar la tarjeta eliminada
      router.refresh();
    } catch {
      setError("Error de red al eliminar el artículo.");
    } finally {
      setProcesando(false);
    }
  }

  return (
    <div className="space-y-3 border-t border-borde-claro pt-4 dark:border-borde-oscuro">
      {editando ? (
        <form onSubmit={manejarEdicion} className="space-y-3" noValidate>
          <div className="space-y-1.5">
            <label
              htmlFor={idCampo}
              className="block text-xs font-semibold uppercase tracking-wide text-tinta-suave dark:text-niebla-suave"
            >
              Editar nota de estudio
            </label>
            <textarea
              id={idCampo}
              rows={3}
              value={nota}
              onChange={(evento) => setNota(evento.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? idError : undefined}
              className="w-full rounded-card border border-borde-claro bg-papel p-3 text-sm text-tinta focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-cobalto dark:border-borde-oscuro dark:bg-pizarra dark:text-niebla dark:focus-visible:ring-cian"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Boton type="submit" tamano="sm" disabled={procesando}>
              {procesando ? "Guardando..." : "Guardar nota"}
            </Boton>
            <Boton
              type="button"
              variante="secundario"
              tamano="sm"
              disabled={procesando}
              onClick={() => {
                setNota(notaInicial);
                setError("");
                setEditando(false);
              }}
            >
              Cancelar
            </Boton>
          </div>
        </form>
      ) : (
        <div className="flex flex-wrap gap-2">
          <Boton
            type="button"
            variante="secundario"
            tamano="sm"
            disabled={procesando}
            onClick={() => {
              setNota(notaInicial);
              setEstado("");
              setError("");
              setEditando(true);
            }}
          >
            Editar nota
          </Boton>
          <Boton
            type="button"
            variante="fantasma"
            tamano="sm"
            disabled={procesando}
            onClick={manejarEliminacion}
            className="text-red-700 hover:bg-red-50 hover:text-red-800 dark:text-red-300 dark:hover:bg-red-950/60 dark:hover:text-red-200"
          >
            {procesando ? "Eliminando..." : "Eliminar"}
          </Boton>
        </div>
      )}

      {error && (
        <p
          id={idError}
          role="alert"
          className="text-xs font-medium text-red-700 dark:text-red-300"
        >
          {error}
        </p>
      )}

      {estado && !error && (
        <p
          role="status"
          className="text-xs font-medium text-emerald-700 dark:text-emerald-300"
        >
          {estado}
        </p>
      )}
    </div>
  );
}
