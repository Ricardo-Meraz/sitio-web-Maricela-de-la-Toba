import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { IMAGEN_ADMINISTRADA, rutaImagen, type ObraRegistro } from "@/lib/catalogo/datos";
import estilos from "./admin.module.css";

export function CabeceraAdmin({ titulo, descripcion, volver, acciones }: {
  titulo: string;
  descripcion?: string;
  volver?: { href: string; texto: string };
  acciones?: ReactNode;
}) {
  return (
    <header className={estilos.cabeceraAdmin}>
      <div>
        {volver && <Link href={volver.href} className={estilos.volver}><span aria-hidden="true">←</span> {volver.texto}</Link>}
        <h1>{titulo}</h1>
        {descripcion && <p>{descripcion}</p>}
      </div>
      {acciones && <div className={estilos.acciones}>{acciones}</div>}
    </header>
  );
}

export function Estado({ estado }: { estado: string }) {
  return <span className={estilos.estado} data-publicada={estado === "Publicada"}>{estado}</span>;
}

export function MiniaturaObra({ obra, grande = false }: { obra: ObraRegistro; grande?: boolean }) {
  const imagen = rutaImagen(obra);
  return (
    <span className={grande ? estilos.imagenDestacada : estilos.miniatura}>
      <Image src={imagen} alt="" fill sizes={grande ? "(max-width: 760px) 100vw, (min-width: 2200px) 960px, 50vw" : "80px"} loading={grande ? "eager" : "lazy"}
        unoptimized={IMAGEN_ADMINISTRADA.test(imagen)} style={{ objectPosition: obra.encuadre ?? "center" }} />
    </span>
  );
}

export function AvisoGuardado({ children }: { children: ReactNode }) {
  return <p className={estilos.guardado} role="status">{children}</p>;
}

export function Campo({ etiqueta, detalle, hijos }: { etiqueta: string; detalle?: string; hijos: ReactNode }) {
  return (
    <label className={estilos.campo}>
      <span>{etiqueta}</span>
      {hijos}
      {detalle && <small>{detalle}</small>}
    </label>
  );
}
