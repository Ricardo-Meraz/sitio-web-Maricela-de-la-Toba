"use client";

import { useEffect, useRef, useState } from "react";
import { obras } from "../_data/catalogo";
import { CuadriculaObras } from "./portafolio";
import { useMovimientoReducido } from "./movimiento";

const filtros = ["Todas", "Figurativa", "Abstracta"] as const;
type Filtro = (typeof filtros)[number];

export function GaleriaInteractiva() {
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

  return (
    <>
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
        <CuadriculaObras key={filtro} lista={visibles} />
      </div>
    </>
  );
}
