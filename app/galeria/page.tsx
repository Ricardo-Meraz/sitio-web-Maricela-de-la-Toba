import type { Metadata } from "next";
import { GaleriaInteractiva } from "../_components/galeria-interactiva";
import { Encabezado, PieDePagina } from "../_components/portafolio";

export const metadata: Metadata = { title: "Galería" };

export default function Galeria() {
  return (
    <div className="sitio">
      <Encabezado activa="galeria" />
      <main id="contenido-galeria" className="pagina contenedor galeria" tabIndex={-1}>
        <div className="galeria-encabezado">
          <h1>Galería</h1>
          <p className="introduccion">Un recorrido por las series y la obra de Maricela de la Toba.</p>
        </div>
        <GaleriaInteractiva />
      </main>
      <PieDePagina />
    </div>
  );
}
