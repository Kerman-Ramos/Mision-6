import Buscador from "@/components/Buscador";
import Boton from "@/components/ui/Boton";

/*
 * Portada minimalista (Server Component, renderizado estático SSG en build).
 * Centra toda la atención en el logotipo, el buscador híbrido (única hoja cliente)
 * y los dos accesos principales hacia /explorar y /guardados.
 */
export default function HomePage() {
  return (
    <div className="py-8 sm:py-14 motion-safe:animate-entrada-suave motion-reduce:animate-none">
      <section className="mx-auto flex max-w-3xl flex-col items-center space-y-6 text-center">
        <h1>
          <img
            src="/Logo.png"
            alt="Booble"
            className="h-36 w-auto sm:h-48 lg:h-56"
          />
        </h1>

        <p className="mx-auto max-w-2xl text-base leading-relaxed text-tinta-suave sm:text-lg dark:text-niebla-suave">
          Consulta artículos reales de Wikipedia sin ruido, abre enlaces directos con
          seguridad y guarda tus notas personales en un solo lugar.
        </p>

        <div className="w-full pt-2 text-left">
          <Buscador />
        </div>

        <div className="flex w-full flex-col justify-center gap-3 pt-2 sm:w-auto sm:flex-row">
          <Boton href="/explorar" tamano="lg">
            Explorar temas recomendados
          </Boton>
          <Boton href="/guardados" variante="secundario" tamano="lg">
            Abrir mi cuaderno
          </Boton>
        </div>
      </section>
    </div>
  );
}