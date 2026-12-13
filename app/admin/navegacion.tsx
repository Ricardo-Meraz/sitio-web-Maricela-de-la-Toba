"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import estilos from "./admin.module.css";

const rutas = [
  { href: "/admin", nombre: "Inicio", icono: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z" },
  { href: "/admin/obras", nombre: "Obras", icono: "M3 4h18v16H3z M3 16l5-5 4 4 3-3 6 6 M15 8h.01" },
  { href: "/admin/series", nombre: "Series", icono: "M3 7h7l2 2h9v11H3z M3 7V4h8l2 2h8v3" },
  { href: "/admin/carrusel", nombre: "Carrusel", icono: "M6 5h12v14H6z M3 8v8 M21 8v8 M10 14l2-4 2 4" },
];

export function NavegacionAdmin() {
  const ruta = usePathname();

  return (
    <nav className={estilos.navegacion} aria-label="Administración">
      {rutas.map(({ href, nombre, icono }) => {
        const activo = ruta === href || (href !== "/admin" && ruta.startsWith(href + "/"));
        return (
          <Link href={href} key={href} aria-current={activo ? "page" : undefined}>
            <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={icono} />
            </svg>
            {nombre}
          </Link>
        );
      })}
    </nav>
  );
}
