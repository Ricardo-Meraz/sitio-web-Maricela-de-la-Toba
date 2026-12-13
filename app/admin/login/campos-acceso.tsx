"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import estilos from "../admin.module.css";

export function CamposAcceso() {
  const [visible, mostrar] = useState(false);
  const { pending } = useFormStatus();

  return (
    <div className={estilos.camposAcceso} aria-busy={pending}>
      <label className={estilos.campo} htmlFor="correo-admin">
        <span>Correo electrónico</span>
        <input id="correo-admin" name="correo" type="email" autoComplete="username" required readOnly={pending} placeholder="tu@correo.com" />
      </label>
      <div className={estilos.campo}>
        <label htmlFor="contrasena-admin">Contraseña</label>
        <div className={estilos.contrasena}>
          <input id="contrasena-admin" name="contrasena" type={visible ? "text" : "password"} autoComplete="current-password" required readOnly={pending} />
          <button type="button" onClick={() => mostrar(!visible)} disabled={pending}
            aria-controls="contrasena-admin" aria-pressed={visible} aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
              <circle cx="12" cy="12" r="3" />
              {visible && <path d="m3 3 18 18" />}
            </svg>
          </button>
        </div>
      </div>
      <button type="submit" className={estilos.botonPrincipal} disabled={pending}>
        {pending ? <><span className={estilos.girando} aria-hidden="true" /> Entrando…</> : <>Entrar <span aria-hidden="true">→</span></>}
      </button>
      <span className="solo-lectores" role="status">{pending ? "Entrando al panel…" : ""}</span>
    </div>
  );
}
