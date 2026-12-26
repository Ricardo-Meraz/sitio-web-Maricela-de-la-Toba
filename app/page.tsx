import type { Metadata } from "next";
import { leerSeleccionPortada } from "@/lib/catalogo/publico";
import { metadataPagina } from "@/lib/seo";
import { CarruselPortada } from "./_components/carrusel-portada";
import {
  CuadriculaObras,
  Encabezado,
  EnlaceAccion,
  PieDePagina,
  RetratoArtista,
} from "./_components/portafolio";
import { cita } from "./_data/catalogo";

export async function generateMetadata(): Promise<Metadata> {
  const { destacadas } = await leerSeleccionPortada();
  return metadataPagina({ titulo: "Pintura y poesía", ruta: "/",
    descripcion: "Conoce a Maricela de la Toba, pintora y poeta originaria de La Paz con trayectoria en Monterrey. Recorre sus series y consulta sus obras por WhatsApp.",
    imagen: destacadas[0]?.imagen, alt: destacadas[0]?.alt });
}

function PortadaSencilla() {
  return (
    <section className="portada portada--sin-obra">
      <div className="portada-nombre">
        <p className="versales">Pintora y poeta · Monterrey</p>
        <h1>Maricela <span>de la Toba</span></h1>
      </div>
      <div className="portada-presentacion"><blockquote className="portada-cita">{cita}</blockquote><EnlaceAccion href="/galeria" apariencia="principal" flecha="derecha-tinta">Explorar las series</EnlaceAccion></div>
    </section>
  );
}

function SeleccionPublicada({ destacadas, seleccion }: Awaited<ReturnType<typeof leerSeleccionPortada>>) {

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

export default async function Inicio() {
  const seleccion = await leerSeleccionPortada();
  return (
    <div className="sitio sitio-inicio">
      <Encabezado activa="inicio" />
      <main id="contenido-inicio" className="pagina" tabIndex={-1}>
        <SeleccionPublicada {...seleccion} />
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
