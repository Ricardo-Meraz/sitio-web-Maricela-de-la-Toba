import type { Metadata } from "next";
import type { Obra, Serie } from "@/app/_data/catalogo";

// Dominio confirmado por la propietaria. SITE_URL permite cambiarlo sin editar rutas.
export const urlSitio = new URL(process.env.SITE_URL || "https://sitio-web-maricela-de-la-toba.vercel.app");

export function urlAbsoluta(ruta: string) {
  return new URL(ruta, urlSitio).href;
}

export function descripcionObra(obra: Obra, serie: Serie) {
  const datos = obra.datos.filter(({ etiqueta }) => /técnica|medidas/i.test(etiqueta)).map(({ valor }) => valor).join(". ");
  return `${obra.titulo}, de Maricela de la Toba. ${serie.nombre}. ${datos ? datos + ". " : ""}${obra.descripcion || "Consulta precio y disponibilidad por WhatsApp."}`;
}

export function metadataPagina({ titulo, descripcion, ruta, imagen = "/obras/mi-geografia.webp", alt = "Mi geografía, pintura de Maricela de la Toba", indexable = true }: {
  titulo: string; descripcion: string; ruta: string; imagen?: string; alt?: string; indexable?: boolean;
}): Metadata {
  const tituloSocial = `${titulo} · Maricela de la Toba`;
  return {
    title: { absolute: tituloSocial }, description: descripcion,
    alternates: { canonical: urlAbsoluta(ruta) },
    robots: { index: indexable, follow: true },
    openGraph: {
      type: "website", locale: "es_MX", siteName: "Maricela de la Toba",
      title: tituloSocial, description: descripcion, url: urlAbsoluta(ruta),
      images: [{ url: urlAbsoluta(imagen), alt }],
    },
    twitter: { card: "summary_large_image", title: tituloSocial, description: descripcion, images: [{ url: urlAbsoluta(imagen), alt }] },
  };
}
