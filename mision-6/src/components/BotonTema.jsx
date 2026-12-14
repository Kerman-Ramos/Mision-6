"use client";

/*
 * Client Component porque utiliza useState, useEffect, onClick, localStorage
 * y document.documentElement.classList (APIs exclusivas del navegador).
 */
import { useEffect, useState } from "react";

export default function BotonTema() {
  const [oscuro, setOscuro] = useState(false);

  useEffect(() => {
    const guardado = window.localStorage.getItem("tema");
    const prefiereOscuro =
      guardado === "oscuro" ||
      (!guardado && window.matchMedia("(prefers-color-scheme: dark)").matches);

    // Sincronizamos el DOM de inmediato para evitar parpadeo visual
    document.documentElement.classList.toggle("dark", prefiereOscuro);

    // Actualizamos el estado React en el siguiente frame para cumplir eslint react-hooks
    const idFrame = window.requestAnimationFrame(() => {
      setOscuro(prefiereOscuro);
    });

    return () => window.cancelAnimationFrame(idFrame);
  }, []);

  function alternarTema() {
    const siguiente = !oscuro;
    setOscuro(siguiente);
    document.documentElement.classList.toggle("dark", siguiente);
    window.localStorage.setItem("tema", siguiente ? "oscuro" : "claro");
  }

  return (
    <button
      type="button"
      onClick={alternarTema}
      aria-pressed={oscuro}
      aria-label={oscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      title={oscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      className="inline-flex size-11 cursor-pointer items-center justify-center rounded-pill border border-borde-claro bg-superficie text-tinta transition duration-200 hover:bg-papel focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-cobalto focus-visible:ring-offset-2 focus-visible:ring-offset-papel dark:border-borde-oscuro dark:bg-pizarra-card dark:text-niebla dark:hover:bg-pizarra dark:focus-visible:ring-cian dark:focus-visible:ring-offset-pizarra"
    >
      {oscuro ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="size-5 text-cian"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="size-5 text-cobalto"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
    </button>
  );
}
