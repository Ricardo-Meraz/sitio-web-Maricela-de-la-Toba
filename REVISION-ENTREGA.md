# Revisión de entrega · 25 de diciembre de 2026

Los cambios están aplicados en el proyecto local. No se han publicado ni se han modificado registros de Supabase. La compilación de producción está disponible en `http://localhost:3000`.

## Galería y recorrido

- `/galeria` presenta una portada por serie, su nombre y el número de obras publicadas. La lectura actual de Supabase devuelve **12 series y 194 obras**. Solo se solicita una imagen por serie, junto con su recuento.
- Cada serie tiene su propia dirección: por ejemplo, `/galeria/series/idilios`. La portada utiliza la primera obra según el orden del panel. Las descripciones aparecen únicamente si están guardadas en la serie.
- Los enlaces antiguos, como `/galeria#serie-idilios`, conservan su destino en la tarjeta correspondiente. Las fichas mantienen `/galeria/[slug]`.
- Las páginas de serie solicitan hasta **12 obras** mediante `range()` de Supabase. Los filtros «Todas», «Figurativa» y «Abstracta» se aplican en la consulta, antes del rango. El orden combina `orden` y `slug` para evitar repeticiones entre páginas.
- Ejemplo compartible: `/galeria/series/folias?categoria=Figurativa&pagina=2`. «Anterior», «Siguiente» y los números son enlaces HTML; cambiar el filtro vuelve a la primera página.
- Las consultas públicas usan el cliente anónimo y las políticas RLS, con filtros explícitos de publicación. Las obras de series ocultas y los borradores quedan fuera de las rutas públicas y del sitemap. Los cambios del panel se consultan de nuevo al cargar o navegar.

## Dirección visual y accesibilidad

El rediseño público utiliza una composición de catálogo de exposición. Inicio tiene el nombre manuscrito y la cita de Maricela a la izquierda; la obra completa ocupa la mayor parte de la composición a la derecha. El fondo es continuo, sin marco exterior, línea central ni barra inferior. La cédula con título y técnica, las flechas, la pausa y las miniaturas se sitúan al pie de la imagen. En móvil, el nombre y la pintura aparecen seguidos, antes de la cita y la acción «Explorar las series».

Galería tiene un encabezado breve y filtros junto al índice. En escritorio, la primera portada ocupa dos columnas y se combina con dos más pequeñas; el resto continúa en una cuadrícula regular. Las series tienen una introducción compacta y cédulas con título, técnica y medidas disponibles. Se mantienen las obras completas con `object-fit: contain` y espacios reservados. La navegación indica la página activa con un subrayado fino.

La paleta está centralizada en `app/globals.css` y se comparte entre Inicio, Galería, series, fichas y La artista. El modo claro utiliza marfil `#F7F2EA`, arena rosada `#EDE3DC`, tinta ciruela `#2C2329` y vino `#7C4059`; el oscuro utiliza `#211B22`, `#302630`, `#F5EDE6` y malva `#D9A9BD`. El dorado `#B28E56` se reserva a detalles decorativos. La portada también es clara al elegir el tema claro. Se conservan las fuentes locales Allura, Cormorant Garamond y Source Sans 3.

Las series usan tres columnas en escritorio y cuatro desde 1440 píxeles, con un ancho máximo de contenido de 2560 píxeles para aprovechar los monitores amplios. En móvil hay dos columnas desde 360 píxeles; por debajo se utiliza una para conservar la lectura. Los títulos de las fichas y tarjetas tienen límites moderados.

El contraste se calculó con los valores del tema, sus superficies y las mezclas CSS. Los textos y las acciones comprobados superan 4,5:1; los bordes de controles y focos superan 3:1. El dorado no transmite información ni se utiliza como color de texto.

| Combinación | Claro | Oscuro |
| --- | --- | --- |
| Texto principal sobre fondo | 13,66:1 | 14,57:1 |
| Texto secundario sobre superficie | 6,54:1 | 8,36:1 |
| Enlace sobre fondo | 6,89:1 | 8,32:1 |
| Filtro activo | 5,27:1 | 5,86:1 |
| Texto de botón principal | 6,89:1 | 8,32:1 |
| Borde de control sobre superficie | 3,73:1 | 5,47:1 |
| Foco sobre superficie | 6,08:1 | 7,17:1 |

Las entradas de portada y tarjetas duran aproximadamente 220–380 ms y el fundido del carrusel 550 ms. Se conserva la pausa, la navegación con flechas, Inicio/Fin, Espacio y el gesto táctil del carrusel. La emulación de `prefers-reduced-motion: reduce` confirmó que la reproducción automática queda desactivada y los controles manuales siguen disponibles. Las animaciones y transiciones también se desactivan mediante CSS.

## SEO comprobado

