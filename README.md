# Maricela de la Toba · Portafolio

Next.js 16.5.1 (App Router), React 19 y CSS. Consulta `AGENTS.md` y la documentación instalada en `node_modules/next/dist/docs/` antes de modificar Next.js.

## Desarrollo y revisión local

```sh
npm run dev
npm run lint
npm run build
npm run start
```

En PowerShell, si la política del equipo bloquea `npm.ps1`, los mismos comandos funcionan con `npm.cmd`. No hace falta cambiar esa política.

## Contenido y comportamiento

- `lib/catalogo/publico.ts`: lecturas públicas de Supabase para portadas, recuentos, fichas, selección de Inicio y sitemap. Se respetan RLS y los indicadores de publicación. El catálogo revisado el 25 de diciembre de 2026 contiene 194 obras en 12 series.
- `/galeria`: índice visual por series. `/galeria/series/[slug]`: cabecera de serie, filtros y hasta 12 obras por página, solicitadas mediante `range()` en Supabase. Ejemplo: `/galeria/series/folias?categoria=Figurativa&pagina=2`. Las fichas mantienen `/galeria/[slug]` y los enlaces antiguos `#serie-[slug]` apuntan a las tarjetas del índice.
- Inicio utiliza la selección y el orden del carrusel del panel; muestra las tres primeras obras en sus tarjetas. Las imágenes y el texto tienen áreas independientes. Las pinturas se muestran completas, con marcos y espacio reservado.
- Dirección visual de catálogo de exposición: paleta marfil, arena rosada, ciruela y vino en claro; ciruela casi negra y malva en oscuro. Los colores están centralizados en `app/globals.css`. La portada tiene fondo continuo, nombre manuscrito, obra completa y controles junto a su cédula. Galería combina una primera portada grande con dos pequeñas y continúa con una cuadrícula; las series empiezan con una introducción compacta. La navegación utiliza un subrayado fino.
- Carrusel cada seis segundos, con fundido breve. Flechas, indicadores, pausa/reanudación, teclado (←, →, Inicio, Fin, Espacio sobre la región) y deslizamiento táctil. La interacción manual pausa la reproducción. Se suspende al ocultar la pestaña, salir de pantalla, pasar el puntero o enfocar los controles; reanudar explícitamente permite continuar con el foco en el botón.
- `prefers-reduced-motion`: desactiva la reproducción automática y las entradas/transiciones. Los controles manuales siguen disponibles.
- Tema oscuro inicial y opción clara marfil. La elección se guarda en `delatoba-tema-v1`, se aplica en un script en `<head>` antes del primer pintado y se comparte entre rutas y pestañas. Funciona sin almacenamiento, aunque en ese caso la elección no sobrevive a una recarga.
- Facebook reutiliza `EnlaceAccion`, igual que Instagram y WhatsApp, con `target="_blank"` y `rel="noopener noreferrer"`.
- SEO y dominio en `lib/seo.ts`; canónicas, Open Graph/Twitter, `robots.txt`, sitemap de publicaciones y 404 en español. Las consultas de precio y disponibilidad siguen por WhatsApp. Los resultados y pendientes están en [REVISION-ENTREGA.md](REVISION-ENTREGA.md).
- `app/_data/catalogo.ts`: catálogo de respaldo de 12 registros, utilizado solo si no se configura Supabase. Conserva sus créditos y fuentes; no sustituye un fallo de conexión con datos antiguos.

## Fuentes del catálogo de respaldo

Revisión: 8 de diciembre de 2026. Las fechas indicadas como «Publicación» corresponden a la publicación, no al año de creación. No se afirma disponibilidad comercial a partir de publicaciones antiguas.

