import type { Metadata } from "next";
import { GaleriaInteractiva } from "../_components/galeria-interactiva";
import { Encabezado, PieDePagina } from "../_components/portafolio";

export const metadata: Metadata = { title: "Galería" };

export default function Galeria() {
  return (
    <div className="sitio tema-claro">
      <Encabezado activa="galeria" clara />
      <main id="contenido-galeria" className="pagina contenedor galeria" tabIndex={-1}>
        <div className="galeria-encabezado">
          <h1>Galería</h1>
          <p className="introduccion">Pintura figurativa y abstracta<br />de Maricela de la Toba.</p>
        </div>
        <GaleriaInteractiva />
      </main>
      <PieDePagina />
    </div>
  );
}
