import Image from "next/image";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { SelectorTema } from "@/app/_components/selector-tema";
import { exigirAdministrador } from "@/lib/admin/acceso";
import { cerrarSesion } from "../acciones";
import { NavegacionAdmin } from "../navegacion";
import CargandoPanel from "./loading";
import estilos from "../admin.module.css";

async function PanelAutorizado({ children }: { children: ReactNode }) {
  const { usuario } = await exigirAdministrador();

  return (
    <div className={`tema-galeria ${estilos.marco}`}>
      <aside className={estilos.lateral}>
        <Link className={estilos.marcaAdmin} href="/admin">
          <span>Gestión del sitio</span>
          <strong>Maricela de la Toba</strong>
        </Link>
        <NavegacionAdmin />
        <div className={estilos.lateralObra}>
          <div><Image src="/obras/mi-geografia.webp" alt="" fill sizes="220px" loading="eager" /></div>
          <p>Un espacio para la obra de Maricela.</p>
        </div>
        <div className={estilos.sesion}>
          <Link href="/" className={estilos.verSitio}>Ver sitio <span aria-hidden="true">↗</span></Link>
          <p className={estilos.cuenta}>{usuario.email}</p>
          <form action={cerrarSesion}>
            <button type="submit" className={estilos.enlaceBoton}>Cerrar sesión</button>
          </form>
        </div>
      </aside>
      <main className={estilos.contenidoAdmin} id="contenido-admin">
        <div className={estilos.barraPanel}><span>El espacio de Maricela</span><SelectorTema /></div>
        {children}
      </main>
    </div>
  );
}

export default function MarcoAdmin({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<div className={`tema-galeria ${estilos.cargandoMarco}`}><CargandoPanel /></div>}>
      <PanelAutorizado>{children}</PanelAutorizado>
    </Suspense>
  );
}