| Comprobación | Resultado |
| --- | --- |
| Inicio, Galería, La artista, series y fichas revisadas | Un H1, título y descripción propios; el nombre de Maricela figura en el título. |
| Dominio | Canónicas y metadatos sociales utilizan `https://sitio-web-maricela-de-la-toba.vercel.app`. Se puede cambiar con `SITE_URL`. |
| Paginación | La página 2 tiene su propia canónica con `?pagina=2`; enlaces navegables y sin obras repetidas respecto a la primera. |
| Filtros | Variantes con `noindex, follow`; no se incluyen en el sitemap. |
| Imágenes | Texto alternativo en obras y portadas. Las imágenes decorativas mantienen `alt=""`. |
| Compartir | Open Graph y Twitter con foto, título y descripción. Se comprobaron los metadatos en `<head>` para un agente de WhatsApp y la descarga pública de las imágenes de una serie y una ficha. |
| `robots.txt` | Permite el sitio público, excluye `/admin` e indica el sitemap del dominio confirmado. |
| `sitemap.xml` | Generado desde Supabase en cada petición: **209 URL**, correspondientes a 3 páginas, 12 series y 194 obras publicadas. Sin filtros, administración, borradores ni series ocultas. |
| Datos estructurados | `VisualArtwork` en las fichas, con autoría, imagen, serie y técnica cuando existe. No se inventan precios ni disponibilidad. |
| Obra, serie o página inexistente | HTTP **404**, `noindex`, mensaje en español y enlace de regreso a la galería. Interfaz comprobada en Chrome. |
| HTML inicial | Inicio, índice de series, La artista, Idilios, Folias página 2 y Mi geografía incluyen su contenido principal y metadatos en el HTML, sin depender de insertar fragmentos mediante JavaScript. |

Se utiliza renderizado de servidor completo para las rutas del catálogo. Se desactivaron Cache Components y la precarga parcial, y se retiraron los seis `instant = false` del panel que dependían de esa configuración. El acceso y las acciones administrativas conservan su lógica.

**Límite de esta versión de Next.js:** la interfaz de una ruta que llama a `notFound()` llega en la respuesta React y se recupera mediante JavaScript. El HTTP 404 y `noindex` sí están en la respuesta inicial. La comprobación de HTML principal indicada arriba corresponde a las páginas válidas. Este detalle no afecta a los enlaces y el mensaje de la 404 comprobados en Chrome.

Las vistas previas están preparadas localmente; su aparición en WhatsApp en el dominio público depende de desplegar estos cambios y de la caché de esa plataforma. No se enviaron mensajes para realizar la prueba.

Referencias de implementación: [paginación y canónicas, Google Search Central](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading), [enlaces rastreables, Google Search Central](https://developers.google.com/search/docs/crawling-indexing/links-crawlable), [rangos de Supabase](https://supabase.com/docs/reference/javascript/range) y la documentación de Next.js 16.5.1 incluida en `node_modules/next/dist/docs/`.

## Validación ejecutada

- `npm run build`: correcto, con TypeScript y generación de rutas completados.
- `npm run lint`: correcto.
- `npm run test:seo`: **10 comprobaciones correctas**, sobre el servidor de producción y los datos públicos reales. Incluye HTML, canónicas, imágenes sociales, paginación, filtros, 404 y comparación del sitemap con Supabase.
- `npm run test:publicacion`: correcto. Levanta una API y un servidor local aislados, con 30 obras de una serie visible, un borrador, una obra de serie oculta y una obra sin serie. Comprueba que el índice solo solicita portadas, que categoría y rango llegan a la API, que la segunda página filtrada contiene las tres obras restantes y que borradores y series ocultas no aparecen en el sitemap ni admiten fichas públicas. No escribe en Supabase.
- `git diff --check`: sin errores de espacios.

En el rediseño se revisaron visualmente en Chrome **Inicio, el índice de series y Folias en su segunda página**, en escritorio y emulación móvil de **390 × 844, en ambos temas**. También se comprobó Inicio a 320 píxeles y la cuadrícula de Folias a 3440 píxeles, además de pausa y teclado del carrusel y movimiento reducido. Las imágenes completas, las cédulas, la navegación subrayada y las portadas combinadas se comprobaron durante ese recorrido. No se observó desbordamiento horizontal en esas vistas. La revisión anterior también cubrió Mi geografía, la paginación móvil y la 404 en español; sus rutas y consultas no han cambiado en este rediseño.

## Contenido pendiente de confirmar

| Dato | Pendiente en el catálogo público revisado |
| --- | --- |
| Descripción de serie | **11 de 12 series** no tienen descripción. Se muestran sin texto añadido. |
| Descripción de obra | **192 de 194 obras** no tienen texto descriptivo. Las fichas utilizan el título y los datos disponibles; las descripciones SEO se forman con esos datos. |
| Técnica | Falta en **El violinista II** (`/galeria/el-violinista-ii`). |
| Medidas | Faltan en **Atardecer** (`/galeria/atardecer`). |
| Precio y disponibilidad | Se siguen consultando directamente con Maricela por WhatsApp; el sitio no afirma importes ni existencias. |

El catálogo público actual no marca títulos como descriptivos ni contiene notas de imagen pendientes. Los pendientes históricos del catálogo de respaldo local siguen documentados en README y no se trasladaron automáticamente al catálogo administrado.

## Repetir las comprobaciones

```sh
npm run build
npm run start
# En otra terminal, con la configuración pública de Supabase disponible:
npm run test:seo
# Prueba aislada; utiliza por defecto el puerto 3107 y un puerto libre para su API:
npm run test:publicacion
```

`TEST_BASE_URL` permite cambiar el servidor que revisa SEO y `TEST_PUBLICACION_PORT` el puerto del servidor aislado. Las variables opcionales `SUPABASE_URL` y `SUPABASE_PUBLISHABLE_KEY` se leen en el servidor y permiten aislar la prueba sin tocar `.env.local`; las variables existentes `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` siguen funcionando.
