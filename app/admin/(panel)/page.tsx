import Link from "next/link";
import { leerCatalogoAdmin } from "@/lib/admin/catalogo";
import { estadoObra, ordenDePortada } from "@/lib/catalogo/datos";
import { CabeceraAdmin, MiniaturaObra } from "../catalogo-ui";
import estilos from "../admin.module.css";

// El acceso sin sesión redirige antes de renderizar este segmento privado.
export const instant = false;

export default async function Admin({ searchParams }: PageProps<"/admin">) {
  const [{ obras, series, seriesPorId }, { error }] = await Promise.all([leerCatalogoAdmin(), searchParams]);
  const visibles = obras.filter((obra) => estadoObra(obra, seriesPorId) === "Publicada");
  const portada = ordenDePortada(visibles);
  const indicadores = [
    { nombre: "Obras", total: obras.length, detalle: visibles.length + " en la galería", href: "/admin/obras" },
    { nombre: "Series", total: series.length, detalle: series.filter((serie) => serie.publicada).length + " publicadas", href: "/admin/series" },
    { nombre: "Carrusel", total: portada.length, detalle: "Obras en portada", href: "/admin/carrusel" },
  ];
  const destacada = portada[0];

  return (
    <>
      <CabeceraAdmin titulo="Tu colección" descripcion="Gestiona las obras, las series y el recorrido de la portada."
        acciones={<Link className={estilos.botonPrincipal} href="/admin/obras/nueva">Nueva obra <span aria-hidden="true">+</span></Link>} />
      {error === "salida" && <p className={estilos.errorForm} role="alert">Vuelve a intentar cerrar la sesión.</p>}
      <div className={estilos.indicadores}>
        {indicadores.map(({ nombre, total, detalle, href }) => (
          <Link href={href} key={href} className={estilos.indicador}>
            <span className={estilos.indicadorNombre}>{nombre}<span aria-hidden="true">↗</span></span>
            <strong>{total}</strong>
            <span className={estilos.secundario}>{detalle}</span>
          </Link>
        ))}
      </div>
      <section className={estilos.resumenPortada} data-vacio={!destacada} aria-labelledby="portada-admin">
        {destacada && <MiniaturaObra obra={destacada} grande />}
        <div className={estilos.resumenTexto}>
          <p className={estilos.ceja}>La primera mirada · Portada</p>
          <h2 id="portada-admin">{destacada?.titulo ?? "Prepara la portada"}</h2>
          {destacada ? (
            <>
              <p>{seriesPorId.get(destacada.serie_id ?? "")?.nombre ?? "Sin serie"}{destacada.pie ? " · " + destacada.pie : ""}</p>
              {destacada.descripcion && <p className={estilos.resumenDescripcion}>{destacada.descripcion}</p>}
            </>
          ) : <p>Elige las obras que se mostrarán al abrir el sitio y define su recorrido.</p>}
          <Link className={estilos.botonPrincipal} href="/admin/carrusel">Editar carrusel <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  );
}
