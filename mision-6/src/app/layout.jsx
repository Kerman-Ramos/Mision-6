import Link from "next/link";
import EnlaceActivo from "@/components/EnlaceActivo";
import BotonTema from "@/components/BotonTema";
import "./globals.css";

/*
 * Metadata API estática del layout raíz:
 * Next.js inyecta <title>, <meta name="description"> y el favicon en el HTML del servidor.
 */
export const metadata = {
  title: "Booble | Explorador y Cuaderno de Conocimiento",
  description:
    "Explora artículos reales de informática, matemáticas y ciencia desde Wikipedia y organiza tus notas de estudio.",
  icons: {
    icon: "/Pestaña.png",
  },
};

/*
 * Layout raíz (Server Component):
 * Envuelve toda la aplicación, preserva la barra superior entre navegaciones
 * y delega únicamente las hojas interactivas a <EnlaceActivo /> y <BotonTema />.
 */
export default function RootLayout({ children }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="min-h-screen bg-papel font-sans text-tinta antialiased transition-colors duration-200 dark:bg-pizarra dark:text-niebla">
        <header className="sticky top-0 z-30 border-b border-borde-claro bg-superficie/90 backdrop-blur dark:border-borde-oscuro dark:bg-pizarra/90">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <Link
                href="/"
                aria-label="Inicio"
                className="inline-flex size-11 items-center justify-center rounded-pill border border-borde-claro bg-papel transition duration-200 hover:bg-borde-claro/40 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-cobalto dark:border-borde-oscuro dark:bg-pizarra-card dark:hover:bg-borde-oscuro dark:focus-visible:ring-cian"
              >
                <img
                  src="/Casa_Icono.png"
                  alt=""
                  className="size-5 invert dark:invert-0"
                />
              </Link>

              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-lg focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-cobalto dark:focus-visible:ring-cian"
              >
                <img src="/Logo.png" alt="Booble" className="h-8 w-auto" />
                <span className="hidden font-display text-lg font-bold tracking-tight text-tinta sm:inline dark:text-niebla">
                  Booble
                </span>
              </Link>
            </div>

            <nav aria-label="Navegación principal" className="flex items-center gap-1 sm:gap-2">
              <EnlaceActivo href="/explorar">Explorar</EnlaceActivo>
              <EnlaceActivo href="/guardados">Guardados</EnlaceActivo>
              <BotonTema />
            </nav>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
          {children}
        </main>
      </body>
    </html>
  );
}
