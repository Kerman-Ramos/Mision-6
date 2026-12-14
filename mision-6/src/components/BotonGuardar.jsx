"use client";

/*
 * Client Component hoja para guardar un artículo desde /explorar/[slug].
 * - Recibe únicamente props serializables desde el Server Component padre.
 * - Valida la nota con Zod v4, llama a POST /api/guardados y ejecuta router.refresh()
 *   para sincronizar los datos del servidor sin recargar la pestaña.
 */
import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import Boton from "@/components/ui/Boton";
import Badge from "@/components/ui/Badge";
import { esquemaCrearGuardado } from "@/lib/schemas";

export default function BotonGuardar({
  slug,
  titulo,
  descripcion,
  yaGuardado,
}) {
  const router = useRouter();
  const idNota = useId();
  const idError = useId();

  const [nota, setNota] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");
  const [mensajeExito, setMensajeExito] = useState("");
  const [guardadoLocal, setGuardadoLocal] = useState(yaGuardado);

  const estaEnCuaderno = yaGuardado || guardadoLocal;

  async function manejarGuardado(evento) {
    evento.preventDefault();
    setError("");
    setMensajeExito("");

    const payload = { slug, titulo, descripcion, nota };
    const validacion = esquemaCrearGuardado.safeParse(payload);

    if (!validacion.success) {
      setError(validacion.error.issues[0]?.message ?? "Revisa los datos de tu nota.");
      return;
    }

    setEnviando(true);
    try {
      const respuesta = await fetch("/api/guardados", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validacion.data),
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        setError(datos.error ?? "No se pudo guardar el artículo.");
        return;
      }

      setGuardadoLocal(true);
      setNota("");
      setMensajeExito("Artículo guardado en tu cuaderno.");
      // Sincroniza el Server Component para reflejar el nuevo estado del almacén
      router.refresh();
    } catch {
      setError("Error de red al guardar el artículo.");
    } finally {
      setEnviando(false);
    }
  }

  if (estaEnCuaderno) {
    return (
      <div className="space-y-4">
        <Badge variante="solido">Guardado en tu cuaderno</Badge>
        <p className="text-sm leading-relaxed text-tinta-suave dark:text-niebla-suave">
          Este artículo ya forma parte de tu biblioteca personal. Puedes editar tu nota
          de estudio o eliminarlo desde tu cuaderno.
        </p>
        {mensajeExito && (
          <p
            role="status"
            className="text-sm font-medium text-emerald-700 dark:text-emerald-300"
          >
            {mensajeExito}
          </p>
        )}
        <Boton href="/guardados" variante="secundario" className="w-full">
          Ir a mi cuaderno
        </Boton>
      </div>
    );
  }

  return (
    <form onSubmit={manejarGuardado} className="space-y-4" noValidate>
      <div className="space-y-2">
        <label
          htmlFor={idNota}
          className="block text-sm font-semibold text-tinta dark:text-niebla"
        >
          Nota personal de estudio
        </label>
        <textarea
          id={idNota}
          name="nota"
          rows={4}
          value={nota}
          onChange={(evento) => setNota(evento.target.value)}
          placeholder="Apunta la idea clave, fórmula o duda a repasar..."
          aria-invalid={Boolean(error)}
          aria-describedby={error ? idError : undefined}
          className="w-full rounded-card border border-borde-claro bg-papel p-3 text-sm text-tinta placeholder:text-tinta-suave/70 transition duration-200 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-cobalto dark:border-borde-oscuro dark:bg-pizarra dark:text-niebla dark:placeholder:text-niebla-suave/70 dark:focus-visible:ring-cian"
        />
      </div>

      {error && (
        <p
          id={idError}
          role="alert"
          className="rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-xs font-medium text-red-800 dark:border-red-900 dark:bg-red-950/60 dark:text-red-200"
        >
          {error}
        </p>
      )}

      <Boton type="submit" disabled={enviando} className="w-full">
        {enviando ? "Guardando..." : "Guardar en mi cuaderno"}
      </Boton>
    </form>
  );
}
