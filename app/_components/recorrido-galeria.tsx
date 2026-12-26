import Image from "next/image";
import Link from "next/link";
import type { SeriePublica } from "@/lib/catalogo/publico";
import { filtros, rutaIndice, rutaPaginaSerie, type Filtro } from "@/lib/catalogo/consulta";
import { Icono } from "./portafolio";

export function FiltrosGaleria({ filtro, serie }: { filtro: Filtro; serie?: string }) {
  return (
    <nav className="filtros" aria-label="Filtrar por categoría">
      {filtros.map((nombre) => (
        <Link key={nombre} prefetch={false} className="filtro"
          href={serie ? rutaPaginaSerie(serie, 1, nombre) : rutaIndice(nombre)}
          aria-current={filtro === nombre ? "page" : undefined}>
          {nombre}
        </Link>
      ))}
    </nav>
  );
}

export function TarjetaSerie({ serie, filtro, orden }: { serie: SeriePublica; filtro: Filtro; orden: number }) {
  return (
    <article id={"serie-" + serie.slug} className="serie-portada" tabIndex={-1}>
      <Link href={rutaPaginaSerie(serie.slug, 1, filtro)} prefetch={false} className="serie-portada-enlace" data-entrada>
        <div className="serie-portada-imagen">
          <Image src={serie.portada.imagen} alt={serie.portada.alt} fill
            unoptimized={serie.portada.imagen.startsWith("/media/obras/")}
            sizes={orden === 0 ? "(max-width: 760px) calc(100vw - 40px), (min-width: 2800px) 1700px, 62vw" : "(max-width: 359px) calc(100vw - 40px), (max-width: 900px) 44vw, (min-width: 2800px) 820px, 30vw"}
            loading={orden < 3 ? "eager" : "lazy"} />
          <span className="serie-portada-numero" aria-hidden="true">{String(orden + 1).padStart(2, "0")}</span>
        </div>
        <div className="serie-portada-info">
          <div><h2>{serie.nombre}</h2><p className="leyenda">{serie.total} {serie.total === 1 ? "obra publicada" : "obras publicadas"}{filtro !== "Todas" ? ` · ${filtro}` : ""}</p></div>
          <span className="serie-portada-flecha" aria-hidden="true"><Icono flecha="diagonal-tinta" /></span>
        </div>
      </Link>
    </article>
  );
}

export function Paginacion({ slug, pagina, paginas, filtro }: { slug: string; pagina: number; paginas: number; filtro: Filtro }) {
  if (paginas <= 1) return null;
  const numeros = [...new Set([1, ...[pagina - 1, pagina, pagina + 1].filter((numero) => numero > 0 && numero <= paginas), paginas])].sort((a, b) => a - b);
  const destino = (numero: number) => rutaPaginaSerie(slug, numero, filtro) + "#obras-serie";
  return (
    <nav className="paginacion" aria-label="Páginas de obras de la serie">
      {pagina > 1 ? <Link prefetch={false} className="paginacion-direccion" rel="prev" href={destino(pagina - 1)}><Icono flecha="izquierda-marfil" />Anterior</Link>
        : <span className="paginacion-direccion" aria-disabled="true"><Icono flecha="izquierda-marfil" />Anterior</span>}
      <ol className="paginacion-numeros">
        {numeros.map((numero, indice) => (
          <li key={numero}>
            {indice > 0 && numero - numeros[indice - 1] > 1 && <span className="paginacion-salto" aria-hidden="true">…</span>}
            <Link prefetch={false} href={destino(numero)} aria-current={numero === pagina ? "page" : undefined} aria-label={`Página ${numero}${numero === pagina ? ", actual" : ""}`}>{numero}</Link>
          </li>
        ))}
      </ol>
      {pagina < paginas ? <Link prefetch={false} className="paginacion-direccion" rel="next" href={destino(pagina + 1)}>Siguiente<Icono flecha="derecha-tinta" /></Link>
        : <span className="paginacion-direccion" aria-disabled="true">Siguiente<Icono flecha="derecha-tinta" /></span>}
    </nav>
  );
}

export function DatosEstructurados({ datos }: { datos: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, "\\u003c") }} />;
}
