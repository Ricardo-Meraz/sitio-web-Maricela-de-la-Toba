import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { leerObraPublica } from "@/lib/catalogo/publico";
import { descripcionObra, metadataPagina, urlAbsoluta } from "@/lib/seo";
import { Encabezado, EnlaceAccion, Icono, PieDePagina } from "../../_components/portafolio";
import { DatosEstructurados } from "../../_components/recorrido-galeria";
import { enlaceWhatsapp, rutaObra, rutaSerie } from "../../_data/catalogo";

export async function generateMetadata({ params }: PageProps<"/galeria/[slug]">): Promise<Metadata> {
  const resultado = await leerObraPublica((await params).slug);
  if (!resultado) return { title: "Obra no encontrada", description: "Regresa a la galería de Maricela de la Toba para descubrir las obras publicadas.", robots: { index: false, follow: true } };
  const { obra, serie } = resultado;
  return metadataPagina({ titulo: obra.titulo, descripcion: descripcionObra(obra, serie), ruta: rutaObra(obra), imagen: obra.imagen, alt: obra.alt });
}

export default async function FichaObra({ params }: PageProps<"/galeria/[slug]">) {
  const resultado = await leerObraPublica((await params).slug);
  if (!resultado) notFound();
  const { obra, serie } = resultado;
  const fuente = /^https?:\/\//i.test(obra.fuente) ? obra.fuente : undefined;
  const consulta = enlaceWhatsapp(`Hola, Maricela. Me gustaría conocer el precio y la disponibilidad de la obra «${obra.titulo}», de ${serie.nombre}. ${urlAbsoluta(rutaObra(obra))}`);
  const tecnica = obra.datos.find(({ etiqueta }) => /^técnica$/i.test(etiqueta))?.valor;
  return (
    <div className="sitio sitio-ficha">
      <Encabezado activa="galeria" idContenido="contenido-obra" />
      <main id="contenido-obra" className="pagina contenedor ficha" tabIndex={-1}>
        <nav className="migas" aria-label="Ruta de navegación"><Link href="/galeria">Galería</Link><span aria-hidden="true">/</span><Link href={rutaSerie(serie)}>{serie.nombre}</Link><span aria-hidden="true">/</span><span aria-current="page">{obra.titulo}</span></nav>
        <div className="ficha-contenido">
          <figure className="obra">
            <div className="obra-imagen">
              <Image src={obra.imagen} alt={obra.alt} fill unoptimized={obra.imagen.startsWith("/media/obras/")}
                sizes="(max-width: 860px) calc(100vw - 40px), (min-width: 2000px) 1050px, 53vw" preload />
            </div>
            {(fuente || obra.credito || obra.notaImagen) && <figcaption className="leyenda">
              {fuente ? <a href={fuente} target="_blank" rel="noopener noreferrer">{obra.credito || "Fuente de la imagen"}</a> : obra.credito}
              {obra.notaImagen && <p className="nota-imagen">{obra.notaImagen}</p>}
            </figcaption>}
          </figure>
          <div className="ficha-texto">
            <div className="ficha-titulo"><p className="versales">Pintura {obra.categoria.toLowerCase()}</p><h1>{obra.titulo}</h1></div>
            {obra.descripcion && <p className="introduccion">{obra.descripcion}</p>}
            <Link className="enlace-serie" href={rutaSerie(serie)}><span className="versales">{serie.slug === "otras-obras" ? "En la galería" : "Serie"}</span><span>{serie.nombre}<Icono flecha="derecha-tinta" /></span></Link>
            {obra.tituloDescriptivo && <p className="nota-obra leyenda">Nombre descriptivo para identificar la imagen. El título original no está documentado en la fuente.</p>}
            {obra.datos.length > 0 && <dl className="datos-obra">{obra.datos.map(({ etiqueta, valor }, indice) => <div className="dato-obra" key={`${etiqueta}-${indice}`}><dt>{etiqueta}</dt><dd>{valor}</dd></div>)}</dl>}
            {fuente && <a className="fuente-obra" href={fuente} target="_blank" rel="noopener noreferrer">Consultar fuente<Icono flecha="diagonal-marfil" /></a>}
            <div className="consulta-obra"><p className="leyenda">Para conocer el precio y la disponibilidad, consulta directamente con Maricela.</p><EnlaceAccion href={consulta} externo apariencia="principal" flecha="diagonal-tinta">Consultar por WhatsApp</EnlaceAccion></div>
          </div>
        </div>
        <Link href={rutaSerie(serie)} className="regresar"><Icono flecha="izquierda-marfil" />Volver a {serie.nombre}</Link>
        <DatosEstructurados datos={{ "@context": "https://schema.org", "@type": "VisualArtwork", name: obra.titulo,
          description: obra.descripcion || descripcionObra(obra, serie), image: urlAbsoluta(obra.imagen), url: urlAbsoluta(rutaObra(obra)),
          creator: { "@type": "Person", name: "Maricela de la Toba", url: urlAbsoluta("/la-artista") },
          ...(tecnica ? { artMedium: tecnica } : {}), isPartOf: { "@type": "CollectionPage", name: serie.nombre, url: urlAbsoluta(rutaSerie(serie)) } }} />
      </main>
      <PieDePagina />
    </div>
  );
}
