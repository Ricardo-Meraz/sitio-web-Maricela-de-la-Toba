import { Suspense } from "react";
import { leerCatalogoPublico } from "@/lib/catalogo/publico";
import { CarruselPortada } from "./_components/carrusel-portada";
import {
  CuadriculaObras,
  Encabezado,
  EnlaceAccion,
  PieDePagina,
  RetratoArtista,
} from "./_components/portafolio";
import { cita } from "./_data/catalogo";

function PortadaSencilla() {
  return (
    <section className="portada">
      <div className="portada-texto">
        <p className="versales">Pintora y poeta · Monterrey</p>
        <h1>Maricela <span>de la Toba</span></h1>
        <p className="introduccion">Entre la pintura y la poesía, una mirada propia.</p>
        <EnlaceAccion href="/galeria" apariencia="principal" flecha="derecha-tinta">Explorar galería</EnlaceAccion>
      </div>
    </section>
  );
}

async function SeleccionPublicada() {
  const catalogo = await leerCatalogoPublico();
  const destacadas = catalogo?.destacadas ?? [];
  const seleccion = (destacadas.length ? destacadas : catalogo?.obras ?? []).slice(0, 3);

  return (
    <>
      {destacadas.length > 0 ? (
        <CarruselPortada key={destacadas.map((obra) => obra.slug).join("/")} lista={destacadas} />
      ) : <PortadaSencilla />}
      {seleccion.length > 0 && (
        <section className="contenedor destacadas" aria-labelledby="destacadas">
          <div className="destacadas-encabezado">
            <div>
              <p className="versales">Un recorrido por su universo</p>
              <h2 id="destacadas">Obra seleccionada</h2>
            </div>
            <EnlaceAccion href="/galeria" flecha="diagonal-marfil">Ver galería</EnlaceAccion>
          </div>
          <CuadriculaObras lista={seleccion} seleccion />
        </section>
      )}
    </>
  );
}

export default function Inicio() {
  return (
    <div className="sitio">
      <Encabezado activa="inicio" />
      <main id="contenido-inicio" className="pagina" tabIndex={-1}>
        <Suspense fallback={<PortadaSencilla />}>
          <SeleccionPublicada />
        </Suspense>
        <section className="contenedor presentacion" aria-labelledby="presentacion-artista">
          <div className="presentacion-contenido">
            <RetratoArtista />
            <div className="presentacion-texto">
              <p className="versales">La artista</p>
              <h2 id="presentacion-artista">Maricela de la Toba</h2>
              <p className="introduccion">
                Pintora y poeta originaria de La Paz, Baja California Sur.
                La pintura y la escritura se encuentran en su práctica artística.
              </p>
              <blockquote className="cita">{cita}</blockquote>
              <EnlaceAccion href="/la-artista" apariencia="piedra" flecha="derecha-tinta">
                Conocer a la artista
              </EnlaceAccion>
            </div>
          </div>
        </section>
      </main>
      <PieDePagina />
    </div>
  );
}
