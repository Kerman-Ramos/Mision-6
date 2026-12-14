/*
 * Detecta si el texto introducido en el buscador es una URL navegable y segura.
 * Rechaza espacios, esquemas peligrosos (como javascript:) y cadenas sin dominio válido.
 * Devuelve la URL normalizada con protocolo https:// (o http:// si ya lo traía), o null si no es URL.
 */
export function normalizarURLSegura(texto) {
  const limpio = typeof texto === "string" ? texto.trim() : "";

  if (!limpio || /\s/.test(limpio)) {
    return null;
  }

  // Bloqueo explícito de esquemas no HTTP(S) como javascript:, data:, file:
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(limpio) && !/^https?:\/\//i.test(limpio)) {
    return null;
  }

  const candidata = /^https?:\/\//i.test(limpio) ? limpio : `https://${limpio}`;

  try {
    const parsed = new URL(candidata);

    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }

    // Exigimos al menos un punto en el dominio y un TLD de mínimo 2 letras
    const partesHost = parsed.hostname.split(".");
    const tld = partesHost.at(-1) ?? "";
    const hostValido =
      partesHost.length >= 2 &&
      partesHost.every((parte) => parte.length > 0) &&
      /^[a-zA-Z]{2,}$/.test(tld);

    if (!hostValido) {
      return null;
    }

    return parsed.href;
  } catch {
    return null;
  }
}

/*
 * Predicado booleano que indica si un texto corresponde a una URL válida y segura.
 */
export function esURL(texto) {
  return normalizarURLSegura(texto) !== null;
}

/*
 * Verifica que un enlace externo (por ejemplo a Wikipedia) utilice estrictamente https://.
 */
export function esEnlaceSeguroHttps(url) {
  if (typeof url !== "string") return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}
