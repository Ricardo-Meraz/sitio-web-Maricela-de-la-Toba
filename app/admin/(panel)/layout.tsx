import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { exigirAdministrador } from "@/lib/admin/acceso";
import { cerrarSesion } from "../acciones";
import { NavegacionAdmin } from "../navegacion";
import estilos from "../admin.module.css";

async function PanelAutorizado({ children }: { children: ReactNode }) {
  const { usuario } = await exigirAdministrador();

  return (
    <div className={estilos.marco}>
      <aside className={estilos.lateral}>
        <Link className={estilos.marcaAdmin} href="/admin">
          <span>Panel del sitio</span>
          <strong>Maricela de la Toba</strong>
        </Link>
        <NavegacionAdmin />
        <div className={estilos.sesion}>
          <Link href="/" className={estilos.verSitio}>Ver sitio <span aria-hidden="true">↗</span></Link>
          <p className={estilos.cuenta}>{usuario.email}</p>
          <form action={cerrarSesion}>
            <button type="submit" className={estilos.enlaceBoton}>Cerrar sesión</button>
          </form>
        </div>
      </aside>
      <main className={estilos.contenidoAdmin} id="contenido-admin">{children}</main>
    </div>
  );
}

export default function MarcoAdmin({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<p className={estilos.contenedor} role="status">Cargando panel…</p>}>
      <PanelAutorizado>{children}</PanelAutorizado>
    </Suspense>
  );
}
