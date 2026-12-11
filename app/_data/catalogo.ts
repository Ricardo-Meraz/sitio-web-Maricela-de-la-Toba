export type Categoria = "Figurativa" | "Abstracta";

// El orden de este arreglo define el recorrido de la galería.
// Añadir aquí las series confirmadas antes de «Otras obras» y actualizar
// el campo `serie` de cada obra cuando Maricela comparta su lista.
export const series = [
  {
    slug: "luna-sol-dualidad",
    nombre: "Luna, Sol. Dualidad",
    descripcion: "Un encuentro entre el mar, los peces y la luz de la luna.",
  },
  {
    slug: "otras-obras",
    nombre: "Otras obras",
    descripcion: "Otros recorridos por la pintura figurativa y abstracta.",
  },
] as const;

export type Serie = (typeof series)[number];
export type SlugSerie = Serie["slug"];

export interface Obra {
  slug: string;
  titulo: string;
  categoria: Categoria;
  // «otras-obras» es la agrupación provisional para las piezas sin serie confirmada.
  serie: SlugSerie;
  pie: string;
  imagen: string;
  alt: string;
  descripcion: string;
  credito: string;
  fuente: string;
  tituloDescriptivo?: boolean;
  notaImagen?: string;
  encuadre?: string;
  encuadrePortada?: string;
  ajustePortada?: "cover" | "contain";
  datos: readonly { etiqueta: string; valor: string }[];
}

