"use client";

import { useEffect, useRef, useState } from "react";
import { rutaSerie, type Obra, type Serie } from "../_data/catalogo";
import { CuadriculaObras } from "./portafolio";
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
      <nav className="indice-series" aria-label="Explorar por serie">
        {grupos.map((serie) => (
          <a href={rutaSerie(serie)} key={serie.slug}>
            {serie.nombre}
            <span className="leyenda">{serie.obras.length}</span>
          </a>
        ))}
      </nav>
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
        {grupos.length === 0 && <p className="introduccion">No hay obras para mostrar.</p>}
        {grupos.map((serie) => (
          <section
            className="serie"
            id={"serie-" + serie.slug}
            key={serie.slug}
            aria-labelledby={"titulo-" + serie.slug}
            tabIndex={-1}
          >
            <div className="serie-encabezado">
              <h2 id={"titulo-" + serie.slug}>{serie.nombre}</h2>
              {serie.descripcion && <p className="introduccion">{serie.descripcion}</p>}
            </div>
            <CuadriculaObras key={filtro} lista={serie.obras} />
          </section>
        ))}
      </div>
    </>
  );
}
