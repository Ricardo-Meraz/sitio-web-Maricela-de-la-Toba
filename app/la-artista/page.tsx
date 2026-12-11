import type { Metadata } from "next";
import { Encabezado, EnlaceAccion, PieDePagina, RetratoArtista } from "../_components/portafolio";
import { cita, contacto } from "../_data/catalogo";

export const metadata: Metadata = { title: "La artista" };

export default function LaArtista() {
  return (
    <div className="sitio">
      <Encabezado activa="artista" />
      <main id="contenido-artista" className="pagina contenedor artista" tabIndex={-1}>
        <RetratoArtista preload />
        <div className="artista-texto">
          <p className="versales">La artista</p>
          <h1>Maricela de la Toba</h1>
          <p className="introduccion">
            Pintora y poeta originaria de La Paz, Baja California Sur. Desarrolló
            buena parte de su trayectoria artística en Monterrey, donde reúne
            la pintura y la escritura en su práctica.
          </p>
          <blockquote className="cita">{cita}</blockquote>
          <EnlaceAccion href={contacto} externo apariencia="principal" flecha="diagonal-tinta">
            Consultar un proyecto
          </EnlaceAccion>
        </div>
      </main>
      <PieDePagina />
    </div>
  );
}
