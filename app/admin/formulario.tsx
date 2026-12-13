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
    <form onSubmit={enviar} className={estilos.editor}>
      <fieldset disabled={pendiente} className={estilos.campos}>
        {children}
      </fieldset>
      {error && <p role="alert" className={estilos.errorForm}>{error}</p>}
      <div className={estilos.pieFormulario}>
        <button type="submit" disabled={pendiente} className={estilos.botonPrincipal}>{pendiente ? "Guardando…" : texto}</button>
        {cancelar && <Link href={cancelar} className={estilos.boton}>Cancelar</Link>}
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
      {src && (
        <div className={estilos.previa}>
          <Image src={src} alt={previa ? "Vista previa de la imagen" : "Imagen actual de la obra"} fill sizes="400px"
            unoptimized={Boolean(previa) || IMAGEN_ADMINISTRADA.test(src)} />
        </div>
      )}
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
