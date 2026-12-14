import { z } from "zod";

/*
 * Única fuente de verdad de validación con Zod v4.
 * Se comparte entre formularios cliente (feedback inmediato) y Route Handlers (seguridad en servidor).
 */

export const esquemaBusqueda = z.object({
  q: z
    .string({ error: "Escribe un término para buscar." })
    .trim()
    .min(2, { error: "Escribe al menos 2 caracteres para buscar." })
    .max(100, { error: "La búsqueda no puede superar los 100 caracteres." }),
});

export const esquemaCrearGuardado = z.object({
  slug: z
    .string({ error: "El identificador del artículo es obligatorio." })
    .trim()
    .min(1, { error: "El identificador del artículo no puede estar vacío." })
    .max(200, { error: "El identificador del artículo es demasiado largo." }),
  titulo: z
    .string({ error: "El título es obligatorio." })
    .trim()
    .min(1, { error: "El título no puede estar vacío." })
    .max(200, { error: "El título no puede superar los 200 caracteres." }),
  descripcion: z
    .string({ error: "La descripción debe ser texto." })
    .trim()
    .max(500, { error: "La descripción es demasiado larga." })
    .default(""),
  nota: z
    .string({ error: "La nota personal es obligatoria." })
    .trim()
    .min(3, { error: "Escribe una nota breve de al menos 3 caracteres." })
    .max(400, { error: "La nota no puede superar los 400 caracteres." }),
});

export const esquemaEditarNota = z.object({
  nota: z
    .string({ error: "La nota personal es obligatoria." })
    .trim()
    .min(3, { error: "La nota debe tener al menos 3 caracteres." })
    .max(400, { error: "La nota no puede superar los 400 caracteres." }),
});

/*
 * Validación defensiva de las respuestas externas de Wikipedia.
 * Garantiza que un cambio inesperado en la API no rompa el renderizado del servidor.
 */
export const esquemaResumenWikipedia = z.object({
  title: z.string({ error: "Falta el título en la respuesta de Wikipedia." }).min(1),
  description: z.string().optional().default(""),
  extract: z.string().optional().default(""),
  thumbnail: z
    .object({
      source: z.string(),
    })
    .optional(),
  titles: z
    .object({
      canonical: z.string().optional(),
    })
    .optional(),
  content_urls: z
    .object({
      desktop: z
        .object({
          page: z.string().optional(),
        })
        .optional(),
    })
    .optional(),
});

const esquemaPaginaBusquedaWikipedia = z.object({
  pageid: z.number(),
  title: z.string().min(1),
  index: z.number().optional(),
  extract: z.string().optional().default(""),
});

export const esquemaRespuestaBusquedaWikipedia = z.object({
  query: z
    .object({
      pages: z.record(z.string(), esquemaPaginaBusquedaWikipedia).optional(),
    })
    .optional(),
});
