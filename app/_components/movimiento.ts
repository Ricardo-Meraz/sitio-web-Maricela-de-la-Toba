"use client";

import { useSyncExternalStore } from "react";

const consulta = "(prefers-reduced-motion: reduce)";
const suscribir = (actualizar: () => void) => {
  const medio = window.matchMedia(consulta);
  medio.addEventListener("change", actualizar);
  return () => medio.removeEventListener("change", actualizar);
};
const leer = () => window.matchMedia(consulta).matches;
const leerServidor = () => true;

export function useMovimientoReducido() {
  return useSyncExternalStore(suscribir, leer, leerServidor);
}
