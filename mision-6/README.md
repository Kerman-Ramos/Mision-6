# Booble — Explorador y Cuaderno de Conocimiento (M6 · Next.js 16)

Aplicación full-stack construida con **Next.js 16 (App Router)**, **React 19**, **JavaScript**, **Tailwind CSS v4 (CSS-first)** y **Zod v4**. Combina la consulta en servidor de artículos reales de la Wikipedia en español (informática, matemáticas y ciencia) con un cuaderno personal de notas gestionado mediante Route Handlers propios.

- **URL de producción (Vercel):** https://mision-7.vercel.app/

---

## Arquitectura Server vs. Client

Toda la aplicación se renderiza en el **servidor por defecto**. La directiva `'use client'` se limita estrictamente a las 6 hojas interactivas que requieren hooks de navegación, estado local, eventos del usuario o APIs del navegador (`localStorage`, `window.open`, `window.confirm`).

```text
src/app/layout.jsx (Server: metadata, navbar)
├── EnlaceActivo.jsx                 [Client: usePathname]
├── BotonTema.jsx                    [Client: localStorage + .dark]
├── src/app/page.jsx                 [Server: SSG]
│   └── Buscador.jsx                 [Client: submit -> GET /api/buscar]
├── src/app/explorar/layout.jsx      [Server: layout anidado persistente]
│   ├── Buscador.jsx                 [Client]
│   ├── src/app/explorar/page.jsx    [Server: SSG]
│   └── src/app/explorar/[slug]/     [Server: ISR revalidate 3600s + generateMetadata + notFound()]
│       ├── BotonGuardar.jsx         [Client: POST /api/guardados + router.refresh()]
│       ├── loading.jsx              [Server: esqueleto automático]
│       ├── not-found.jsx            [Server: 404 real]
│       └── error.jsx                [Client: error boundary con reset()]
└── src/app/guardados/page.jsx       [Server: force-dynamic, lectura directa de src/lib/guardados.js]
    └── AccionesGuardado.jsx         [Client: PATCH / DELETE + router.refresh()]
```

---

## Rutas y Route Handlers

| Ruta / Endpoint                | Tipo / Estrategia                  | Descripción y códigos HTTP                                                                                      |
| :----------------------------- | :--------------------------------- | :-------------------------------------------------------------------------------------------------------------- |
| `/`                            | Server Component (SSG)             | Portada minimalista de Booble y buscador híbrido.                                                               |
| `/explorar`                    | Server Component + layout anidado  | Rejilla de 6 temas recomendados y barra superior persistente.                                                   |
| `/explorar/[slug]`             | Server Component (ISR 3600 s)      | Ficha de Wikipedia con `await params`, `generateMetadata`, `notFound()`, `loading.jsx`, `error.jsx` y guardado. |
| `/guardados`                   | Server Component (`force-dynamic`) | Listado del cuaderno personal con edición y borrado en hojas cliente.                                           |
| `GET /api/buscar?q=...`        | Route Handler                      | Busca hasta 5 artículos en Wikipedia (`200`, `400`, `404`, `500`).                                              |
| `GET /api/guardados`           | Route Handler                      | Devuelve la lista de artículos guardados (`200`, `500`).                                                        |
| `POST /api/guardados`          | Route Handler                      | Valida con Zod y añade un artículo si no existe (`201`, `400`, `500`).                                          |
| `PATCH /api/guardados/[slug]`  | Route Handler (`await params`)     | Actualiza la nota de estudio de un artículo (`200`, `400`, `404`, `500`).                                       |
| `DELETE /api/guardados/[slug]` | Route Handler (`await params`)     | Elimina un artículo del cuaderno (`200`, `404`, `500`).                                                         |

---

## Comandos

```bash
npm install      # Instala dependencias (Next.js 16, React 19, Tailwind v4, Zod v4, clsx, tailwind-merge)
npm run dev      # Arranca el servidor local en http://localhost:3000
npm run lint     # Comprueba reglas de ESLint (0 errores)
npm run build    # Genera la compilación de producción y valida tipos/promesas de Next.js 16
npm run start    # Arranca la compilación de producción en local
```

