import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/*
 * Registramos nuestros radios custom de @theme (rounded-card y rounded-pill)
 * para que tailwind-merge resuelva conflictos cuando un componente reciba
 * un className externo como "rounded-none".
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      rounded: ["rounded-card", "rounded-pill"],
    },
  },
});

export function cn(...clases) {
  return twMerge(clsx(clases));
}
