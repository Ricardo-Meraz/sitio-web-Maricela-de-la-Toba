import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { contacto, facebook, instagram, rutaObra, type Obra } from "../_data/catalogo";
import { SelectorTema } from "./selector-tema";
import { RevelarObras } from "./revelar-obras";

type Seccion = "inicio" | "galeria" | "artista";
type Flecha = "diagonal-tinta" | "diagonal-marfil" | "derecha-tinta" | "izquierda-marfil";
type Apariencia = "principal" | "contorno" | "piedra";

const navegacion = [
  { seccion: "inicio", ruta: "/", nombre: "Inicio" },
  { seccion: "galeria", ruta: "/galeria", nombre: "Galería" },
  { seccion: "artista", ruta: "/la-artista", nombre: "La artista" },
] as const;

export function Icono({ flecha }: { flecha: Flecha }) {
  const diagonal = flecha.startsWith("diagonal");
  return (
    <svg className="icono" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={diagonal ? "M6 18 18 6M6 6h12v12" : flecha === "izquierda-marfil" ? "M20 12H4m7-7-7 7 7 7" : "M4 12h16m-7-7 7 7-7 7"} />
    </svg>
  );
}

export function EnlaceAccion({
  href,
  children,
  flecha,
  apariencia = "contorno",
  externo = false,
}: {
  href: string;
  children: ReactNode;
  flecha: Flecha;
  apariencia?: Apariencia;
  externo?: boolean;
}) {
  const clase = "accion accion--" + apariencia;
  const contenido = (
    <>
      {children}
      <Icono flecha={flecha} />
    </>
  );

  if (externo) {
    return (
      <a className={clase} href={href} target="_blank" rel="noopener noreferrer">
        {contenido}
      </a>
    );
  }

  return (
    <Link className={clase} href={href}>
      {contenido}
    </Link>
  );
}

export function Encabezado({
  activa,
  idContenido = "contenido-" + activa,
}: {
  activa: Seccion;
  idContenido?: string;
}) {
  return (
    <>
      <a className="saltar" href={"#" + idContenido}>Ir al contenido</a>
      <header className="contenedor encabezado">
        <Link className="marca" href="/">
          <span className="marca-simbolo" aria-hidden="true" />
          De la Toba
        </Link>
        <nav className="menu" aria-label="Navegación principal">
          {navegacion.map(({ seccion, ruta, nombre }) => (
            <Link
              key={seccion}
              href={ruta}
              className="menu-enlace"
              aria-current={activa === seccion ? "page" : undefined}
            >
              {nombre}
            </Link>
          ))}
        </nav>
        <div className="encabezado-acciones">
          <EnlaceAccion href={contacto} externo flecha="diagonal-marfil">Contacto</EnlaceAccion>
          <SelectorTema />
        </div>
      </header>
    </>
  );
}

export function PieDePagina() {
  return (
    <footer className="pie">
      <div className="contenedor pie-contenido">
        <div>
          <Link href="/" className="marca">
            De la Toba
          </Link>
          <p className="leyenda">Monterrey, Nuevo León</p>
        </div>
        <div className="pie-acciones">
          <EnlaceAccion href={instagram} externo flecha="diagonal-marfil">
            Instagram
          </EnlaceAccion>
          <EnlaceAccion href={facebook} externo flecha="diagonal-marfil">
            Facebook
          </EnlaceAccion>
          <EnlaceAccion
            href={contacto}
            externo
            apariencia="principal"
            flecha="diagonal-tinta"
          >
            WhatsApp
          </EnlaceAccion>
        </div>
      </div>
    </footer>
  );
}

function TarjetaObra({ obra, horizontal, orden = 0, seleccion }: { obra: Obra; horizontal?: boolean; orden?: number; seleccion?: boolean }) {
  return (
    <Link
      href={rutaObra(obra)}
      className={horizontal ? "tarjeta tarjeta--horizontal" : "tarjeta"}
      data-entrada
      style={{ "--orden": orden % 3 } as CSSProperties}
    >
      <div className="tarjeta-imagen">
        <Image
          src={obra.imagen}
          alt={obra.alt}
          fill
          sizes={horizontal
            ? "(max-width: 600px) calc(100vw - 40px), (max-width: 860px) calc(47vw - 10px), (max-width: 1799px) 25vw, 30.34vw"
            : seleccion
              ? "(max-width: 666px) calc(100vw - 40px), (max-width: 860px) 94vw, (max-width: 1799px) 41vw, 30.34vw"
              : "(max-width: 600px) calc(100vw - 40px), (max-width: 1040px) calc(47vw - 10px), (max-width: 1599px) calc((94vw - clamp(20px, 1.5vw, 56px) * 2) / 3), (max-width: 2199px) 22.375vw, (max-width: 2999px) 17.6vw, calc((94vw - clamp(20px, 1.5vw, 56px) * 5) / 6)"}
          className="imagen-cubierta"
          style={{ objectPosition: obra.encuadre ?? "center" }}
        />
      </div>
      <div className="tarjeta-info">
        <div>
          <h3>{obra.titulo}</h3>
          <p>{obra.pie}</p>
        </div>
        <span className="tarjeta-flecha" aria-hidden="true">
          <Icono flecha="diagonal-tinta" />
        </span>
      </div>
    </Link>
  );
}

export function CuadriculaObras({ lista, seleccion = false }: { lista: readonly Obra[]; seleccion?: boolean }) {
  if (seleccion && lista.length === 3) {
    const [principal, ...secundarias] = lista;
    return (
      <RevelarObras>
        <div className="catalogo catalogo--completo">
          <TarjetaObra obra={principal} seleccion />
          <div className="catalogo-lateral">
            {secundarias.map((obra, indice) => (
              <TarjetaObra key={obra.slug} obra={obra} horizontal orden={indice + 1} />
            ))}
          </div>
        </div>
      </RevelarObras>
    );
  }

  return (
    <RevelarObras>
      <div className="catalogo">
        {lista.map((obra, indice) => <TarjetaObra key={obra.slug} obra={obra} orden={indice} />)}
      </div>
    </RevelarObras>
  );
}
