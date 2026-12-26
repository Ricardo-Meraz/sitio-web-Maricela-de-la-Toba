import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { connection } from "next/server";
import { cache } from "react";
import {
  obras as obrasOriginales,
  obrasDestacadas,
  series as seriesOriginales,
  type Obra,
  type Serie,
} from "@/app/_data/catalogo";
import { configuracionSupabase } from "@/lib/supabase/configuracion";
import { rutaImagen, type ObraRegistro, type SerieRegistro } from "./datos";
import { OBRAS_POR_PAGINA, type Filtro } from "./consulta";

type SerieConsulta = Serie & { id: string | null };
export type SeriePublica = SerieConsulta & { total: number; portada: Obra };
const otrasObras: SerieConsulta = { id: null, slug: "otras-obras", nombre: "Otras obras", descripcion: "" };

function convertirObra(obra: ObraRegistro, serie: string): Obra {
  return {
    slug: obra.slug, titulo: obra.titulo, categoria: obra.categoria, serie,
    pie: obra.pie, imagen: rutaImagen(obra),
    alt: obra.alt?.trim() || `${obra.titulo}, pintura de Maricela de la Toba`,
    descripcion: obra.descripcion, credito: obra.credito, fuente: obra.fuente,
    datos: obra.datos ?? [], tituloDescriptivo: obra.titulo_descriptivo,
    notaImagen: obra.nota_imagen ?? undefined, encuadre: obra.encuadre ?? undefined,
    encuadrePortada: obra.encuadre_portada ?? undefined, ajustePortada: obra.ajuste_portada ?? undefined,
  };
}

function comprobar(error: unknown) {
  if (error) throw new Error("No se pudo consultar el catálogo público. Inténtalo de nuevo en unos momentos.");
}

// Cliente anónimo: conserva RLS y nunca usa la sesión del administrador.
// React cache solo deduplica dentro de la petición; los cambios del panel se leen al navegar.
const contextoPublico = cache(async () => {
  await connection();
  const configuracion = configuracionSupabase();
  if (!configuracion) {
    return { supabase: null, series: seriesOriginales.map((serie) => ({ ...serie, id: serie.slug })) as SerieConsulta[] };
  }
  const supabase = createClient(configuracion.url, configuracion.clave, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (entrada, opciones) => fetch(entrada, {
      ...opciones, cache: "no-store", signal: AbortSignal.timeout(10000),
    }) },
  });
  const { data, error } = await supabase.from("series").select("*")
    .eq("publicada", true).order("orden").order("slug");
  comprobar(error);
  return { supabase, series: data as SerieRegistro[] as SerieConsulta[] };
});

function consultaSerie(supabase: SupabaseClient, serie: SerieConsulta, filtro: Filtro, soloContar = false) {
  let consulta = supabase.from("obras").select("*", { count: "exact", head: soloContar }).eq("publicada", true);
  if (!serie.id) consulta = consulta.is("serie_id", null);
  else if (serie.slug === "otras-obras") consulta = consulta.or(`serie_id.eq.${serie.id},serie_id.is.null`);
  else consulta = consulta.eq("serie_id", serie.id);
  if (filtro !== "Todas") consulta = consulta.eq("categoria", filtro);
  return consulta.order("orden").order("slug");
}

function consultaPublicada(supabase: SupabaseClient, series: readonly SerieConsulta[], columnas = "*") {
  const ids = series.flatMap((serie) => serie.id ? [serie.id] : []);
  const consulta = supabase.from("obras").select(columnas).eq("publicada", true);
  return ids.length ? consulta.or(`serie_id.is.null,serie_id.in.(${ids.join(",")})`) : consulta.is("serie_id", null);
}

function posiblesSeries(series: readonly SerieConsulta[]) {
  return series.some((serie) => serie.slug === "otras-obras") ? series : [...series, otrasObras];
}

async function leerPortadaSerie(serie: SerieConsulta, supabase: SupabaseClient | null, filtro: Filtro): Promise<SeriePublica | null> {
  if (!supabase) {
    const obras = obrasOriginales.filter((obra) => obra.serie === serie.slug && (filtro === "Todas" || obra.categoria === filtro));
    return obras.length ? { ...serie, total: obras.length, portada: obras[0] } : null;
  }
  const { data, count, error } = await consultaSerie(supabase, serie, filtro).limit(1);
  comprobar(error);
  const portada = (data as ObraRegistro[] | null)?.[0];
  return portada ? { ...serie, total: count ?? 0, portada: convertirObra(portada, serie.slug) } : null;
}

