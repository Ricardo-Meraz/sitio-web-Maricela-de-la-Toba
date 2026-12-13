import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { leerCatalogoPublico } from "@/lib/catalogo/publico";
import {
  Encabezado,
  EnlaceAccion,
  Icono,
  PieDePagina,
} from "../../_components/portafolio";
import { enlaceWhatsapp, obras, rutaSerie } from "../../_data/catalogo";

export function generateStaticParams() {
  return obras.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/galeria/[slug]">): Promise<Metadata> {
  const [{ slug }, catalogo] = await Promise.all([params, leerCatalogoPublico()]);
  const obra = catalogo?.obras.find((pieza) => pieza.slug === slug);
  return obra ? { title: obra.titulo, description: obra.descripcion } : { title: "Obra" };
}

export default function FichaObra({ params }: PageProps<"/galeria/[slug]">) {
  return (
    <div className="sitio">
      <Encabezado activa="galeria" idContenido="contenido-obra" />
      <main id="contenido-obra" className="pagina contenedor ficha" tabIndex={-1}>
        <Link href="/galeria" className="regresar" aria-label="Volver a la galería">
          <Icono flecha="izquierda-marfil" />
          Galería
        </Link>
        <Suspense fallback={
          <div className="ficha-contenido" aria-busy="true">
            <div className="obra-imagen" aria-hidden="true" />
            <p className="introduccion" role="status">Cargando obra…</p>
          </div>
        }>
          <ContenidoObra params={params} />
        </Suspense>
      </main>
      <PieDePagina />
    </div>
  );
}

async function ContenidoObra({ params }: Pick<PageProps<"/galeria/[slug]">, "params">) {
  const [{ slug }, catalogo] = await Promise.all([params, leerCatalogoPublico()]);
  if (!catalogo) return <p role="status" className="introduccion">Vuelve a cargar la página en unos momentos para consultar la obra.</p>;
  const obra = catalogo.obras.find((pieza) => pieza.slug === slug);
  if (!obra) notFound();
  const serie = catalogo.series.find((grupo) => grupo.slug === obra.serie);
  const fuente = /^https?:\/\//i.test(obra.fuente) ? obra.fuente : undefined;
  const consulta = enlaceWhatsapp(
    "Hola, Maricela. Me gustaría recibir información sobre la obra «" + obra.titulo + "».",
  );
  const claseImagen = "obra-imagen obra-imagen--" + obra.slug;

  return (
    <div className="ficha-contenido">
      <figure className="obra">
        <div className={claseImagen}>
          <Image
            src={obra.imagen}
            alt={obra.alt}
            fill
            unoptimized={obra.imagen.startsWith("/media/obras/")}
            sizes="(max-width: 860px) calc(100vw - 40px), 53vw"
            style={{ objectPosition: obra.encuadre }}
            preload
          />
        </div>
        {(fuente || obra.credito || obra.notaImagen) && <figcaption className="leyenda">
          {fuente ? <a href={fuente} target="_blank" rel="noopener noreferrer">{obra.credito || "Fuente de la imagen"}</a> : obra.credito}
          {obra.notaImagen ? <p className="nota-imagen">{obra.notaImagen}</p> : null}
        </figcaption>}
      </figure>
      <div className="ficha-texto">
        <div className="ficha-titulo">
          <p className="versales">Pintura {obra.categoria.toLowerCase()}</p>
          <h1>{obra.titulo}</h1>
        </div>
        {obra.descripcion && <p className="introduccion">{obra.descripcion}</p>}
        {/* La navegación nativa restablece los filtros antes de saltar a la serie. */}
        {serie && <a className="enlace-serie" href={rutaSerie(serie)}>
          <span className="versales">{obra.serie === "otras-obras" ? "En la galería" : "Serie"}</span>
          <span>{serie.nombre}<Icono flecha="derecha-tinta" /></span>
        </a>}
        {obra.tituloDescriptivo ? <p className="nota-obra leyenda">Nombre descriptivo para identificar la imagen. El título original no está documentado en la fuente.</p> : null}
        <dl className="datos-obra">
          {obra.datos.map(({ etiqueta, valor }, indice) => (
            <div className="dato-obra" key={`${etiqueta}-${indice}`}>
              <dt>{etiqueta}</dt>
              <dd>{valor}</dd>
            </div>
          ))}
        </dl>
        {fuente && <a className="fuente-obra" href={fuente} target="_blank" rel="noopener noreferrer">
          Consultar fuente<Icono flecha="diagonal-marfil" />
        </a>}
        <EnlaceAccion href={consulta} externo apariencia="principal" flecha="diagonal-tinta">
          Consultar por WhatsApp
        </EnlaceAccion>
      </div>
    </div>
  );
}
