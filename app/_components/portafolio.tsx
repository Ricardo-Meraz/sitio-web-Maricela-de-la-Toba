import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { contacto, instagram, rutaObra, type Obra } from "../_data/catalogo";

type Seccion = "inicio" | "galeria" | "artista";
type Flecha = "diagonal-tinta" | "diagonal-marfil" | "derecha-tinta" | "izquierda-marfil";
type Apariencia = "principal" | "contorno" | "piedra";

const navegacion = [
  { seccion: "inicio", ruta: "/", nombre: "Inicio" },
  { seccion: "galeria", ruta: "/galeria", nombre: "Galería" },
  { seccion: "artista", ruta: "/la-artista", nombre: "La artista" },
] as const;

export function Icono({ flecha }: { flecha: Flecha }) {
  return (
    <Image
      className="icono"
      src={"/iconos/" + flecha + ".svg"}
      width={18}
      height={18}
      alt=""
      unoptimized
    />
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
  clara = false,
  idContenido = "contenido-" + activa,
}: {
  activa: Seccion;
  clara?: boolean;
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
        <EnlaceAccion
          href={contacto}
          externo
          flecha={clara ? "diagonal-tinta" : "diagonal-marfil"}
        >
          Contacto
        </EnlaceAccion>
      </header>
    </>
  );
}

export function PieDePagina() {
  return (
    <footer className="pie tema-oscuro">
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

function TarjetaObra({ obra, horizontal }: { obra: Obra; horizontal?: boolean }) {
  return (
    <Link
      href={rutaObra(obra)}
      className={horizontal ? "tarjeta tarjeta--horizontal" : "tarjeta"}
    >
      <div className="tarjeta-imagen">
        <Image
          src={obra.imagen}
          alt={obra.alt}
          fill
          sizes={horizontal ? "(max-width: 900px) 50vw, 342px" : "(max-width: 900px) 94vw, 650px"}
          className="imagen-cubierta"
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

export function CuadriculaObras({ lista }: { lista: readonly Obra[] }) {
  if (lista.length === 3) {
    const [principal, ...secundarias] = lista;
    return (
      <div className="catalogo catalogo--completo">
        <TarjetaObra obra={principal} />
        <div className="catalogo-lateral">
          {secundarias.map((obra) => (
            <TarjetaObra key={obra.slug} obra={obra} horizontal />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="catalogo">
      {lista.map((obra) => <TarjetaObra key={obra.slug} obra={obra} />)}
    </div>
  );
}
