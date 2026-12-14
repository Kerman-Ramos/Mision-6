"use client";

/*
 * Client Component porque usa usePathname() de next/navigation
 * para conocer la URL activa en el navegador y resaltar el enlace actual.
 * Solo este enlace es cliente; la navbar del layout raíz sigue siendo servidor.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

export default function EnlaceActivo({ href, children }) {
  const rutaActual = usePathname();
  const estaActivo =
    href === "/"
      ? rutaActual === "/"
      : rutaActual === href || rutaActual.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={estaActivo ? "page" : undefined}
      className={cn(
        "inline-flex min-h-11 items-center rounded-pill px-4 text-sm font-semibold transition duration-200",
        "focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-cobalto focus-visible:ring-offset-2 focus-visible:ring-offset-papel",
        "dark:focus-visible:ring-cian dark:focus-visible:ring-offset-pizarra",
        estaActivo
          ? "bg-cobalto/10 text-cobalto dark:bg-cian/15 dark:text-cian"
          : "text-tinta-suave hover:bg-borde-claro/40 hover:text-tinta dark:text-niebla-suave dark:hover:bg-borde-oscuro dark:hover:text-niebla",
      )}
    >
      {children}
    </Link>
  );
}
