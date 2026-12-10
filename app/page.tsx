import Image from "next/image";
import { CarruselPortada } from "./_components/carrusel-portada";
import {
  CuadriculaObras,
  Encabezado,
  EnlaceAccion,
  PieDePagina,
} from "./_components/portafolio";
import { cita, obrasDestacadas, retrato } from "./_data/catalogo";

export default function Inicio() {
  return (
    <div className="sitio">
      <Encabezado activa="inicio" />
      <main id="contenido-inicio" className="pagina" tabIndex={-1}>
        <CarruselPortada lista={obrasDestacadas} />
        <section className="contenedor destacadas" aria-labelledby="destacadas">
          <div className="destacadas-encabezado">
            <h2 id="destacadas">Obra seleccionada</h2>
            <EnlaceAccion href="/galeria" flecha="diagonal-marfil">Ver galería</EnlaceAccion>
          </div>
          <CuadriculaObras lista={obrasDestacadas.slice(0, 3)} seleccion />
        </section>
        <section className="contenedor presentacion" aria-label="Sobre la artista">
          <div className="presentacion-contenido">
            <div className="presentacion-retrato">
              <Image
                src={retrato.imagen}
                alt={retrato.alt}
                fill
                sizes="(max-width: 666px) calc(100vw - 88px), (max-width: 860px) 88vw, 38vw"
                className="imagen-cubierta"
              />
            </div>
            <div className="presentacion-texto">
              <p className="versales">La artista</p>
              <blockquote className="cita">{cita}</blockquote>
              <p className="etiqueta">Maricela de la Toba</p>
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
