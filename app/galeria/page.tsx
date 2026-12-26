import type { Metadata } from "next";
import { leerIndiceSeries } from "@/lib/catalogo/publico";
import { leerConsulta } from "@/lib/catalogo/consulta";
import { metadataPagina } from "@/lib/seo";
import { Encabezado, PieDePagina } from "../_components/portafolio";
import { FiltrosGaleria, TarjetaSerie } from "../_components/recorrido-galeria";
import { RevelarObras } from "../_components/revelar-obras";

export async function generateMetadata({ searchParams }: PageProps<"/galeria">): Promise<Metadata> {
  const { filtro } = leerConsulta(await searchParams);
  const series = await leerIndiceSeries("Todas");
  const portada = series[0]?.portada;
  return metadataPagina({
    titulo: filtro === "Todas" ? "Galería por series" : `Galería · Pintura ${filtro.toLowerCase()}`,
    descripcion: "Explora las series de pintura de Maricela de la Toba. Descubre las obras, su técnica y medidas, y consulta precio y disponibilidad por WhatsApp.",
    ruta: "/galeria", imagen: portada?.imagen, alt: portada?.alt, indexable: filtro === "Todas",
  });
}

export default async function Galeria({ searchParams }: PageProps<"/galeria">) {
  const { filtro } = leerConsulta(await searchParams);
  const [series, todas] = await Promise.all([leerIndiceSeries(filtro), leerIndiceSeries("Todas")]);
  const total = todas.reduce((suma, serie) => suma + serie.total, 0);
  return (
    <div className="sitio tema-galeria sitio-galeria">
      <Encabezado activa="galeria" />
      <main id="contenido-galeria" className="pagina contenedor galeria galeria-series" tabIndex={-1}>
        <header className="galeria-entrada">
          <div>
            <p className="versales">El catálogo de Maricela</p>
            <h1 id="titulo-galeria">Galería</h1>
          </div>
          <div className="galeria-entrada-texto"><p className="introduccion">Pintura figurativa y abstracta. Un recorrido por las series de Maricela de la Toba.</p><p className="leyenda">{todas.length} series <span aria-hidden="true">·</span> {total} obras publicadas</p></div>
        </header>
        <div className="galeria-barra">
          <FiltrosGaleria filtro={filtro} />
          <p className="leyenda">{series.length} {series.length === 1 ? "serie para explorar" : "series para explorar"}</p>
        </div>
        <RevelarObras key={filtro}>
          <div className="series-cuadricula" data-editorial={series.length >= 3 || undefined} aria-label="Series publicadas">
            {series.map((serie, orden) => <TarjetaSerie key={serie.slug} serie={serie} filtro={filtro} orden={orden} />)}
          </div>
        </RevelarObras>
        {series.length === 0 && <div className="galeria-vacia"><h2>Una pausa en el recorrido</h2><p>No hay series con obras de esta categoría. Prueba con «Todas».</p></div>}
        <p className="galeria-consulta leyenda">Entra en una obra para conocer su ficha. Puedes consultar el precio y la disponibilidad directamente con Maricela por WhatsApp.</p>
      </main>
      <PieDePagina />
    </div>
  );
}
