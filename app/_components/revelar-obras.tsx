"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useMovimientoReducido } from "./movimiento";

export function RevelarObras({ children }: { children: ReactNode }) {
  const contenedor = useRef<HTMLDivElement>(null);
  const reducido = useMovimientoReducido();

  useEffect(() => {
    if (reducido || !contenedor.current || !("IntersectionObserver" in window)) return;
    const tarjetas = contenedor.current.querySelectorAll<HTMLElement>("[data-entrada]");
    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        (target as HTMLElement).dataset.revelado = "true";
        observador.unobserve(target);
      });
    }, { threshold: 0.08 });

    tarjetas.forEach((tarjeta) => {
      tarjeta.dataset.revelado = "false";
      observador.observe(tarjeta);
    });
    return () => {
      observador.disconnect();
      tarjetas.forEach((tarjeta) => delete tarjeta.dataset.revelado);
    };
  }, [reducido]);

  return <div ref={contenedor}>{children}</div>;
}
