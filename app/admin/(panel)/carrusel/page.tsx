import Link from "next/link";
import { leerCatalogoAdmin } from "@/lib/admin/catalogo";
import { estadoObra, ordenDePortada, rutaImagen } from "@/lib/catalogo/datos";
import { AvisoGuardado, CabeceraAdmin } from "../../catalogo-ui";
import { EditorPortada } from "./editor";
import estilos from "../../admin.module.css";

// El acceso sin sesión redirige antes de renderizar este segmento privado.
export const instant = false;

export default async function CarruselAdmin({ searchParams }: PageProps<"/admin/carrusel">) {
  const [{ obras, seriesPorId }, { guardado }] = await Promise.all([leerCatalogoAdmin(), searchParams]);
  const visibles = obras.filter((obra) => estadoObra(obra, seriesPorId) === "Publicada");
  const orden = ordenDePortada(visibles).map((obra) => obra.id);
  const opciones = visibles.map((obra) => ({ id: obra.id, titulo: obra.titulo, imagen: rutaImagen(obra) }));

  return (
    <>
      <CabeceraAdmin titulo="Carrusel de inicio" descripcion="Elige las obras de la portada y define en qué orden aparecen."
        acciones={<Link className={estilos.boton} href="/">Ver portada <span aria-hidden="true">↗</span></Link>} />
      {guardado === "portada" && <AvisoGuardado>Carrusel guardado.</AvisoGuardado>}
      <EditorPortada key={orden.join("/")} orden={orden} opciones={opciones} />
    </>
  );
}