// El índice solo descarga una portada y el recuento de cada serie, nunca todas sus obras.
export const leerIndiceSeries = cache(async (filtro: Filtro = "Todas") => {
  const { supabase, series } = await contextoPublico();
  const indice = await Promise.all(posiblesSeries(series).map((serie) => leerPortadaSerie(serie, supabase, filtro)));
  return indice.filter((serie): serie is SeriePublica => serie !== null);
});

export const leerSeriePublica = cache(async (slug: string) => {
  const { supabase, series } = await contextoPublico();
  const serie = posiblesSeries(series).find((serie) => serie.slug === slug);
  return serie ? leerPortadaSerie(serie, supabase, "Todas") : null;
});

export const leerPaginaSerie = cache(async (slug: string, pagina: number, filtro: Filtro) => {
  const serie = await leerSeriePublica(slug);
  if (!serie) return null;
  const { supabase } = await contextoPublico();
  const inicio = (pagina - 1) * OBRAS_POR_PAGINA;
  if (!supabase) {
    const obras = obrasOriginales.filter((obra) => obra.serie === slug && (filtro === "Todas" || obra.categoria === filtro));
    return { serie, obras: obras.slice(inicio, inicio + OBRAS_POR_PAGINA), total: obras.length, paginas: Math.max(1, Math.ceil(obras.length / OBRAS_POR_PAGINA)) };
  }
  let total = serie.total;
  if (filtro !== "Todas") {
    const resultado = await consultaSerie(supabase, serie, filtro, true);
    comprobar(resultado.error);
    total = resultado.count ?? 0;
  }
  const paginas = Math.max(1, Math.ceil(total / OBRAS_POR_PAGINA));
  if (inicio >= total) return { serie, obras: [], total, paginas };
  // El rango se aplica en Postgres después del filtro y con un orden estable.
  const { data, error } = await consultaSerie(supabase, serie, filtro).range(inicio, inicio + OBRAS_POR_PAGINA - 1);
  comprobar(error);
  return { serie, obras: (data as ObraRegistro[]).map((obra) => convertirObra(obra, slug)), total, paginas };
});

export const leerObraPublica = cache(async (slug: string) => {
  const { supabase, series } = await contextoPublico();
  if (!supabase) {
    const obra = obrasOriginales.find((obra) => obra.slug === slug);
    return obra ? { obra, serie: series.find((serie) => serie.slug === obra.serie) ?? otrasObras } : null;
  }
  const { data, error } = await consultaPublicada(supabase, series).eq("slug", slug).maybeSingle();
  comprobar(error);
  if (!data) return null;
  const registro = data as unknown as ObraRegistro;
  const serie = series.find((serie) => serie.id === registro.serie_id) ?? otrasObras;
  return { obra: convertirObra(registro, serie.slug), serie };
});

export const leerSeleccionPortada = cache(async () => {
  const { supabase, series } = await contextoPublico();
  if (!supabase) return { destacadas: obrasDestacadas, seleccion: obrasDestacadas.slice(0, 3) };
  const { data, error } = await consultaPublicada(supabase, series).not("orden_portada", "is", null)
    .order("orden_portada").order("slug");
  comprobar(error);
  const convertir = (obra: ObraRegistro) => convertirObra(obra, series.find((serie) => serie.id === obra.serie_id)?.slug ?? "otras-obras");
  const destacadas = (data as unknown as ObraRegistro[]).map(convertir);
  if (destacadas.length) return { destacadas, seleccion: destacadas.slice(0, 3) };
  const resultado = await consultaPublicada(supabase, series).order("orden").order("slug").limit(3);
  comprobar(resultado.error);
  const seleccion = (resultado.data as unknown as ObraRegistro[]).map(convertir);
  return { destacadas: seleccion.slice(0, 1), seleccion };
});

export const leerMapaPublico = cache(async () => {
  const { supabase, series } = await contextoPublico();
  if (!supabase) return { series: series.filter((serie) => obrasOriginales.some((obra) => obra.serie === serie.slug)), obras: obrasOriginales };
  const obras: { slug: string; serie_id: string | null }[] = [];
  // Evita el límite de 1.000 registros de Supabase; solo lee las columnas del sitemap.
  for (let inicio = 0; ; inicio += 1000) {
    const { data, error } = await consultaPublicada(supabase, series, "slug,serie_id").order("slug").range(inicio, inicio + 999);
    comprobar(error);
    const lote = data as unknown as typeof obras;
    obras.push(...lote);
    if (lote.length < 1000) break;
  }
  return { obras, series: posiblesSeries(series).filter((serie) => obras.some((obra) => obra.serie_id === serie.id || (serie.slug === "otras-obras" && obra.serie_id === null))) };
});