---

## Limitación conocida en producción (Vercel / Serverless)

El cuaderno personal se almacena en memoria dentro de `globalThis` (`src/lib/guardados.js`) precargado con 3 artículos iniciales (`JavaScript`, `Teorema_de_Pitágoras` y `Agujero_negro`) para no depender de escritura a disco (`fs`). En desarrollo local los cambios persisten entre recargas en caliente (HMR) hasta reiniciar el servidor; en un despliegue **serverless** como Vercel, las instancias efímeras pueden reiniciarse o alternarse entre peticiones, provocando que los artículos creados/editados vuelvan al estado inicial. En un entorno de producción real esta capa se sustituiría por una base de datos persistente.

---

## Uso de IA

### Qué pedí

- Diseñar y generar la migración de Booble a Next.js 16 con App Router en JavaScript plano (`.jsx` para componentes/páginas y `.js` para lógica/Route Handlers), respetando los tokens de mi sistema visual en Tailwind CSS v4 (`@theme`, modo oscuro por clase y `cn()`).
- Integrar lectura real de Wikipedia en el servidor con caché ISR (`revalidate: 3600`), validación con Zod v4 y un CRUD propio en `src/app/api/guardados`.

### Qué cambié / supervisión

- Verifiqué que `params` se resolviera siempre con `await params` en `page.jsx`, `generateMetadata` y `api/guardados/[slug]/route.js` (requisito estricto de Next.js 16).
- Comprobé que ningún Server Component hiciera `fetch` contra `localhost` ni contuviera `'use client'`, empujando la directiva únicamente a las 6 hojas interactivas.
- Ajusté `Boton.jsx` para usar `<Link>` de `next/link` en rutas internas en lugar de `<a>`, y añadí decodificación de slugs (`decodeURIComponent`) para evitar `404` en artículos con tildes (`Teorema_de_Pitágoras`, `Número_primo`).
- Eliminé el aviso de ESLint de `<img>` en `eslint.config.mjs` y validé que `npm run lint` y `npm run build` pasaran sin errores ni valores arbitrarios `[...]` de Tailwind.

### Qué entiendo

- La frontera servidor/cliente: por qué el layout y las páginas son Server Components, cómo se serializan las props al cruzar la frontera y por qué las funciones no pueden pasar de servidor a cliente.
- Las estrategias de renderizado implícitas en App Router: SSG en `/` y `/explorar`, ISR (`revalidate: 3600`) en `/explorar/[slug]` y SSR dinámico (`force-dynamic`) en `/guardados`.
- Cómo funciona el flujo completo de mutación con Route Handlers (`POST`/`PATCH`/`DELETE`), validación compartida con Zod (`safeParse`) y resincronización del servidor mediante `router.refresh()`.

---

## Plan sugerido de commits (mínimo 5)

1. `chore: inicializar proyecto Next.js 16 con Tailwind v4, sistema visual Booble y utilidades base` (`eslint.config.mjs`, `globals.css`, `cn.js`, `components/ui/*`, `public/*`).
2. `feat: añadir capa de datos compartida en src/lib con Zod v4, Wikipedia y almacén en globalThis` (`url.js`, `schemas.js`, `guardados.js`, `wikipedia.js`).
3. `feat: implementar Route Handlers de búsqueda y CRUD de guardados con códigos HTTP` (`api/buscar/route.js`, `api/guardados/route.js`, `api/guardados/[slug]/route.js`).
4. `feat: construir App Router, layouts anidados, fichas dinámicas con ISR y hojas cliente` (`layout.jsx`, `page.jsx`, `explorar/**`, `guardados/page.jsx`, hojas cliente).
5. `docs: completar README con arquitectura, uso de IA y enlace de despliegue en Vercel` (`README.md`).
