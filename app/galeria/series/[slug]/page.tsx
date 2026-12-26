import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { leerPaginaSerie } from "@/lib/catalogo/publico";
import { leerConsulta, OBRAS_POR_PAGINA, rutaPaginaSerie } from "@/lib/catalogo/consulta";
import { metadataPagina } from "@/lib/seo";
import { CuadriculaObras, Encabezado, Icono, PieDePagina } from "../../../_components/portafolio";
import { FiltrosGaleria, Paginacion } from "../../../_components/recorrido-galeria";

export async function generateMetadata({ params, searchParams }: PageProps<"/galeria/series/[slug]">): Promise<Metadata> {
  const [{ slug }, consulta] = await Promise.all([params, searchParams]);
  const { filtro, pagina } = leerConsulta(consulta);
  const resultado = await leerPaginaSerie(slug, pagina, filtro);
  if (!resultado || pagina > resultado.paginas) return { title: "Serie no encontrada", description: "Regresa al índice de series de Maricela de la Toba para continuar el recorrido.", robots: { index: false, follow: true } };
  const { serie } = resultado;
  return metadataPagina({
    titulo: `${serie.nombre}${filtro !== "Todas" ? ` · ${filtro}` : ""}${pagina > 1 ? ` · Página ${pagina}` : ""}`,
    descripcion: `${serie.nombre}, serie de Maricela de la Toba. ${serie.descripcion ? serie.descripcion + " " : ""}${serie.total} ${serie.total === 1 ? "obra publicada" : "obras publicadas"}.${pagina > 1 ? ` Página ${pagina} de ${resultado.paginas}.` : ""} Consulta sus fichas y pregunta por WhatsApp.`,
    ruta: rutaPaginaSerie(slug, pagina, filtro), imagen: serie.portada.imagen, alt: serie.portada.alt,
    indexable: filtro === "Todas",
  });
}

export default async function PaginaSerie({ params, searchParams }: PageProps<"/galeria/series/[slug]">) {
  const [{ slug }, consulta] = await Promise.all([params, searchParams]);
  const { filtro, pagina } = leerConsulta(consulta);
  const resultado = await leerPaginaSerie(slug, pagina, filtro);
  if (!resultado || pagina > resultado.paginas) notFound();
  const { serie, obras, total, paginas } = resultado;
  const inicio = total ? (pagina - 1) * OBRAS_POR_PAGINA + 1 : 0;
  return (
    <div className="sitio tema-galeria sitio-galeria sitio-serie">
      <Encabezado activa="galeria" idContenido="contenido-serie" />
      <main id="contenido-serie" className="pagina contenedor galeria galeria-series" tabIndex={-1}>
        <Link href={"/galeria#serie-" + serie.slug} className="regresar"><Icono flecha="izquierda-marfil" />Volver a series</Link>
        <header className="serie-introduccion">
          <div>
            <p className="versales">Una serie de Maricela de la Toba</p>
            <h1 id="titulo-serie">{serie.nombre}</h1>
            {serie.descripcion && <p className="introduccion">{serie.descripcion}</p>}
          </div>
          <p className="serie-resumen leyenda">{serie.total} {serie.total === 1 ? "obra publicada" : "obras publicadas"}</p>
        </header>
        <section id="obras-serie" className="obras-serie" aria-labelledby="titulo-obras" tabIndex={-1}>
          <h2 id="titulo-obras" className="solo-lectores">Obras de la serie</h2>
          <div className="galeria-barra">
            <FiltrosGaleria filtro={filtro} serie={slug} />
            <p className="leyenda">Página {pagina} de {paginas}<span aria-hidden="true"> · </span>{inicio}–{Math.min(pagina * OBRAS_POR_PAGINA, total)} {total === 1 ? "obra" : "obras"}</p>
          </div>
          {obras.length ? <CuadriculaObras key={`${slug}/${pagina}/${filtro}`} lista={obras} />
            : <div className="galeria-vacia"><h3>No hay obras de esta categoría</h3><p>Elige «Todas» para continuar el recorrido por {serie.nombre}.</p></div>}
          <Paginacion slug={slug} pagina={pagina} paginas={paginas} filtro={filtro} />
        </section>
        <p className="galeria-consulta leyenda">Abre una ficha para ver la pintura completa y sus datos. Consulta el precio y la disponibilidad por WhatsApp.</p>
      </main>
      <PieDePagina />
    </div>
  );
}
