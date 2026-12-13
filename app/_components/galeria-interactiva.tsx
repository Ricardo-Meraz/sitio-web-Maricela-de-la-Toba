"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { rutaObra, rutaSerie, type Obra, type Serie } from "../_data/catalogo";
import { CuadriculaObras, EnlaceAccion, Icono } from "./portafolio";
import { RevelarObras } from "./revelar-obras";
import { useMovimientoReducido } from "./movimiento";

const filtros = ["Todas", "Figurativa", "Abstracta"] as const;
type Filtro = (typeof filtros)[number];

export function GaleriaInteractiva({ obras, series }: { obras: readonly Obra[]; series: readonly Serie[] }) {
  const [filtro, setFiltro] = useState<Filtro>("Todas");
  const [solicitado, setSolicitado] = useState<Filtro>("Todas");
  const [saliendo, setSaliendo] = useState(false);
  const temporizador = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const reducido = useMovimientoReducido();
  useEffect(() => () => clearTimeout(temporizador.current), []);

  function filtrar(nombre: Filtro) {
    clearTimeout(temporizador.current);
    setSolicitado(nombre);
    if (reducido || nombre === filtro) {
      setFiltro(nombre);
      setSaliendo(false);
      return;
    }
    setSaliendo(true);
    temporizador.current = setTimeout(() => {
      setFiltro(nombre);
      setSaliendo(false);
    }, 160);
  }
  const visibles =
    filtro === "Todas" ? obras : obras.filter((obra) => obra.categoria === filtro);
  const grupos = series
    .map((serie) => ({ ...serie, obras: visibles.filter((obra) => obra.serie === serie.slug) }))
    .filter((serie) => serie.obras.length > 0);

  return (
    <>
      {grupos.length > 0 && <RevelarObras key={filtro}>
        <nav className="indice-series" aria-label="Explorar por serie">
          {grupos.map((serie, indice) => (
            <a className="serie-tarjeta" href={rutaSerie(serie)} key={serie.slug} data-entrada>
              <span className="serie-tarjeta-marco">
                <Image src={serie.obras[0].imagen} alt="" fill
                  unoptimized={serie.obras[0].imagen.startsWith("/media/obras/")}
                  sizes="(max-width: 600px) 110px, (max-width: 1600px) 200px, 360px"
                  loading={indice < 2 ? "eager" : "lazy"} />
              </span>
              <span className="serie-tarjeta-info">
                <span className="versales">Explorar serie</span>
                <strong>{serie.nombre}</strong>
                <span className="leyenda">{serie.obras.length} {serie.obras.length === 1 ? "obra" : "obras"}</span>
              </span>
              <span className="serie-tarjeta-flecha" aria-hidden="true"><Icono flecha="diagonal-tinta" /></span>
            </a>
          ))}
        </nav>
      </RevelarObras>}
      <div className="galeria-barra">
        <div className="filtros" role="group" aria-label="Filtrar obras por categoría">
          {filtros.map((nombre) => (
            <button
              type="button"
              key={nombre}
              className="filtro"
              aria-pressed={solicitado === nombre}
              aria-controls="obras-filtradas"
              onClick={() => filtrar(nombre)}
            >
              {nombre}
            </button>
          ))}
        </div>
        <p className="leyenda" aria-live="polite">
          {visibles.length} {visibles.length === 1 ? "obra" : "obras"}
        </p>
      </div>
      <div id="obras-filtradas" className="galeria-resultados" data-cambiando={saliendo} aria-busy={saliendo}>
        {grupos.length === 0 && <div className="galeria-vacia" role="status"><span aria-hidden="true">◇</span><h2>Un nuevo recorrido está por venir</h2><p>No hay obras para mostrar con este filtro.</p></div>}
        {grupos.map((serie) => (
          <section
            className="serie"
            id={"serie-" + serie.slug}
            key={serie.slug}
            aria-labelledby={"titulo-" + serie.slug}
            tabIndex={-1}
          >
            {serie.obras.length === 1 ? (
              <RevelarObras key={filtro}>
                <div className="serie-individual">
                  <Link className="serie-obra-enmarcada" href={rutaObra(serie.obras[0])} data-entrada aria-label={"Ver obra: " + serie.obras[0].titulo}>
                    <Image src={serie.obras[0].imagen} alt={serie.obras[0].alt} fill
                      sizes="(max-width: 860px) calc(100vw - 40px), (min-width: 2200px) 960px, 52vw"
                      unoptimized={serie.obras[0].imagen.startsWith("/media/obras/")} />
                  </Link>
                  <div className="serie-relato">
                    <div className="serie-relato-intro">
                      <p className="versales">La serie · 1 obra</p>
                      <h2 id={"titulo-" + serie.slug}>{serie.nombre}</h2>
                      {serie.descripcion && <p className="introduccion">{serie.descripcion}</p>}
                    </div>
                    <FichaBreve obra={serie.obras[0]} />
                  </div>
                </div>
              </RevelarObras>
            ) : (
              <>
                <div className="serie-encabezado">
                  <div><p className="versales">La serie · {serie.obras.length} obras</p><h2 id={"titulo-" + serie.slug}>{serie.nombre}</h2></div>
                  {serie.descripcion && <p className="introduccion">{serie.descripcion}</p>}
                </div>
                <CuadriculaObras key={filtro} lista={serie.obras} />
              </>
            )}
          </section>
        ))}
      </div>
    </>
  );
}

function FichaBreve({ obra }: { obra: Obra }) {
  return (
    <div className="serie-ficha-breve">
      <p className="leyenda">{obra.categoria}</p>
      <h3>{obra.titulo}</h3>
      {obra.pie && <p className="serie-pie-obra">{obra.pie}</p>}
      {obra.datos.length > 0 && <dl className="serie-datos-breves">
        {obra.datos.slice(0, 3).map(({ etiqueta, valor }, indice) => <div key={etiqueta + indice}><dt>{etiqueta}</dt><dd>{valor}</dd></div>)}
      </dl>}
      <EnlaceAccion href={rutaObra(obra)} apariencia="principal" flecha="derecha-tinta">Ver obra</EnlaceAccion>
    </div>
  );
}
