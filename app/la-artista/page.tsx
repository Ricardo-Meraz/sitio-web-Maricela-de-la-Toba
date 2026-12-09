import type { Metadata } from "next";
import Image from "next/image";
import { Encabezado, EnlaceAccion, PieDePagina } from "../_components/portafolio";
import { cita, contacto, retrato } from "../_data/catalogo";

export const metadata: Metadata = { title: "La artista" };

export default function LaArtista() {
  return (
    <div className="sitio tema-claro">
      <Encabezado activa="artista" clara />
      <main id="contenido-artista" className="pagina contenedor artista" tabIndex={-1}>
        <figure className="artista-retrato">
          <div className="artista-imagen">
            <Image
              src={retrato.imagen}
              alt={retrato.alt}
              fill
              sizes="(max-width: 860px) 94vw, (max-width: 1440px) 48vw, 658px"
              preload
              className="imagen-cubierta"
            />
          </div>
          <figcaption className="leyenda">
            <a href={retrato.fuente} target="_blank" rel="noopener noreferrer">
              Retrato · {retrato.credito}
            </a>
          </figcaption>
        </figure>
        <div className="artista-texto">
          <p className="versales">La artista</p>
          <h1>Maricela<br />de la Toba</h1>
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
