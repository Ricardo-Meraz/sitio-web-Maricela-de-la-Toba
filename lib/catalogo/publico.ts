import { createClient } from "@supabase/supabase-js";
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
import { leerRegistros, ordenDePortada, rutaImagen, type ObraRegistro } from "./datos";

type Catalogo = { series: readonly Serie[]; obras: readonly Obra[]; destacadas: readonly Obra[] };

function convertirObra(obra: ObraRegistro, serie: string): Obra {
  return {
    slug: obra.slug,
    titulo: obra.titulo,
    categoria: obra.categoria,
    serie,
    pie: obra.pie,
    imagen: rutaImagen(obra),
    alt: obra.alt || obra.titulo,
    descripcion: obra.descripcion,
    credito: obra.credito,
    fuente: obra.fuente,
    datos: obra.datos,
    tituloDescriptivo: obra.titulo_descriptivo,
    notaImagen: obra.nota_imagen ?? undefined,
    encuadre: obra.encuadre ?? undefined,
    encuadrePortada: obra.encuadre_portada ?? undefined,
    ajustePortada: obra.ajuste_portada ?? undefined,
  };
}

export const leerCatalogoPublico = cache(async (): Promise<Catalogo | null> => {
  await connection();
  const configuracion = configuracionSupabase();

  if (!configuracion) {
    return { series: seriesOriginales, obras: obrasOriginales, destacadas: obrasDestacadas };
  }

  const supabase = createClient(configuracion.url, configuracion.clave, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (entrada, opciones) => fetch(entrada, {
        ...opciones, cache: "no-store", signal: AbortSignal.timeout(8000),
      }),
    },
  });

  try {
    const registros = await leerRegistros(supabase);
    const series = [...registros.series];
    const porId = new Map(series.map((serie) => [serie.id, serie.slug]));
    const convertir = (obra: ObraRegistro) => convertirObra(obra, porId.get(obra.serie_id ?? "") ?? "otras-obras");
    const obras = registros.obras.map(convertir);
    const destacadas = ordenDePortada(registros.obras).map(convertir);
    const disponibles: Serie[] = series;

    if (obras.some((obra) => obra.serie === "otras-obras") && !series.some((serie) => serie.slug === "otras-obras")) {
      disponibles.push({ slug: "otras-obras", nombre: "Otras obras", descripcion: "" });
    }

    return { series: disponibles, obras, destacadas };
  } catch {
    return null;
  }
});
