import Link from "next/link";
import { cn } from "@/lib/cn";

/*
 * Server Component por defecto.
 * - Contraste WCAG AA garantizado en ambos temas (cobalto/blanco y cian/pizarra).
 * - Si recibe href interno (empieza por "/"), usa <Link> de next/link para navegar sin recarga.
 * - Si recibe href externo, renderiza <a> nativo.
 */
const VARIANTES_BOTON = {
  primario:
    "bg-cobalto text-superficie hover:bg-cobalto-hover dark:bg-cian dark:text-pizarra dark:hover:bg-cian-hover shadow-sm hover:shadow-md",
  secundario:
    "border border-borde-claro bg-superficie text-tinta hover:bg-papel dark:border-borde-oscuro dark:bg-pizarra-card dark:text-niebla dark:hover:bg-pizarra",
  fantasma:
    "text-tinta-suave hover:bg-borde-claro/40 hover:text-tinta dark:text-niebla-suave dark:hover:bg-borde-oscuro dark:hover:text-niebla",
};

const TAMANOS_BOTON = {
  sm: "min-h-10 px-4 py-2 text-sm",
  md: "min-h-11 px-5 py-2.5 text-sm",
  lg: "min-h-12 px-6 py-3 text-base",
};

export default function Boton({
  children,
  variante = "primario",
  tamano = "md",
  href,
  className,
  type = "button",
  ...props
}) {
  const clasesFinales = cn(
    "inline-flex cursor-pointer items-center justify-center gap-2 rounded-pill font-semibold transition duration-200 active:scale-95",
    "focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-cobalto focus-visible:ring-offset-2 focus-visible:ring-offset-papel",
    "dark:focus-visible:ring-cian dark:focus-visible:ring-offset-pizarra",
    "disabled:cursor-not-allowed disabled:opacity-50",
    VARIANTES_BOTON[variante],
    TAMANOS_BOTON[tamano],
    className,
  );

  if (href) {
    if (href.startsWith("/")) {
      return (
        <Link href={href} className={clasesFinales} {...props}>
          {children}
        </Link>
      );
    }

    return (
      <a href={href} className={clasesFinales} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={clasesFinales} {...props}>
      {children}
    </button>
  );
}
