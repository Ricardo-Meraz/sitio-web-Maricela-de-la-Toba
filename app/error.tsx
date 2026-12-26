"use client";

import { Encabezado, EnlaceAccion, PieDePagina } from "./_components/portafolio";

export default function ErrorCatalogo({ reset }: { reset: () => void }) {
  return <div className="sitio"><Encabezado activa="galeria" idContenido="contenido-error" /><main className="pagina contenedor pagina-404" id="contenido-error" tabIndex={-1}><p className="versales">El recorrido espera</p><h1>No pudimos cargar el catálogo</h1><p className="introduccion">Inténtalo de nuevo en unos momentos para consultar las obras publicadas.</p><button type="button" className="accion accion--principal" onClick={reset}>Volver a intentar</button><EnlaceAccion href="/galeria" flecha="derecha-tinta">Ir a la galería</EnlaceAccion></main><PieDePagina /></div>;
}
