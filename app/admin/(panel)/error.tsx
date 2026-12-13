"use client";

import estilos from "../admin.module.css";

export default function ErrorPanel({ reset }: { reset: () => void }) {
  return (
    <section className={estilos.contenedor} role="alert">
      <p className={estilos.ceja}>El catálogo sigue aquí</p>
      <h1>El panel no pudo cargar</h1>
      <p>No pudimos recuperar el contenido. Comprueba la conexión y vuelve a intentarlo.</p>
      <button type="button" onClick={reset} className={estilos.boton}>Volver a cargar</button>
    </section>
  );
}
