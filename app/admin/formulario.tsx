"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition, type FormEvent, type ReactNode } from "react";
import { IMAGEN_ADMINISTRADA, MAX_BYTES_IMAGEN } from "@/lib/catalogo/datos";
import estilos from "./admin.module.css";

type Accion = (formulario: FormData) => Promise<{ error: string } | { destino: string }>;

export function FormularioAdmin({ accion, texto, cancelar, children }: {
  accion: Accion;
  texto: string;
  cancelar?: string;
  children: ReactNode;
}) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pendiente, iniciar] = useTransition();

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (pendiente) return;
    const datos = new FormData(evento.currentTarget);
    setError("");
    iniciar(async () => {
      const resultado = await accion(datos);
      if ("error" in resultado) setError(resultado.error);
      else router.replace(resultado.destino);
    });
  }

  return (
    <form onSubmit={enviar} className={estilos.editor} aria-busy={pendiente}>
      <fieldset disabled={pendiente} className={estilos.campos}>
        {children}
      </fieldset>
      {error && <p role="alert" className={estilos.errorForm}>{error}</p>}
      <div className={estilos.pieFormulario}>
        <p role="status">{pendiente ? "Guardando los cambios…" : "Los cambios se aplican al guardar."}</p>
        <div className={estilos.acciones}>
          <button type="submit" disabled={pendiente} className={estilos.botonPrincipal}>{pendiente && <span className={estilos.girando} aria-hidden="true" />}{pendiente ? "Guardando…" : texto}</button>
          {cancelar && <Link href={cancelar} className={estilos.boton}>Cancelar</Link>}
        </div>
      </div>
    </form>
  );
}

export function ArchivoObra({ imagen }: { imagen?: string }) {
  const [previa, setPrevia] = useState("");
  const src = previa || imagen;

  useEffect(() => () => { if (previa) URL.revokeObjectURL(previa); }, [previa]);

  return (
    <div className={estilos.carga}>
      {src ? (
        <div className={estilos.previa}>
          <Image src={src} alt={previa ? "Vista previa de la imagen" : "Imagen actual de la obra"} fill sizes="400px"
            unoptimized={Boolean(previa) || IMAGEN_ADMINISTRADA.test(src)} />
        </div>
      ) : <div className={estilos.previaVacia}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true"><path d="M3 3h18v18H3z M3 17l5-5 4 4 3-3 6 6" /><circle cx="15" cy="8" r="2" /></svg>
        <span>Tu obra se verá aquí</span>
      </div>}
      <label className={estilos.campo}>
        <span>{imagen ? "Reemplazar imagen" : "Imagen de la obra"}</span>
        <input type="file" name="archivo" accept="image/jpeg,image/png,image/webp" required={!imagen}
          onChange={(evento) => {
            const archivo = evento.currentTarget.files?.[0];
            const excede = Boolean(archivo && archivo.size > MAX_BYTES_IMAGEN);
            evento.currentTarget.setCustomValidity(excede ? "El archivo debe pesar hasta 4 MB." : "");
            setPrevia(archivo && !excede ? URL.createObjectURL(archivo) : "");
          }} />
        <small>JPG, PNG o WebP de hasta 4 MB.</small>
      </label>
    </div>
  );
}
