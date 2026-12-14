/*
 * Almacén en memoria guardado en globalThis:
 * - Sobrevive al recargado en caliente (HMR) durante npm run dev.
 * - No usa fs.writeFile, por lo que funciona en despliegue serverless (Vercel).
 * - Todas las mutaciones son inmutables (spread, map, filter).
 */

const GUARDADOS_INICIALES = [
  {
    slug: "JavaScript",
    titulo: "JavaScript",
    descripcion: "Lenguaje de programación interpretado orientado a la web",
    nota: "Repasar el bucle de eventos, promesas async/await y la frontera entre código de servidor y cliente en Next.js 16.",
    guardadoEn: "2026-11-10T10:00:00.000Z",
  },
  {
    slug: "Teorema_de_Pitágoras",
    titulo: "Teorema de Pitágoras",
    descripcion: "Relación métrica fundamental en triángulos rectángulos",
    nota: "Base de la distancia euclídea en R^n; útil al modelar métricas vectoriales y geometría computacional.",
    guardadoEn: "2026-11-12T16:30:00.000Z",
  },
  {
    slug: "Agujero_negro",
    titulo: "Agujero negro",
    descripcion: "Región finita del espacio-tiempo con gravedad extrema",
    nota: "Revisar el radio de Schwarzschild y la definición de horizonte de sucesos en relatividad general.",
    guardadoEn: "2026-11-14T18:15:00.000Z",
  },
];

/*
 * Normaliza un slug decodificando caracteres percent-encoded (tildes como %C3%A1)
 * y sustituyendo espacios por guiones bajos para comparar siempre con la misma clave.
 */
export function normalizarSlug(slugBruto) {
  const texto = typeof slugBruto === "string" ? slugBruto.trim() : "";
  try {
    return decodeURIComponent(texto).replaceAll(" ", "_");
  } catch {
    return texto.replaceAll(" ", "_");
  }
}

function obtenerAlmacen() {
  if (!globalThis.__boobleGuardados) {
    globalThis.__boobleGuardados = GUARDADOS_INICIALES.map((item) => ({ ...item }));
  }
  return globalThis.__boobleGuardados;
}

export function obtenerGuardados() {
  return [...obtenerAlmacen()];
}

export function obtenerGuardadoPorSlug(slug) {
  const clave = normalizarSlug(slug).toLowerCase();
  return obtenerAlmacen().find((item) => item.slug.toLowerCase() === clave) ?? null;
}

export function estaGuardado(slug) {
  return obtenerGuardadoPorSlug(slug) !== null;
}

export function crearGuardado({ slug, titulo, descripcion, nota }) {
  const slugLimpio = normalizarSlug(slug);

  if (estaGuardado(slugLimpio)) {
    return null;
  }

  const nuevo = {
    slug: slugLimpio,
    titulo,
    descripcion,
    nota,
    guardadoEn: new Date().toISOString(),
  };

  // Actualización inmutable: nuevo array con el elemento añadido al principio
  globalThis.__boobleGuardados = [nuevo, ...obtenerAlmacen()];
  return nuevo;
}

export function actualizarNotaGuardado(slug, nuevaNota) {
  const clave = normalizarSlug(slug).toLowerCase();
  const actual = obtenerGuardadoPorSlug(slug);

  if (!actual) {
    return null;
  }

  const actualizado = {
    ...actual,
    nota: nuevaNota,
  };

  // Actualización inmutable con map()
  globalThis.__boobleGuardados = obtenerAlmacen().map((item) =>
    item.slug.toLowerCase() === clave ? actualizado : item,
  );

  return actualizado;
}

export function eliminarGuardado(slug) {
  const clave = normalizarSlug(slug).toLowerCase();
  const actual = obtenerGuardadoPorSlug(slug);

  if (!actual) {
    return null;
  }

  // Actualización inmutable con filter()
  globalThis.__boobleGuardados = obtenerAlmacen().filter(
    (item) => item.slug.toLowerCase() !== clave,
  );

  return actual;
}
