import Link from "next/link";
import { Suspense } from "react";
import { iniciarSesion } from "../acciones";
import estilos from "../admin.module.css";

type Parametros = Promise<{ error?: string | string[] }>;

const mensajes = {
  acceso: "Esta cuenta todavía no tiene acceso al panel.",
  configuracion: "Revisa las variables de Supabase en .env.local.",
  credenciales: "Revisa tu correo y contraseña e inténtalo de nuevo.",
};

async function AvisoDeAcceso({ parametros }: { parametros: Parametros }) {
  const { error } = await parametros;
  if (typeof error !== "string" || !Object.hasOwn(mensajes, error)) {
    return null;
  }

  return <p role="alert" className={estilos.aviso}>{mensajes[error as keyof typeof mensajes]}</p>;
}

export default function InicioDeSesion({ searchParams }: { searchParams: Parametros }) {
  return (
    <main className={estilos.acceso}>
      <section className={estilos.tarjeta} aria-labelledby="titulo-acceso">
        <Link href="/" className="marca">De la Toba</Link>
        <h1 id="titulo-acceso">Acceso al panel</h1>
        <Suspense fallback={null}>
          <AvisoDeAcceso parametros={searchParams} />
        </Suspense>
        <form action={iniciarSesion} className={estilos.formulario}>
          <label htmlFor="correo-admin">Correo electrónico</label>
          <input id="correo-admin" name="correo" type="email" autoComplete="username" required />
          <label htmlFor="contrasena-admin">Contraseña</label>
          <input id="contrasena-admin" name="contrasena" type="password" autoComplete="current-password" required />
          <button type="submit" className="accion accion--principal">Entrar</button>
        </form>
      </section>
    </main>
  );
}
