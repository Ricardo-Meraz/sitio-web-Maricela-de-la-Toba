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

- `app/_data/catalogo.ts`: 12 registros con ficha individual, crédito y enlace a la fuente. Nueve registros nuevos respecto al catálogo original. Algunas publicaciones documentan conjuntos; se conserva una única ficha por fotografía, sin inventar títulos ni separar piezas sin información suficiente.
- `obrasDestacadas`: cinco obras para el carrusel; comienza con «Mi geografía». Inicio muestra solo las tres primeras en su selección de tarjetas.
- Carrusel cada seis segundos, fundido y acercamiento. Flechas, indicadores, pausa/reanudación, teclado (←, →, Inicio, Fin, Espacio sobre la región) y deslizamiento táctil. La interacción manual pausa la reproducción. Se suspende al ocultar la pestaña, salir de pantalla, pasar el puntero o enfocar los controles; reanudar explícitamente permite continuar con el foco en el botón.
- `prefers-reduced-motion`: desactiva la reproducción automática, el acercamiento y las entradas/transiciones. Los controles manuales siguen disponibles.
- Tema oscuro inicial y opción clara marfil. La elección se guarda en `delatoba-tema-v1`, se aplica en un script en `<head>` antes del primer pintado y se comparte entre rutas y pestañas. Funciona sin almacenamiento, aunque en ese caso la elección no sobrevive a una recarga.
- Facebook reutiliza `EnlaceAccion`, igual que Instagram y WhatsApp, con `target="_blank"` y `rel="noopener noreferrer"`.

## Fuentes de las incorporaciones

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

## Imágenes y pendientes

Las 12 imágenes de catálogo y el retrato están alojados en `public/obras`, en WebP, con orientación corregida, sin ampliación artificial y un máximo de 1600 px por lado. `next/image` entrega variantes según el dispositivo. Las fichas muestran la imagen completa; las miniaturas y la portada usan un encuadre que no altera el archivo original.

Para mejorar o ampliar el catálogo:

- Conseguir fotografías frontales, sin muebles ni perspectiva, de «Oda al Mar», «Solo en África» y de cada pintura de los conjuntos de aves, peces y payasos. Confirmar los datos de cada pieza antes de abrir fichas separadas.
- Confirmar títulos originales, técnica, medidas con unidad y año de las piezas que actualmente solo tienen nombre descriptivo. Confirmar las unidades de las dos publicaciones con medidas.
- Buscar reproducciones utilizables de [«Serie Azul Mar»](https://www.mutualart.com/Artwork/-Serie-Azul-Mar-/E9C81A6313FB2FB171D010B5E4673E8D) y [«Camino de Oro»](https://www.mutualart.com/Artwork/-Camino-de-Oro---2-/39F848511A628573D750B5CFDAB6712F), documentadas en registros de subastas, para sumar más abstracción. No se añadieron fichas sin imagen local comprobada.

## Comprobaciones de esta entrega

Se ejecutaron lint y build de producción. Se comprobaron las 12 rutas de ficha, Inicio, Galería, La artista y las 13 imágenes locales por HTTP. Se revisaron en Chrome escritorio y emulación móvil de 390 y 320 px: navegación, controles del carrusel, gesto táctil, filtros (12 / 10 / 2), fichas, persistencia del tema y enlace de Facebook en otra pestaña. Se emuló movimiento reducido y se comprobó la reproducción automática desactivada. El navegador mostró avisos de imágenes precargadas por navegación anticipada; no aparecieron errores de JavaScript ni de hidratación durante los recorridos revisados.

Los cambios quedan locales para revisión, sin commit ni push.
