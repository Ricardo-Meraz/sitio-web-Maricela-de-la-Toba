export type Categoria = "Figurativa" | "Abstracta";

export interface Obra {
  slug: string;
  titulo: string;
  categoria: Categoria;
  pie: string;
  imagen: string;
  alt: string;
  descripcion: string;
  credito: string;
  fuente: string;
  datos: readonly { etiqueta: string; valor: string }[];
}

export const obras: readonly Obra[] = [
  {
    slug: "mi-geografia",
    titulo: "Mi geografía",
    categoria: "Figurativa",
    pie: "Técnica mixta · 2016",
    imagen: "/obras/mi-geografia.jpg",
    alt: "Figura de perfil rodeada por peces y una luna en tonos dorados",
    descripcion:
      "Peces, mar y luna se encuentran en esta pieza de la serie Luna, Sol. Dualidad.",
    credito: "Colección Milenio Arte",
    fuente: "https://www.coleccionmilenioarte.com/obras/mi-geografia",
    datos: [
      { etiqueta: "Técnica", valor: "Óleo, acrílico y acuarela sobre tela" },
      { etiqueta: "Medidas", valor: "134.5 × 134.5 × 7.5 cm" },
      { etiqueta: "Año", valor: "2016" },
      { etiqueta: "Serie", valor: "Luna, Sol. Dualidad" },
    ],
  },
  {
    slug: "figura-y-balanza",
    titulo: "Figura y balanza",
    categoria: "Figurativa",
    pie: "Pintura figurativa",
    imagen: "/obras/figura-y-balanza.jpg",
    alt: "Figura de cabello dorado con una balanza y un ave",
    descripcion:
      "El cabello de la figura rodea una balanza y un ave en una composición de tonos ocres.",
    credito: "Pintura Artística y Decorativa",
    fuente:
      "https://www.paisajesybodegones.com/2018/05/cuadros-figurativos-artisticas.html",
    datos: [
      { etiqueta: "Género", valor: "Pintura figurativa" },
      { etiqueta: "Formato", valor: "Horizontal" },
    ],
  },
  {
    slug: "diptico-geometrico",
    titulo: "Díptico geométrico",
    categoria: "Abstracta",
    pie: "Pintura abstracta",
    imagen: "/obras/diptico-geometrico.jpg",
    alt: "Dos cuadros geométricos con líneas y bloques de tonos tierra",
    descripcion:
      "Dos paneles reúnen bloques de color y líneas finas sobre superficies en tonos tierra.",
    credito: "MutualArt",
    fuente:
      "https://www.mutualart.com/Artwork/Maricela-de-la-Toba--Monterrey--S-XX/82AD2026CB431BA4C13EBC3C6FDE5A9F",
    datos: [
      { etiqueta: "Técnica", valor: "Técnica mixta sobre tela" },
      { etiqueta: "Formato", valor: "Díptico" },
    ],
  },
];

export const retrato = {
  imagen: "/obras/maricela-de-la-toba.jpg",
  alt: "Retrato en blanco y negro de Maricela de la Toba",
  credito: "Colección Milenio Arte",
  fuente: "https://www.coleccionmilenioarte.com/artistas/maricela-de-la-toba",
};

export const cita = "«La pintura es una prolongación de la poesía»";

export const instagram = "https://www.instagram.com/mariceladelatoba/";

export function enlaceWhatsapp(mensaje: string) {
  return "https://wa.me/528115387641?text=" + encodeURIComponent(mensaje);
}

export const contacto = enlaceWhatsapp(
  "Hola, Maricela. Me gustaría consultar sobre un proyecto.",
);

export function rutaObra(obra: Obra) {
  return "/galeria/" + obra.slug;
}
