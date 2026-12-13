"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { IMAGEN_ADMINISTRADA } from "@/lib/catalogo/datos";
import { guardarPortada } from "../../catalogo-acciones";
import { FormularioAdmin } from "../../formulario";
import estilos from "../../admin.module.css";

type Pieza = { id: string; titulo: string; imagen: string };

export function EditorPortada({ orden, opciones }: { orden: string[]; opciones: Pieza[] }) {
  const [seleccion, cambiar] = useState(orden);
  const [elegida, elegir] = useState("");
  const [anuncio, anunciar] = useState("");
  const modificado = seleccion.length !== orden.length || seleccion.some((id, indice) => id !== orden[indice]);
  const porId = new Map(opciones.map((obra) => [obra.id, obra]));
  const disponibles = opciones.filter((obra) => !seleccion.includes(obra.id));
  const lista = seleccion.flatMap((id) => {
    const pieza = porId.get(id);
    return pieza ? [pieza] : [];
  });

  function mover(indice: number, cambio: number) {
    const posicion = indice + cambio;
    cambiar((actual) => {
      const reordenada = [...actual];
      [reordenada[indice], reordenada[posicion]] = [reordenada[posicion], reordenada[indice]];
      return reordenada;
    });
    anunciar(`${lista[indice].titulo}, posición ${posicion + 1}.`);
  }

  return (
    <FormularioAdmin accion={guardarPortada} texto="Guardar carrusel">
      <section className={estilos.bloque} aria-label="Obras del carrusel">
        <div className={estilos.cabeceraCarrusel}>
          <div><h2>El recorrido de la portada</h2><p>La primera obra abre el carrusel.</p></div>
          <span className={estilos.estado}>{lista.length} {lista.length === 1 ? "obra" : "obras"}</span>
        </div>
        {orden.map((id) => <input key={id} type="hidden" name="orden_anterior" value={id} />)}
        {lista.length > 0 ? (
          <ol className={estilos.lista}>
            {lista.map(({ id, titulo, imagen }, indice) => (
              <li key={id} className={estilos.filaCarrusel} data-primera={indice === 0}>
                <input type="hidden" name="orden_nuevo" value={id} />
                <span className={estilos.ordenCarrusel} aria-label={"Posición " + (indice + 1)}>{String(indice + 1).padStart(2, "0")}</span>
                <div className={estilos.filaTitulo}>
                  <span className={estilos.miniatura}>
                    <Image src={imagen} alt="" fill sizes="80px" unoptimized={IMAGEN_ADMINISTRADA.test(imagen)} />
                  </span>
                  <span className={estilos.tituloFila}>{titulo}</span>
                </div>
                <div className={estilos.acciones}>
                  <button type="button" className={estilos.boton} disabled={indice === 0} onClick={() => mover(indice, -1)} aria-label={"Subir " + titulo} title="Subir una posición">↑</button>
                  <button type="button" className={estilos.boton} disabled={indice === lista.length - 1} onClick={() => mover(indice, 1)} aria-label={"Bajar " + titulo} title="Bajar una posición">↓</button>
                  <button type="button" className={estilos.enlaceBoton} onClick={() => cambiar((actual) => actual.filter((pieza) => pieza !== id))} aria-label={"Quitar " + titulo}>Quitar</button>
                </div>
              </li>
            ))}
          </ol>
        ) : <p className={estilos.vacio}>Agrega las obras que aparecerán en portada.</p>}
        {disponibles.length > 0 && (
          <div className={estilos.agregarPortada}>
            <label className={estilos.campo}>
              <span>Agregar obra publicada</span>
              <select value={elegida} onChange={(evento) => elegir(evento.currentTarget.value)}>
                <option value="">Selecciona una obra</option>
                {disponibles.map((obra) => <option key={obra.id} value={obra.id}>{obra.titulo}</option>)}
              </select>
            </label>
            <button type="button" className={estilos.boton} disabled={!elegida}
              onClick={() => { cambiar((actual) => [...actual, elegida]); elegir(""); }}>
              Agregar <span aria-hidden="true">+</span>
            </button>
          </div>
        )}
        {opciones.length === 0 && <p className={estilos.vacio}><Link className={estilos.volver} href="/admin/obras">Ir a Obras para publicar una</Link></p>}
      </section>
      <p className={estilos.avisoOrden} role="status" aria-atomic="true">{modificado ? `${anuncio} Hay cambios de orden sin guardar.` : "El orden coincide con la portada actual."}</p>
    </FormularioAdmin>
  );
}
