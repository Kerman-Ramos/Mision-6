import { NextResponse } from "next/server";
import { esquemaBusqueda } from "@/lib/schemas";
import { buscarEnWikipedia } from "@/lib/wikipedia";

/*
 * GET /api/buscar?q=...
 * Puerta HTTP propia consumida por <Buscador />:
 * - 400: consulta ausente o inválida según Zod.
 * - 404: Wikipedia respondió bien pero sin artículos coincidentes.
 * - 200: devuelve hasta 5 resultados limpios.
 * - 500: fallo de comunicación o formato inesperado en Wikipedia.
 */
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") ?? "";

  const validacion = esquemaBusqueda.safeParse({ q });
  if (!validacion.success) {
    return NextResponse.json(
      { error: validacion.error.issues[0]?.message ?? "Parámetro de búsqueda inválido." },
      { status: 400 },
    );
  }

  try {
    const resultados = await buscarEnWikipedia(validacion.data.q);

    if (resultados.length === 0) {
      return NextResponse.json(
        { error: `No se encontraron artículos para «${validacion.data.q}».` },
        { status: 404 },
      );
    }

    return NextResponse.json({ resultados }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "No se pudo consultar Wikipedia en este momento." },
      { status: 500 },
    );
  }
}
