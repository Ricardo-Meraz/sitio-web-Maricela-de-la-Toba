import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { contacto, facebook, instagram, retrato, rutaObra, type Obra } from "../_data/catalogo";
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

export function RetratoArtista({ preload = false }: { preload?: boolean }) {
  return (
    <figure className="retrato-artista">
      <Image
        src={retrato.imagen}
        alt={retrato.alt}
        width={retrato.ancho}
        height={retrato.alto}
        sizes="(max-width: 460px) calc(100vw - 40px), 420px"
        preload={preload}
        className="retrato-imagen"
      />
      <figcaption className="leyenda">
        Fotografía publicada por{" "}
        <a href={retrato.fuente} target="_blank" rel="noopener noreferrer">
          {retrato.credito}
        </a>
      </figcaption>
    </figure>
  );
}

function TarjetaObra({ obra, orden = 0, seleccion = false, individual = false }: { obra: Obra; orden?: number; seleccion?: boolean; individual?: boolean }) {
  const tamanosImagen = individual
    ? "(max-width: 600px) calc(100vw - 40px), (max-width: 1040px) 46vw, 38vw"
    : seleccion
      ? orden === 0
        ? "(max-width: 600px) calc(100vw - 40px), (max-width: 1040px) 94vw, 30vw"
        : "(max-width: 600px) calc(100vw - 40px), (max-width: 1040px) 46vw, 30vw"
      : "(max-width: 600px) calc(100vw - 40px), (max-width: 1040px) 46vw, (max-width: 1599px) 30vw, (max-width: 2199px) 22vw, (max-width: 2999px) 18vw, 15vw";

  return (
    <Link
      href={rutaObra(obra)}
      className="tarjeta"
      data-panoramica={obra.ajustePortada === "contain" || undefined}
      data-entrada
      style={{ "--orden": orden % 3 } as CSSProperties}
    >
      <div className="tarjeta-imagen">
        <Image
          src={obra.imagen}
          alt={obra.alt}
          fill
          unoptimized={obra.imagen.startsWith("/media/obras/")}
          sizes={tamanosImagen}
          className="imagen-obra"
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
  const individual = lista.length === 1;
  const clase = seleccion ? "catalogo catalogo--seleccion" : individual ? "catalogo catalogo--individual" : "catalogo";
  return (
    <RevelarObras>
      <div className={clase}>
        {lista.map((obra, indice) => <TarjetaObra key={obra.slug} obra={obra} orden={indice} seleccion={seleccion} individual={individual} />)}
      </div>
    </RevelarObras>
  );
}
