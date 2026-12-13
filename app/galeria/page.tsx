import type { Metadata } from "next";
import { Suspense } from "react";
import { leerCatalogoPublico } from "@/lib/catalogo/publico";
import { GaleriaInteractiva } from "../_components/galeria-interactiva";
import { Encabezado, PieDePagina } from "../_components/portafolio";

export const metadata: Metadata = { title: "Galería" };

function CargandoGaleria() {
  return (
    <div className="galeria-cargando" role="status" aria-busy="true">
      <p className="leyenda">Preparando el recorrido…</p>
      <div className="galeria-esqueleto-series" aria-hidden="true"><div /><div /></div>
      <div className="galeria-esqueleto-obra" aria-hidden="true" />
    </div>
  );
}

async function ObrasPublicadas() {
  const catalogo = await leerCatalogoPublico();
  if (!catalogo) return <p className="introduccion" role="status">La galería está temporalmente fuera de servicio. Vuelve a cargar la página en unos momentos.</p>;
  return <GaleriaInteractiva obras={catalogo.obras} series={catalogo.series} />;
}

export default function Galeria() {
  return (
    <div className="sitio tema-galeria sitio-galeria">
      <Encabezado activa="galeria" />
      <main id="contenido-galeria" className="pagina contenedor galeria" tabIndex={-1}>
        <div className="galeria-encabezado">
          <div><p className="versales">La colección</p><h1>Galería</h1></div>
          <p className="introduccion">Un recorrido por las series y la obra de Maricela de la Toba.</p>
        </div>
        <Suspense fallback={<CargandoGaleria />}>
          <ObrasPublicadas />
        </Suspense>
      </main>
      <PieDePagina />
    </div>
  );
}
