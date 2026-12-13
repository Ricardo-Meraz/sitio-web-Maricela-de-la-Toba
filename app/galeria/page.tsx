import type { Metadata } from "next";
import { Suspense } from "react";
import { leerCatalogoPublico } from "@/lib/catalogo/publico";
import { GaleriaInteractiva } from "../_components/galeria-interactiva";
import { Encabezado, PieDePagina } from "../_components/portafolio";

export const metadata: Metadata = { title: "Galería" };

async function ObrasPublicadas() {
  const catalogo = await leerCatalogoPublico();
  if (!catalogo) return <p className="introduccion" role="status">La galería está temporalmente fuera de servicio. Vuelve a cargar la página en unos momentos.</p>;
  return <GaleriaInteractiva obras={catalogo.obras} series={catalogo.series} />;
}

export default function Galeria() {
  return (
    <div className="sitio">
      <Encabezado activa="galeria" />
      <main id="contenido-galeria" className="pagina contenedor galeria" tabIndex={-1}>
        <div className="galeria-encabezado">
          <h1>Galería</h1>
          <p className="introduccion">Un recorrido por las series y la obra de Maricela de la Toba.</p>
        </div>
        <Suspense fallback={<p className="introduccion" role="status">Cargando galería…</p>}>
          <ObrasPublicadas />
        </Suspense>
      </main>
      <PieDePagina />
    </div>
  );
}