export const obras: readonly Obra[] = [
  {
    slug: "mi-geografia",
    titulo: "Mi geografía",
    categoria: "Figurativa",
    serie: "luna-sol-dualidad",
    pie: "Técnica mixta · 2016",
    imagen: "/obras/mi-geografia.webp",
    encuadrePortada: "center 35%",
    alt: "Figura de perfil rodeada por peces y una luna en tonos dorados",
    descripcion:
      "Peces, mar y luna se encuentran en esta pieza de la serie Luna, Sol. Dualidad.",
    credito: "Colección Milenio Arte",
    fuente: "https://www.coleccionmilenioarte.com/obras/mi-geografia",
    datos: [
      { etiqueta: "Técnica", valor: "Óleo, acrílico y acuarela sobre tela" },
      { etiqueta: "Medidas", valor: "134.5 × 134.5 × 7.5 cm" },
      { etiqueta: "Año", valor: "2016" },
    ],
  },
  {
    slug: "figura-y-balanza",
    titulo: "Figura y balanza",
    tituloDescriptivo: true,
    categoria: "Figurativa",
    serie: "otras-obras",
    pie: "Pintura figurativa",
    imagen: "/obras/figura-y-balanza.webp",
    encuadrePortada: "center 40%",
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
    tituloDescriptivo: true,
    categoria: "Abstracta",
    serie: "otras-obras",
    pie: "Pintura abstracta",
    imagen: "/obras/diptico-geometrico.webp",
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
  {
    slug: "pavo-real",
    titulo: "Pavo real",
    tituloDescriptivo: true,
    categoria: "Figurativa",
    serie: "otras-obras",
    pie: "Título original no documentado",
    imagen: "/obras/pavo-real.webp",
    encuadre: "center 38%",
    encuadrePortada: "center 55%",
    alt: "Cabeza de un pavo real azul y turquesa sobre planos geométricos dorados",
    descripcion: "Un pavo real de plumaje azul y turquesa ocupa el primer plano, frente a una composición geométrica de tonos dorados y oscuros.",
    credito: "Maricela de la Toba · Facebook oficial",
    fuente: "https://www.facebook.com/photo/?fbid=907590471368650",
    datos: [
      { etiqueta: "Autoría", valor: "Maricela de la Toba" },
      { etiqueta: "Publicación", valor: "18 de enero de 2024" },
    ],
  },
  {
    slug: "peces-koi",
    titulo: "Peces koi",
    tituloDescriptivo: true,
    categoria: "Figurativa",
    serie: "otras-obras",
    pie: "Título original no documentado",
    imagen: "/obras/peces-koi.webp",
    encuadrePortada: "center 45%",
    alt: "Peces blancos, azules y dorados de aletas largas sobre un fondo negro",
    descripcion: "Peces de aletas alargadas se cruzan sobre un fondo negro. El blanco, el azul y el dorado dibujan sus cuerpos y sus movimientos.",
    credito: "Maricela de la Toba · Facebook oficial",
    fuente: "https://www.facebook.com/photo/?fbid=906883031439394",
    datos: [
      { etiqueta: "Autoría", valor: "Maricela de la Toba" },
      { etiqueta: "Publicación", valor: "17 de enero de 2024" },
    ],
  },
  {
    slug: "composicion-cuadrados-rojos",
    titulo: "Abstract Composition in Red Squares",
    categoria: "Abstracta",
    serie: "otras-obras",
    pie: "Óleo sobre tela · 2007",
    imagen: "/obras/composicion-cuadrados-rojos.webp",
    ajustePortada: "contain",
    alt: "Cuadrados y rombos rojos y anaranjados dispuestos sobre una franja oscura horizontal",
    descripcion: "Una sucesión de cuadrados y rombos rojos y anaranjados recorre una composición horizontal. La ficha de subasta conserva el título en inglés.",
    credito: "Vogt Auction Galleries · registro en MutualArt",
    fuente: "https://www.mutualart.com/Artwork/Abstract-Composition-in-Red-Squares/5E53C75D419EE9931A831330FF624DD1",
    datos: [
      { etiqueta: "Técnica", valor: "Óleo sobre tela" },
      { etiqueta: "Año", valor: "2007" },
      { etiqueta: "Medidas publicadas", valor: "63 × 20 pulgadas" },
      { etiqueta: "Registro de autoría", valor: "Maricela Delatoba (MutualArt)" },
    ],
  },
  {
    slug: "periodico-intervenido",
    titulo: "Sin título (Periódico intervenido)",
    categoria: "Figurativa",
    serie: "otras-obras",
    pie: "Intervención sobre papel · 2016",
    imagen: "/obras/periodico-intervenido.webp",
    alt: "Pez de tonos dorados pintado sobre una portada del periódico Milenio",
    descripcion: "Una figura de pez en tonos dorados se superpone a los titulares y las columnas de una portada de periódico.",
    credito: "Colección Milenio Arte",
    fuente: "https://coleccionmilenioarte.blogspot.com/2016/10/maricela-de-la-toba.html",
    datos: [
      { etiqueta: "Técnica", valor: "Lápiz de color, acrílico y plumón de oro falso sobre papel" },
      { etiqueta: "Soporte", valor: "Papel de periódico" },
      { etiqueta: "Medidas", valor: "41 × 28 cm" },
      { etiqueta: "Año", valor: "2016" },
    ],
  },
  {
    slug: "oda-al-mar",
    titulo: "Oda al Mar",
    categoria: "Figurativa",
    serie: "otras-obras",
    pie: "Técnica mixta",
    imagen: "/obras/oda-al-mar.webp",
    alt: "Pintura de gran formato con formas marinas y olas azules, instalada en un pasillo",
    descripcion: "Formas marinas y olas azules recorren una pintura de gran formato sobre un fondo oscuro. La fotografía muestra la pieza instalada en un pasillo.",
    notaImagen: "Vista de instalación publicada por la artista. Falta una fotografía frontal de la pieza.",
    credito: "Maricela de la Toba · Facebook oficial",
    fuente: "https://www.facebook.com/photo/?fbid=907591534701877",
    datos: [
      { etiqueta: "Técnica", valor: "Técnica mixta" },
      { etiqueta: "Medidas publicadas", valor: "300 × 120 (unidad no indicada)" },
      { etiqueta: "Publicación", valor: "18 de enero de 2024" },
    ],
  },
  {
    slug: "solo-en-africa",
    titulo: "Solo en África",
    categoria: "Figurativa",
    serie: "otras-obras",
    pie: "Técnica mixta",
    imagen: "/obras/solo-en-africa.webp",
    alt: "Dos pinturas de elefantes sobre fondos dorados instaladas en un comedor",
    descripcion: "La artista presenta «Solo en África» mediante una fotografía de pinturas de elefantes instaladas en un comedor.",
    notaImagen: "Vista de instalación publicada por la artista. La fuente no precisa si el título corresponde al conjunto o a una de las piezas; se conserva un solo registro, sin separar las pinturas.",
    credito: "Maricela de la Toba · Facebook oficial",
    fuente: "https://www.facebook.com/photo/?fbid=907593194701711",
    datos: [
      { etiqueta: "Técnica", valor: "Técnica mixta" },
      { etiqueta: "Medidas publicadas", valor: "100 × 170 (unidad no indicada)" },
      { etiqueta: "Publicación", valor: "18 de enero de 2024" },
    ],
  },
  {
    slug: "figuras-con-aves",
    titulo: "Figuras con aves (conjunto)",
    tituloDescriptivo: true,
    categoria: "Figurativa",
    serie: "otras-obras",
    pie: "Vista de instalación · dos pinturas",
    imagen: "/obras/figuras-con-aves.webp",
    alt: "Dos figuras femeninas rodeadas de aves, en cuadros instalados sobre un sofá",
    descripcion: "Dos pinturas con figuras femeninas y aves aparecen juntas sobre un sofá. La publicación las acompaña con la frase «Deja que la luz toque mi rostro».",
    notaImagen: "Fotografía del conjunto en su instalación. Se conserva un único registro porque la publicación no identifica cada pintura por separado.",
    credito: "Maricela de la Toba · Facebook oficial",
    fuente: "https://www.facebook.com/photo/?fbid=901592855301745",
    datos: [
      { etiqueta: "Autoría", valor: "Maricela de la Toba" },
      { etiqueta: "Publicación", valor: "9 de enero de 2024" },
    ],
  },
  {
    slug: "payasos",
    titulo: "Payasos (conjunto)",
    tituloDescriptivo: true,
    categoria: "Figurativa",
    serie: "otras-obras",
    pie: "Vista de instalación · cuatro pinturas",
    imagen: "/obras/payasos.webp",
    alt: "Cuatro pinturas verticales de payasos de ropa colorida sobre una pared azul",
    descripcion: "Cuatro personajes con sombreros y ropa de colores se presentan en pinturas verticales sobre una pared azul.",
    notaImagen: "Fotografía del conjunto publicada por la artista. Los títulos de las cuatro pinturas no están documentados; se muestran juntas en un solo registro.",
    credito: "Maricela de la Toba · Facebook oficial",
    fuente: "https://www.facebook.com/photo/?fbid=901591865301844",
    datos: [
      { etiqueta: "Autoría", valor: "Maricela de la Toba" },
      { etiqueta: "Publicación", valor: "9 de enero de 2024" },
    ],
  },
  {
    slug: "figuras-con-peces",
    titulo: "Figuras con peces (conjunto)",
    tituloDescriptivo: true,
    categoria: "Figurativa",
    serie: "otras-obras",
    pie: "Vista de instalación · dos pinturas",
    imagen: "/obras/figuras-con-peces.webp",
    alt: "Dos pinturas con figuras femeninas y peces dorados en una sala",
    descripcion: "Dos figuras femeninas de perfil dialogan con peces en una composición de tonos grises y dorados. La fotografía muestra ambas pinturas instaladas en una sala.",
    notaImagen: "Vista del conjunto en su instalación. Los títulos individuales no están publicados; la fotografía se registra una sola vez.",
    credito: "Maricela de la Toba · Facebook oficial",
    fuente: "https://www.facebook.com/photo/?fbid=867173868743644",
    datos: [
      { etiqueta: "Autoría", valor: "Maricela de la Toba" },
      { etiqueta: "Publicación", valor: "19 de noviembre de 2023" },
    ],
  },
];

// Selección editorial independiente del orden y tamaño del catálogo completo.
const seleccionPortada = ["mi-geografia", "pavo-real", "composicion-cuadrados-rojos", "peces-koi", "figura-y-balanza"];
export const obrasDestacadas = seleccionPortada.map((slug) => obras.find((obra) => obra.slug === slug)!);

export const retrato = {
  imagen: "/obras/maricela-con-pinceles.jpg",
  ancho: 1254,
  alto: 1254,
  alt: "Maricela de la Toba sosteniendo pinceles frente a una obra de patrones geométricos",
  credito: "Maricela de la Toba · Facebook",
  fuente: "https://www.facebook.com/photo/?fbid=204060441721660&set=a.204060418388329",
};

export const cita = "«La pintura es una prolongación de la poesía»";

export const instagram = "https://www.instagram.com/mariceladelatoba/";
export const facebook = "https://www.facebook.com/MaricelaDeLaTobaArtista";

export function enlaceWhatsapp(mensaje: string) {
  return "https://wa.me/528115387641?text=" + encodeURIComponent(mensaje);
}

export const contacto = enlaceWhatsapp(
  "Hola, Maricela. Me gustaría consultar sobre un proyecto.",
);

export function rutaObra(obra: Obra) {
  return "/galeria/" + obra.slug;
}

export function serieDeObra(obra: Obra): Serie {
  return series.find((serie) => serie.slug === obra.serie)!;
}

export function rutaSerie(serie: Serie) {
  return "/galeria#serie-" + serie.slug;
}
