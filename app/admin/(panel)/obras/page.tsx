import Link from "next/link";
import { leerCatalogoAdmin } from "@/lib/admin/catalogo";
import { estadoObra } from "@/lib/catalogo/datos";
import { AvisoGuardado, CabeceraAdmin, Estado, MiniaturaObra } from "../../catalogo-ui";
import estilos from "../../admin.module.css";

// El acceso sin sesión redirige antes de renderizar este segmento privado.
export const instant = false;

function normalizar(texto: string) {
  return texto.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

export default async function ObrasAdmin({ searchParams }: PageProps<"/admin/obras">) {
  const [{ obras, seriesPorId }, parametros] = await Promise.all([leerCatalogoAdmin(), searchParams]);
  const busqueda = typeof parametros.q === "string" ? parametros.q.trim() : "";
  const consulta = normalizar(busqueda);
  const filas = obras.filter((obra) => normalizar(obra.titulo).includes(consulta));

  return (
    <>
      <CabeceraAdmin titulo="Obras" descripcion="Agrega imágenes, edita las fichas y elige qué obras aparecen en la galería."
        acciones={<Link className={estilos.botonPrincipal} href="/admin/obras/nueva">Nueva obra <span aria-hidden="true">+</span></Link>} />
      {parametros.guardado === "obra" && <AvisoGuardado>Obra guardada.</AvisoGuardado>}
      <section className={estilos.bloque} aria-label="Obras del catálogo">
        <form className={estilos.busqueda} action="/admin/obras">
          <label htmlFor="buscar-obra" className="solo-lectores">Título de la obra</label>
          <input id="buscar-obra" type="search" name="q" defaultValue={busqueda} placeholder="Buscar por título" maxLength={180} />
          <button type="submit" className={estilos.boton}>Buscar</button>
          {busqueda && <Link href="/admin/obras" className={estilos.volver}>Quitar búsqueda</Link>}
        </form>
        <div className={estilos.listaCabecera} aria-hidden="true"><span>Obra · {filas.length}</span><span>Serie</span><span>Estado</span><span>Ficha</span></div>
        {filas.length === 0 ? (
          <p className={estilos.vacio}>{busqueda ? "No encontramos obras con ese título." : "Agrega la primera obra de la galería."}</p>
        ) : (
          <ul className={estilos.lista}>
            {filas.map((obra) => (
              <li key={obra.id} className={estilos.fila}>
                <div className={estilos.filaTitulo}>
                  <MiniaturaObra obra={obra} />
                  <div>
                    <Link className={estilos.tituloFila} href={"/admin/obras/" + obra.id}>{obra.titulo}</Link>
                    <p className={estilos.secundario}>{obra.categoria}</p>
                  </div>
                </div>
                <span className={estilos.secundario}>{seriesPorId.get(obra.serie_id ?? "")?.nombre ?? "Sin serie"}</span>
                <Estado estado={estadoObra(obra, seriesPorId)} />
                <Link className={estilos.boton} href={"/admin/obras/" + obra.id} aria-label={"Editar " + obra.titulo}>Editar</Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
