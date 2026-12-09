"use client";

import { useSyncExternalStore } from "react";

const clave = "delatoba-tema-v1";
const leer = () => document.documentElement.dataset.tema === "claro";
const leerServidor = () => false;

function suscribir(actualizar: () => void) {
  const observador = new MutationObserver(actualizar);
  observador.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-tema"],
  });
  function sincronizar(evento: StorageEvent) {
    if (evento.key === clave || evento.key === null) {
      document.documentElement.dataset.tema = evento.newValue === "claro" ? "claro" : "oscuro";
    }
  }
  window.addEventListener("storage", sincronizar);
  return () => {
    observador.disconnect();
    window.removeEventListener("storage", sincronizar);
  };
}

export function SelectorTema() {
  const claro = useSyncExternalStore(suscribir, leer, leerServidor);
  const etiqueta = claro ? "Activar tema oscuro" : "Activar tema claro";

  function cambiar() {
    const tema = leer() ? "oscuro" : "claro";
    document.documentElement.dataset.tema = tema;
    try {
      localStorage.setItem(clave, tema);
    } catch {
      // El tema también funciona cuando el navegador no permite almacenamiento.
    }
  }

  return (
    <button className="selector-tema" type="button" onClick={cambiar} aria-label={etiqueta} title={etiqueta}>
      <svg className="tema-sol" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <svg className="tema-luna" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M20.8 13.2A9 9 0 0 1 10.8 3.2a9 9 0 1 0 10 10Z" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
