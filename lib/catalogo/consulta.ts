import type { Categoria } from "@/app/_data/catalogo";

export const OBRAS_POR_PAGINA = 12;
export const filtros = ["Todas", "Figurativa", "Abstracta"] as const;
export type Filtro = "Todas" | Categoria;
type Parametros = Record<string, string | string[] | undefined>;

export function leerConsulta(parametros: Parametros) {
  const categoria = parametros.categoria;
  const filtro: Filtro = categoria === "Figurativa" || categoria === "Abstracta" ? categoria : "Todas";
  const valor = typeof parametros.pagina === "string" ? parametros.pagina : "1";
  const numero = /^\d+$/.test(valor) ? Number(valor) : 1;
  const pagina = Number.isSafeInteger(numero) && numero > 0 ? numero : 1;
  return { filtro, pagina };
}

export function rutaIndice(filtro: Filtro = "Todas") {
  return filtro === "Todas" ? "/galeria" : "/galeria?categoria=" + filtro;
}

export function rutaPaginaSerie(slug: string, pagina = 1, filtro: Filtro = "Todas") {
  const parametros = new URLSearchParams();
  if (filtro !== "Todas") parametros.set("categoria", filtro);
  if (pagina > 1) parametros.set("pagina", String(pagina));
  return "/galeria/series/" + encodeURIComponent(slug) + (parametros.size ? "?" + parametros : "");
}
