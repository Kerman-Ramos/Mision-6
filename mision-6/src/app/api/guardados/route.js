import { NextResponse } from "next/server";
import { esquemaCrearGuardado } from "@/lib/schemas";
import { crearGuardado, obtenerGuardados } from "@/lib/guardados";

/*
 * GET /api/guardados
 * Devuelve todos los artículos del cuaderno personal (HTTP 200).
 */
export async function GET() {
  try {
    const guardados = obtenerGuardados();
    return NextResponse.json({ guardados }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Error interno al leer el cuaderno." },
      { status: 500 },
    );
  }
}

/*
 * POST /api/guardados
 * Crea un artículo guardado en globalThis:
 * - 400: JSON malformado, validación Zod fallida o artículo duplicado.
 * - 201: artículo creado correctamente.
 * - 500: error inesperado del servidor.
 */
export async function POST(request) {
  let cuerpo;
  try {
    cuerpo = await request.json();
  } catch {
    return NextResponse.json(
      { error: "El cuerpo de la petición debe ser JSON válido." },
      { status: 400 },
    );
  }

  const validacion = esquemaCrearGuardado.safeParse(cuerpo);
  if (!validacion.success) {
    return NextResponse.json(
      { error: validacion.error.issues[0]?.message ?? "Datos de artículo inválidos." },
      { status: 400 },
    );
  }

  try {
    const creado = crearGuardado(validacion.data);

    if (!creado) {
      return NextResponse.json(
        { error: "Este artículo ya está guardado en tu cuaderno." },
        { status: 400 },
      );
    }

    return NextResponse.json({ guardado: creado }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Error interno al guardar el artículo." },
      { status: 500 },
    );
  }
}
