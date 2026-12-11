import { CarruselPortada } from "./_components/carrusel-portada";
import {
  CuadriculaObras,
  Encabezado,
  EnlaceAccion,
  PieDePagina,
  RetratoArtista,
} from "./_components/portafolio";
import { cita, obrasDestacadas } from "./_data/catalogo";

export default function Inicio() {
  return (
    <div className="sitio">
      <Encabezado activa="inicio" />
      <main id="contenido-inicio" className="pagina" tabIndex={-1}>
        <CarruselPortada lista={obrasDestacadas} />
        <section className="contenedor destacadas" aria-labelledby="destacadas">
          <div className="destacadas-encabezado">
            <div>
              <p className="versales">Un recorrido por su universo</p>
              <h2 id="destacadas">Obra seleccionada</h2>
            </div>
            <EnlaceAccion href="/galeria" flecha="diagonal-marfil">Ver galería</EnlaceAccion>
          </div>
          <CuadriculaObras lista={obrasDestacadas.slice(0, 3)} seleccion />
        </section>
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
