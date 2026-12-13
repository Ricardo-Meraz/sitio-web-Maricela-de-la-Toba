import type { SupabaseClient } from "@supabase/supabase-js";
import type { Categoria } from "@/app/_data/catalogo";

export type SerieRegistro = {
  id: string;
  slug: string;
  nombre: string;
  descripcion: string;
  orden: number;
  publicada: boolean;
  revision: number;
};

export type ObraRegistro = {
  id: string;
  slug: string;
  serie_id: string | null;
  titulo: string;
  categoria: Categoria;
  pie: string;
  imagen: string;
  imagen_archivo: string | null;
  alt: string;
  descripcion: string;
  credito: string;
  fuente: string;
  datos: { etiqueta: string; valor: string }[];
  titulo_descriptivo: boolean;
  nota_imagen: string | null;
  encuadre: string | null;
  encuadre_portada: string | null;
  ajuste_portada: "cover" | "contain" | null;
  publicada: boolean;
  orden: number;
  orden_portada: number | null;
  revision: number;
};

export const DEPOSITO_OBRAS = "catalogo-maricela";
export const MAX_BYTES_IMAGEN = 4 * 1024 * 1024;
export const IMAGEN_ADMINISTRADA = /^\/media\/obras\//;

export function estadoObra(obra: ObraRegistro, series: ReadonlyMap<string, SerieRegistro>) {
  if (!obra.publicada) return "Borrador";
  if (obra.serie_id && !series.get(obra.serie_id)?.publicada) return "Serie oculta";
  return "Publicada";
}

export function ordenDePortada(obras: readonly ObraRegistro[]) {
  return obras.filter((obra) => obra.orden_portada !== null)
    .sort((a, b) => a.orden_portada! - b.orden_portada! || (a.slug < b.slug ? -1 : Number(a.slug > b.slug)));
}

export function rutaImagen(obra: Pick<ObraRegistro, "imagen" | "imagen_archivo">) {
  return obra.imagen_archivo ? "/media/obras/" + obra.imagen_archivo : obra.imagen;
}

export async function leerRegistros(supabase: SupabaseClient) {
  const [series, obras] = await Promise.all([
    supabase.from("series").select("*").order("orden").order("slug"),
    supabase.from("obras").select("*").order("orden").order("slug"),
  ]);

  if (series.error || obras.error) {
    throw new Error("No se pudo leer el catálogo de Supabase.");
  }

  return { series: series.data as SerieRegistro[], obras: obras.data as ObraRegistro[] };
}
