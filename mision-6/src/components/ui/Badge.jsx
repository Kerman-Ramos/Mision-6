import { cn } from "@/lib/cn";

/*
 * Server Component por defecto.
 * Variantes declaradas con clases literales completas (nunca concatenadas por trozos)
 * para que el escáner de Tailwind CSS v4 las detecte en tiempo de compilación.
 */
const VARIANTES_BADGE = {
  acento:
    "border-cobalto/30 bg-cobalto/10 text-cobalto dark:border-cian/30 dark:bg-cian/10 dark:text-cian",
  neutro:
    "border-borde-claro bg-papel text-tinta-suave dark:border-borde-oscuro dark:bg-pizarra dark:text-niebla-suave",
  solido:
    "border-transparent bg-cobalto text-superficie dark:bg-cian dark:text-pizarra",
};

export default function Badge({
  children,
  variante = "acento",
  className,
  ...props
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill border px-3 py-1 text-xs font-semibold tracking-wide",
        VARIANTES_BADGE[variante],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
