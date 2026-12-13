"use client";

import estilos from "../admin.module.css";

export default function ErrorPanel({ reset }: { reset: () => void }) {
  return (
    <section className={estilos.contenedor} role="alert">
      <h1>El panel no pudo cargar</h1>
      <p>Revisa la conexión y que el SQL del panel esté aplicado en Supabase.</p>
      <button type="button" onClick={reset} className={estilos.boton}>Volver a cargar</button>
    </section>
  );
}
