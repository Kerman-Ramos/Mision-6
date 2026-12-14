import {
  esquemaRespuestaBusquedaWikipedia,
  esquemaResumenWikipedia,
} from "@/lib/schemas";
import { normalizarSlug } from "@/lib/guardados";

const CABECERAS_WIKIPEDIA = {
  "User-Agent": "BoobleNext/1.0",
  Accept: "application/json",
};

/*
 * Artículos recomendados de informática, matemáticas y ciencia.
 * Sus slugs corresponden a artículos reales de la Wikipedia en español.
 */
export const ARTICULOS_RECOMENDADOS = [
  {
    slug: "JavaScript",
    titulo: "JavaScript",
    categoria: "Informática",
    resumen:
      "Lenguaje de programación multiparadigma esencial para la web moderna, cliente y servidor.",
  },
  {
    slug: "Algoritmo",
    titulo: "Algoritmo",
    categoria: "Informática",
    resumen:
      "Conjunto finito y ordenado de instrucciones que resuelve un problema o realiza un cómputo.",
  },
  {
    slug: "Teorema_de_Pitágoras",
    titulo: "Teorema de Pitágoras",
    categoria: "Matemáticas",
    resumen:
      "Relación fundamental entre los catetos y la hipotenusa de todo triángulo rectángulo.",
  },
  {
    slug: "Número_primo",
    titulo: "Número primo",
    categoria: "Matemáticas",
    resumen:
      "Número natural mayor que 1 divisible únicamente por 1 y por sí mismo; pilar de la criptografía.",
  },
  {
    slug: "Agujero_negro",
    titulo: "Agujero negro",
    categoria: "Ciencia",
    resumen:
      "Región del espacio-tiempo cuya intensidad gravitatoria impide escapar incluso a la luz.",
  },
  {
    slug: "Inteligencia_artificial",
    titulo: "Inteligencia artificial",
    categoria: "Informática",
    resumen:
      "Disciplina dedicada a diseñar sistemas capaces de razonar, aprender y tomar decisiones.",
  },
];

/*
 * Búsqueda de artículos en Wikipedia en español (texto plano sin etiquetas HTML).
 * Se usa desde el Route Handler GET /api/buscar con cache: 'no-store' porque cada
 * consulta del usuario es dinámica y distinta.
 */
export async function buscarEnWikipedia(consulta) {
  const parametros = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: consulta,
    gsrlimit: "5",
    prop: "extracts",
    exintro: "1",
    explaintext: "1",
    exchars: "300",
    format: "json",
  });

  const url = `https://es.wikipedia.org/w/api.php?${parametros.toString()}`;

  const respuesta = await fetch(url, {
    headers: CABECERAS_WIKIPEDIA,
    cache: "no-store",
  });

  if (!respuesta.ok) {
    throw new Error(`Wikipedia respondió con estado ${respuesta.status}`);
  }

  const datosCrudos = await respuesta.json();
  const validacion = esquemaRespuestaBusquedaWikipedia.safeParse(datosCrudos);

  if (!validacion.success) {
    throw new Error("La respuesta de búsqueda de Wikipedia no cumple el formato esperado.");
  }

  const paginas = validacion.data.query?.pages;
  if (!paginas) {
    return [];
  }

  // Wikipedia devuelve un objeto indexado por pageid; ordenamos por relevancia (index)
  return Object.values(paginas)
    .toSorted((a, b) => (a.index ?? 99) - (b.index ?? 99))
    .slice(0, 5)
    .map((pagina) => ({
      id: pagina.pageid,
      titulo: pagina.title,
      slug: pagina.title.replaceAll(" ", "_"),
      extracto: pagina.extract || "Sin resumen disponible para este artículo.",
    }));
}

/*
 * Obtiene el resumen de un artículo concreto para /explorar/[slug].
 * Estrategia ISR (next: { revalidate: 3600 }): el conocimiento enciclopédico tolera
 * una ventana de caché de 1 hora, acelerando las lecturas sin saturar Wikipedia.
 * Devuelve null únicamente si Wikipedia responde 404 (para disparar notFound() en la página).
 */
export async function obtenerResumenArticulo(slugBruto) {
  const slugLimpio = normalizarSlug(slugBruto);
  const url = `https://es.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(slugLimpio)}`;

  const respuesta = await fetch(url, {
    headers: CABECERAS_WIKIPEDIA,
    next: { revalidate: 3600 },
  });

  if (respuesta.status === 404) {
    return null;
  }

  if (!respuesta.ok) {
    throw new Error(`No se pudo cargar el artículo de Wikipedia (HTTP ${respuesta.status}).`);
  }

  const datosCrudos = await respuesta.json();
  const validacion = esquemaResumenWikipedia.safeParse(datosCrudos);

  if (!validacion.success) {
    throw new Error("Los datos del artículo de Wikipedia tienen un formato inesperado.");
  }

  const datos = validacion.data;
  const slugCanonico = datos.titles?.canonical
    ? normalizarSlug(datos.titles.canonical)
    : slugLimpio;

  return {
    slug: slugCanonico,
    titulo: datos.title,
    descripcion: datos.description,
    extracto: datos.extract || "Este artículo no incluye un extracto resumido en Wikipedia.",
    imagen: datos.thumbnail?.source ?? null,
    urlWikipedia: datos.content_urls?.desktop?.page ?? null,
  };
}
