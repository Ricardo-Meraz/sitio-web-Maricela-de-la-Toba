"use client";

import { useState } from "react";
import { obras } from "../_data/catalogo";
import { CuadriculaObras } from "./portafolio";

const filtros = ["Todas", "Figurativa", "Abstracta"] as const;
type Filtro = (typeof filtros)[number];

export function GaleriaInteractiva() {
  const [filtro, setFiltro] = useState<Filtro>("Todas");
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
              aria-pressed={filtro === nombre}
              aria-controls="obras-filtradas"
              onClick={() => setFiltro(nombre)}
            >
              {nombre}
            </button>
          ))}
        </div>
        <p className="leyenda" aria-live="polite">
          {visibles.length} {visibles.length === 1 ? "obra" : "obras"}
        </p>
      </div>
      <div id="obras-filtradas" className="galeria-resultados">
        <CuadriculaObras lista={visibles} />
      </div>
    </>
  );
}
