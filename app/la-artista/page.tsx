import type { Metadata } from "next";
import { Encabezado, EnlaceAccion, PieDePagina, RetratoArtista } from "../_components/portafolio";
import { cita, contacto } from "../_data/catalogo";
import { metadataPagina } from "@/lib/seo";

export const metadata: Metadata = metadataPagina({ titulo: "La artista · Pintora y poeta", ruta: "/la-artista",
  descripcion: "Maricela de la Toba es pintora y poeta, originaria de La Paz, Baja California Sur, con trayectoria en Monterrey. Conoce su práctica y explora sus series de pintura.",
  imagen: "/obras/maricela-con-pinceles.jpg", alt: "Maricela de la Toba sosteniendo pinceles frente a una de sus pinturas" });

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
          <p className="introduccion">La galería reúne su pintura en series, con las imágenes y los datos disponibles de cada obra. Para consultar precio, disponibilidad o un proyecto, puedes escribirle por WhatsApp.</p>
          <EnlaceAccion href="/galeria" apariencia="piedra" flecha="derecha-tinta">Recorrer sus series</EnlaceAccion>
          <EnlaceAccion href={contacto} externo apariencia="principal" flecha="diagonal-tinta">
            Consultar un proyecto
          </EnlaceAccion>
        </div>
      </main>
      <PieDePagina />
    </div>
  );
}
