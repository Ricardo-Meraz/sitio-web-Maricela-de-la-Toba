import { notFound } from "next/navigation";
import { leerCatalogoAdmin } from "@/lib/admin/catalogo";
import { guardarSerie } from "../../../catalogo-acciones";
import { CabeceraAdmin, Campo } from "../../../catalogo-ui";
import { FormularioAdmin } from "../../../formulario";
import estilos from "../../../admin.module.css";

// El acceso sin sesión redirige antes de renderizar este segmento privado.
export const instant = false;

export default async function SerieAdmin({ params }: PageProps<"/admin/series/[id]">) {
  const [{ id }, { series }] = await Promise.all([params, leerCatalogoAdmin()]);
  const serie = series.find((registro) => registro.id === id);
  if (id !== "nueva" && !serie) notFound();
  const ordenNuevo = series.reduce((orden, registro) => Math.max(orden, registro.orden), 0) + 1;

  return (
    <>
      <CabeceraAdmin titulo={serie ? "Editar serie" : "Nueva serie"} volver={{ href: "/admin/series", texto: "Series" }} />
      <FormularioAdmin accion={guardarSerie} texto="Guardar serie" cancelar="/admin/series">
        <div className={estilos.tarjetaEditor}>
          <h2>Datos de la serie</h2>
          {serie && <><input type="hidden" name="id" value={serie.id} /><input type="hidden" name="revision" value={serie.revision} /></>}
          <Campo etiqueta="Nombre" hijos={<input name="nombre" defaultValue={serie?.nombre} maxLength={180} required />} />
          {!serie && <Campo etiqueta="Nombre en la URL" detalle="Se genera a partir del nombre de la serie si dejas el campo vacío." hijos={<input name="slug" maxLength={180} />} />}
          <Campo etiqueta="Descripción de la serie" hijos={<textarea name="descripcion" defaultValue={serie?.descripcion} rows={4} maxLength={3000} />} />
          <div className={estilos.dosCampos}>
            <Campo etiqueta="Orden en galería" hijos={<input type="number" name="orden" min={0} max={2147483647} defaultValue={serie?.orden ?? Math.min(ordenNuevo, 2147483647)} required />} />
            <Campo etiqueta="Estado" detalle="Al ocultar una serie se ocultan sus obras de la galería y la portada." hijos={
              <select name="publicada" defaultValue={String(serie?.publicada ?? false)}>
                <option value="false">Oculta</option><option value="true">Publicada</option>
              </select>
            } />
          </div>
        </div>
      </FormularioAdmin>
    </>
  );
}
