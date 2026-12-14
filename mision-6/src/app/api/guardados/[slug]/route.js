import { NextResponse } from "next/server";
import { esquemaEditarNota } from "@/lib/schemas";
import { actualizarNotaGuardado, eliminarGuardado } from "@/lib/guardados";

/*
 * PATCH /api/guardados/[slug]
 * Actualiza la nota personal de un artículo guardado.
 * En Next.js 16, params es una Promise: await params es obligatorio.
 * - 400: JSON malformado o nota inválida según Zod.
 * - 404: el slug no existe en el cuaderno.
 * - 200: nota actualizada.
 */
export async function PATCH(request, { params }) {
  const { slug } = await params;

  let cuerpo;
  try {
    cuerpo = await request.json();
  } catch {
    return NextResponse.json(
      { error: "El cuerpo de la petición debe ser JSON válido." },
      { status: 400 },
    );
  }

  const validacion = esquemaEditarNota.safeParse(cuerpo);
  if (!validacion.success) {
    return NextResponse.json(
      { error: validacion.error.issues[0]?.message ?? "Nota inválida." },
      { status: 400 },
    );
  }

  try {
    const actualizado = actualizarNotaGuardado(slug, validacion.data.nota);

    if (!actualizado) {
      return NextResponse.json(
        { error: "El artículo solicitado no está en tu cuaderno." },
        { status: 404 },
      );
    }

    return NextResponse.json({ guardado: actualizado }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Error interno al actualizar la nota." },
      { status: 500 },
    );
  }
}

/*
 * DELETE /api/guardados/[slug]
 * Elimina un artículo del cuaderno personal:
 * - 404: el slug no existe.
 * - 200: eliminado correctamente.
 */
export async function DELETE(_request, { params }) {
  const { slug } = await params;

  try {
    const eliminado = eliminarGuardado(slug);

    if (!eliminado) {
      return NextResponse.json(
        { error: "El artículo solicitado no existe en tu cuaderno." },
        { status: 404 },
      );
    }

    return NextResponse.json({ eliminado }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Error interno al eliminar el artículo." },
      { status: 500 },
    );
  }
}