| Registro | Fuente | Datos y límites |
| --- | --- | --- |
| Pavo real | [Facebook oficial](https://www.facebook.com/photo/?fbid=907590471368650) | Nombre descriptivo; sin título original, técnica, medidas ni año confirmados. |
| Peces koi | [Facebook oficial](https://www.facebook.com/photo/?fbid=906883031439394) | Nombre descriptivo; sin título original, técnica, medidas ni año confirmados. |
| Abstract Composition in Red Squares | [MutualArt / Vogt Auction Galleries](https://www.mutualart.com/Artwork/Abstract-Composition-in-Red-Squares/5E53C75D419EE9931A831330FF624DD1) | Título del registro, óleo sobre tela, 2007, 63 × 20 pulgadas. La autoría figura como «Maricela Delatoba». |
| Sin título (Periódico intervenido) | [Colección Milenio Arte](https://coleccionmilenioarte.blogspot.com/2016/10/maricela-de-la-toba.html) | Técnica publicada, 41 × 28 cm, 2016. La ficha antigua dice «Diario Extra», pero la reproducción muestra MILENIO; solo se registra papel de periódico como soporte. |
| Oda al Mar | [Facebook oficial](https://www.facebook.com/photo/?fbid=907591534701877) | Título y técnica mixta publicados; medidas 300 × 120, sin unidad especificada; vista de instalación. |
| Solo en África | [Facebook oficial](https://www.facebook.com/photo/?fbid=907593194701711) | Título y técnica mixta publicados; medidas 100 × 170, sin unidad. La foto muestra dos piezas; no permite asignar título y medidas a cada una. |
| Figuras con aves (conjunto) | [Facebook oficial](https://www.facebook.com/photo/?fbid=901592855301745) | Dos pinturas instaladas. Nombre descriptivo; la frase de la publicación no se trata como título confirmado. |
| Payasos (conjunto) | [Facebook oficial](https://www.facebook.com/photo/?fbid=901591865301844) | Cuatro pinturas instaladas; títulos individuales y ficha técnica pendientes. |
| Figuras con peces (conjunto) | [Facebook oficial](https://www.facebook.com/photo/?fbid=867173868743644) | Dos pinturas instaladas; títulos individuales y ficha técnica pendientes. |

Las tres fichas originales conservan sus fuentes. «Figura y balanza» y «Díptico geométrico» también se identifican como nombres descriptivos, porque las fuentes consultadas no documentan esos títulos originales.

## Imágenes y pendientes del catálogo de respaldo

El catálogo de respaldo conserva sus imágenes en `public/obras`. Las imágenes administradas se sirven desde `/media/obras/[archivo]` y Supabase Storage. Las fichas, tarjetas y portadas muestran la imagen completa sin modificar el archivo original. `next/image` entrega variantes de los archivos locales; las imágenes administradas utilizan su ruta pública existente.

Para mejorar o ampliar el catálogo:

- Conseguir fotografías frontales, sin muebles ni perspectiva, de «Oda al Mar», «Solo en África» y de cada pintura de los conjuntos de aves, peces y payasos. Confirmar los datos de cada pieza antes de abrir fichas separadas.
- Confirmar títulos originales, técnica, medidas con unidad y año de las piezas que actualmente solo tienen nombre descriptivo. Confirmar las unidades de las dos publicaciones con medidas.
- Buscar reproducciones utilizables de [«Serie Azul Mar»](https://www.mutualart.com/Artwork/-Serie-Azul-Mar-/E9C81A6313FB2FB171D010B5E4673E8D) y [«Camino de Oro»](https://www.mutualart.com/Artwork/-Camino-de-Oro---2-/39F848511A628573D750B5CFDAB6712F), documentadas en registros de subastas, para sumar más abstracción. No se añadieron fichas sin imagen local comprobada.

## Comprobaciones de esta entrega

Se ejecutaron `npm run lint`, `npm run build`, `npm run test:seo` y `npm run test:publicacion`. Se revisaron Inicio, el índice de series, Folias página 2 y Mi geografía en Chrome de escritorio y móvil de 390 píxeles, además de Inicio a 320 y la cuadrícula a 3440 píxeles. Se comprobaron temas, pausa/teclado del carrusel y movimiento reducido. La revisión de SEO contrasta las 194 obras y 12 series publicadas con el sitemap. La prueba aislada verifica borradores, series ocultas y consultas paginadas sin escribir en Supabase. Consulta [el informe de entrega](REVISION-ENTREGA.md) para los resultados y el comportamiento de la 404 en esta versión de Next.js.

Los cambios quedan locales para revisión, sin commit ni push.
