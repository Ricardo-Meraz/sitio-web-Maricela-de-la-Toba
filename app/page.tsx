import Image from "next/image";
import Link from "next/link";
import {
  CuadriculaObras,
  Encabezado,
  EnlaceAccion,
  Icono,
  PieDePagina,
} from "./_components/portafolio";
import { cita, obras, retrato, rutaObra } from "./_data/catalogo";

export default function Inicio() {
  const principal = obras[0];

  return (
    <div className="sitio tema-oscuro">
      <Encabezado activa="inicio" />
      <main id="contenido-inicio" className="pagina" tabIndex={-1}>
        <section className="portada" aria-labelledby="titulo">
          <div className="portada-imagen">
            <Image
              src={principal.imagen}
              alt={principal.alt}
              fill
              sizes="(max-width: 800px) 95vw, (max-width: 1440px) 65vw, 904px"
              preload
              className="imagen-cubierta"
            />
          </div>
          <div className="portada-degradado" aria-hidden="true" />
          <div className="portada-texto">
            <p className="versales">Pintora y poeta</p>
            <h1 id="titulo">Maricela<br />de la Toba</h1>
            <p className="introduccion">
              Pintura figurativa, abstracción y litografía<br className="salto-portada" /> desde Monterrey.
            </p>
            <EnlaceAccion href="/galeria" apariencia="principal" flecha="derecha-tinta">
              Explorar galería
            </EnlaceAccion>
          </div>
          <Link className="portada-ficha" href={rutaObra(principal)}>
            <span>
              <strong>{principal.titulo}</strong>
              <span className="leyenda">2016 · Técnica mixta</span>
            </span>
            <span className="portada-flecha" aria-hidden="true">
              <Icono flecha="diagonal-marfil" />
            </span>
          </Link>
        </section>
        <section className="contenedor destacadas" aria-labelledby="destacadas">
          <div className="destacadas-encabezado">
            <h2 id="destacadas">Obra seleccionada</h2>
            <EnlaceAccion href="/galeria" flecha="diagonal-marfil">Ver galería</EnlaceAccion>
          </div>
          <CuadriculaObras lista={obras} />
        </section>
        <section className="contenedor presentacion" aria-label="Sobre la artista">
          <div className="presentacion-contenido tema-claro">
            <div className="presentacion-retrato">
              <Image
                src={retrato.imagen}
                alt={retrato.alt}
                fill
                sizes="(max-width: 900px) 90vw, 500px"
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
