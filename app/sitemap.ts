import type { MetadataRoute } from "next";
import { leerMapaPublico } from "@/lib/catalogo/publico";
import { urlAbsoluta } from "@/lib/seo";
import { rutaSerie } from "./_data/catalogo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { series, obras } = await leerMapaPublico();
  return ["/", "/galeria", "/la-artista", ...series.map(rutaSerie), ...obras.map((obra) => "/galeria/" + obra.slug)].map((ruta) => ({ url: urlAbsoluta(ruta) }));
}
