import { cn } from "@/lib/cn";

/*
 * Server Component por defecto.
 * Contenedor reutilizable basado en los tokens de @theme:
 * en modo oscuro sustituye sombras por borde de alto contraste (border-borde-oscuro).
 */
export default function Card({
  children,
  destacada = false,
  className,
  as: Etiqueta = "article",
  ...props
}) {
  return (
    <Etiqueta
      className={cn(
        "rounded-card border p-6 transition duration-300",
        "bg-superficie text-tinta border-borde-claro shadow-xs",
        "dark:bg-pizarra-card dark:text-niebla dark:border-borde-oscuro dark:shadow-none",
        destacada &&
          "border-cobalto ring-2 ring-cobalto/20 shadow-lg dark:border-cian dark:ring-cian/25",
        className,
      )}
      {...props}
    >
      {children}
    </Etiqueta>
  );
}
