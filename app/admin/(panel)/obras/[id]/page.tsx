import Link from "next/link";
import { notFound } from "next/navigation";
import { leerCatalogoAdmin } from "@/lib/admin/catalogo";
import { estadoObra, rutaImagen } from "@/lib/catalogo/datos";
import { guardarObra } from "../../../catalogo-acciones";
import { CabeceraAdmin, Campo } from "../../../catalogo-ui";
import { ArchivoObra, FormularioAdmin } from "../../../formulario";
import estilos from "../../../admin.module.css";

// El acceso sin sesión redirige antes de renderizar este segmento privado.
export const instant = false;

export default async function ObraAdmin({ params }: PageProps<"/admin/obras/[id]">) {
  const [{ id }, { obras, series, seriesPorId }] = await Promise.all([params, leerCatalogoAdmin()]);
  const obra = obras.find((registro) => registro.id === id);
  if (id !== "nueva" && !obra) notFound();

  const visible = obra && estadoObra(obra, seriesPorId) === "Publicada";
  const ordenNuevo = obras.reduce((orden, pieza) => Math.max(orden, pieza.orden), 0) + 1;

  return (
    <>
      <CabeceraAdmin titulo={obra ? "Editar obra" : "Nueva obra"}
        volver={{ href: "/admin/obras", texto: "Obras" }}
        acciones={visible && <Link href={"/galeria/" + obra.slug} className={estilos.boton}>Ver ficha pública <span aria-hidden="true">↗</span></Link>} />
      <FormularioAdmin accion={guardarObra} texto="Guardar obra" cancelar="/admin/obras">
        {obra && <><input type="hidden" name="id" value={obra.id} /><input type="hidden" name="revision" value={obra.revision} /></>}
        <div className={estilos.distribucionEditor}>
          <section className={estilos.tarjetaEditor} aria-labelledby="ficha-obra">
            <h2 id="ficha-obra"><span className={estilos.numeroSeccion} aria-hidden="true">01</span> Ficha de la obra</h2>
            <Campo etiqueta="Título" hijos={<input name="titulo" defaultValue={obra?.titulo} maxLength={180} required />} />
            <div className={estilos.dosCampos}>
              <Campo etiqueta="Categoría" hijos={
                <select name="categoria" defaultValue={obra?.categoria ?? "Figurativa"}>
                  <option>Figurativa</option><option>Abstracta</option>
                </select>
              } />
              <Campo etiqueta="Serie" hijos={
                <select name="serie_id" defaultValue={obra?.serie_id ?? ""}>
                  <option value="">Sin serie</option>
                  {series.map((serie) => <option key={serie.id} value={serie.id}>{serie.nombre}{serie.publicada ? "" : " (oculta)"}</option>)}
                </select>
              } />
            </div>
            <Campo etiqueta="Pie de obra" detalle="Se muestra en la tarjeta de la galería." hijos={<input name="pie" defaultValue={obra?.pie} placeholder="Técnica mixta · 2016" maxLength={180} />} />
            <Campo etiqueta="Descripción" hijos={<textarea name="descripcion" rows={4} defaultValue={obra?.descripcion} maxLength={4000} />} />
            <details className={estilos.detalles}>
              <summary>Créditos y datos técnicos</summary>
              <div className={estilos.detallesCampos}>
                <div className={estilos.dosCampos}>
                  <Campo etiqueta="Crédito de la imagen" hijos={<input name="credito" defaultValue={obra?.credito} maxLength={180} />} />
                  <Campo etiqueta="Enlace de la fuente" hijos={<input type="url" name="fuente" defaultValue={obra?.fuente} maxLength={800} />} />
                </div>
                <Campo etiqueta="Datos de la obra" detalle="Escribe un dato por línea. Ejemplo «Técnica: óleo sobre tela»." hijos={
                  <textarea name="datos" rows={4} defaultValue={obra?.datos.map(({ etiqueta, valor }) => etiqueta + ": " + valor).join("\n")} maxLength={4000} />
                } />
                <Campo etiqueta="Nota de la imagen" hijos={<textarea name="nota_imagen" rows={3} defaultValue={obra?.nota_imagen ?? ""} maxLength={1500} />} />
                <label className={estilos.casilla}>
                  <input type="checkbox" name="titulo_descriptivo" value="true" defaultChecked={obra?.titulo_descriptivo} />
                  El título es descriptivo
                </label>
              </div>
            </details>
          </section>
          <div className={estilos.columnaEditor}>
            <section className={estilos.tarjetaEditor} aria-labelledby="imagen-obra">
              <h2 id="imagen-obra"><span className={estilos.numeroSeccion} aria-hidden="true">02</span> Imagen</h2>
              <ArchivoObra imagen={obra ? rutaImagen(obra) : undefined} />
              <Campo etiqueta="Texto alternativo" detalle="Describe brevemente lo que se ve en la imagen." hijos={<input name="alt" defaultValue={obra?.alt} maxLength={300} />} />
              <details className={estilos.detalles}>
                <summary>Encuadre de la imagen</summary>
                <div className={estilos.detallesCampos}>
                  <Campo etiqueta="Posición" detalle="Por ejemplo «center 40%»." hijos={<input name="encuadre" defaultValue={obra?.encuadre ?? ""} maxLength={60} />} />
                  <Campo etiqueta="Posición en portada" hijos={<input name="encuadre_portada" defaultValue={obra?.encuadre_portada ?? ""} maxLength={60} />} />
                  <Campo etiqueta="Ajuste en portada" hijos={
                    <select name="ajuste_portada" defaultValue={obra?.ajuste_portada ?? ""}>
                      <option value="">Predeterminado</option><option value="cover">Llenar espacio</option><option value="contain">Imagen completa</option>
                    </select>
                  } />
                </div>
              </details>
            </section>
            <section className={estilos.tarjetaEditor} aria-labelledby="publicar-obra">
              <h2 id="publicar-obra"><span className={estilos.numeroSeccion} aria-hidden="true">03</span> Publicación</h2>
              <Campo etiqueta="Estado" detalle="La serie también debe estar publicada para mostrar esta obra." hijos={
                <select name="publicada" defaultValue={String(obra?.publicada ?? false)}>
                  <option value="false">Borrador</option><option value="true">Publicada</option>
                </select>
              } />
              <Campo etiqueta="Orden en galería" hijos={<input type="number" name="orden" min={0} max={2147483647} defaultValue={obra?.orden ?? Math.min(ordenNuevo, 2147483647)} required />} />
              {!obra && <Campo etiqueta="Nombre en la URL" detalle="Se genera a partir del título si dejas el campo vacío." hijos={<input name="slug" maxLength={180} />} />}
            </section>
          </div>
        </div>
      </FormularioAdmin>
    </>
  );
}
