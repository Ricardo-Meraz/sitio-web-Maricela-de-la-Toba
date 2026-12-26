import type { Metadata } from "next";
import { Encabezado, EnlaceAccion, PieDePagina } from "./_components/portafolio";

export const metadata: Metadata = { title: "Página no encontrada", description: "Esta obra o página no está disponible. Regresa a la galería de Maricela de la Toba para continuar el recorrido.", robots: { index: false, follow: true } };

export default function PaginaNoEncontrada() {
  return <div className="sitio"><Encabezado activa="galeria" idContenido="contenido-404" /><main className="pagina contenedor pagina-404" id="contenido-404" tabIndex={-1}><p className="versales">404 · Una pausa en el recorrido</p><h1>No encontramos esta página</h1><p className="introduccion">La obra que buscas puede haber cambiado o ya no estar publicada. Continúa descubriendo las series de Maricela de la Toba.</p><EnlaceAccion href="/galeria" apariencia="principal" flecha="derecha-tinta">Volver a la galería</EnlaceAccion></main><PieDePagina /></div>;
}
