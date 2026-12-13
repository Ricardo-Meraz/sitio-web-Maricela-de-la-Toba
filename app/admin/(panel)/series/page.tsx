import Link from "next/link";
import { leerCatalogoAdmin } from "@/lib/admin/catalogo";
import { AvisoGuardado, CabeceraAdmin, Estado, MiniaturaObra } from "../../catalogo-ui";
import estilos from "../../admin.module.css";

// El acceso sin sesión redirige antes de renderizar este segmento privado.
export const instant = false;

export default async function SeriesAdmin({ searchParams }: PageProps<"/admin/series">) {
  const [{ series, obras }, { guardado }] = await Promise.all([leerCatalogoAdmin(), searchParams]);
  const conteo = new Map<string, number>();
  for (const obra of obras) {
    if (obra.serie_id) conteo.set(obra.serie_id, (conteo.get(obra.serie_id) ?? 0) + 1);
  }

  return (
    <>
      <CabeceraAdmin titulo="Series" descripcion="Organiza las obras en las secciones de la galería."
        acciones={<Link className={estilos.botonPrincipal} href="/admin/series/nueva">Nueva serie <span aria-hidden="true">+</span></Link>} />
      {guardado === "serie" && <AvisoGuardado>Serie guardada.</AvisoGuardado>}
      <section className={estilos.bloque} aria-label="Series del catálogo">
        <div className={estilos.listaCabecera} aria-hidden="true"><span>Serie</span><span>Obras</span><span>Estado</span><span>Ficha</span></div>
        {series.length === 0 ? <p className={estilos.vacio}>Agrega la primera serie de la galería.</p> : (
          <ul className={estilos.lista}>
            {series.map((serie) => {
              const total = conteo.get(serie.id) ?? 0;
              const portada = obras.find((obra) => obra.serie_id === serie.id && obra.publicada)
                ?? obras.find((obra) => obra.serie_id === serie.id);
              return (
                <li key={serie.id} className={estilos.fila}>
                  <div className={estilos.filaTitulo}>
                    {portada && <MiniaturaObra obra={portada} />}
                    <div>
                      <Link className={estilos.tituloFila} href={"/admin/series/" + serie.id}>{serie.nombre}</Link>
                      {serie.descripcion && <p className={estilos.secundario}>{serie.descripcion}</p>}
                    </div>
                  </div>
                  <span className={estilos.secundario}>{total} {total === 1 ? "obra" : "obras"}</span>
                  <Estado estado={serie.publicada ? "Publicada" : "Oculta"} />
                  <Link className={estilos.boton} href={"/admin/series/" + serie.id} aria-label={"Editar " + serie.nombre}>Editar</Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </>
  );
}
