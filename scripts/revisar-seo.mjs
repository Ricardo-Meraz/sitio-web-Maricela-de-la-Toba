import assert from "node:assert/strict";
import { test } from "node:test";
import nextEnv from "@next/env";
import { createClient } from "@supabase/supabase-js";

nextEnv.loadEnvConfig(process.cwd());
const base = process.env.TEST_BASE_URL || "http://localhost:3000";
const dominio = process.env.SITE_URL || "https://sitio-web-maricela-de-la-toba.vercel.app";
const sinScripts = (html) => html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
const atributo = (html, selector, nombre) => html.match(new RegExp(`<[^>]*${selector}[^>]*${nombre}="([^"]+)"`))?.[1]?.replaceAll("&amp;", "&");
const tarjetas = (html) => [...sinScripts(html).matchAll(/<a\b[^>]*class="tarjeta"[^>]*>/g)].map((match) => match[0].match(/href="([^"]+)"/)?.[1]);
async function leer(ruta, status = 200, cabeceras) {
  const respuesta = await fetch(base + ruta, { headers: cabeceras, redirect: "manual", signal: AbortSignal.timeout(30000) });
  assert.equal(respuesta.status, status, `${ruta}: estado HTTP`);
  return respuesta.text();
}

const rutas = ["/", "/galeria", "/la-artista", "/galeria/series/idilios", "/galeria/series/folias?pagina=2", "/galeria/mi-geografia"];
for (const ruta of rutas) {
  test(`HTML inicial y SEO: ${ruta}`, async () => {
    const original = await leer(ruta);
    const html = sinScripts(original);
    const head = html.match(/<head>([\s\S]*?)<\/head>/)?.[1] || "";
    assert.equal([...html.matchAll(/<h1\b/g)].length, 1, "Un solo H1 en el documento");
    assert.match(head, /<title>[^<]*Maricela de la Toba<\/title>/);
    assert.match(head, /<meta name="description" content="[^"]+"/);
    const canonica = atributo(head, 'rel="canonical"', "href");
    assert.equal(new URL(canonica).href, new URL(ruta, dominio).href);
    assert.match(head, /property="og:title"/);
    assert.match(head, /property="og:description"/);
    assert.match(head, /property="og:image"/);
    assert.match(head, /property="og:image:alt"/);
    assert.match(head, /name="twitter:card" content="summary_large_image"/);
    assert.match(html, /<main\b[\s\S]*<h1\b[\s\S]*<\/main>/);
    assert.doesNotMatch(original, /<template id="B:|hidden="" id="S:/, "El contenido principal no depende de insertar un fragmento con JavaScript");
    if (ruta === "/galeria") {
      assert.match(html, /id="serie-idilios"/);
      assert.match(html, /href="\/galeria\/series\/idilios"/);
      assert.equal(tarjetas(html).length, 0, "El indice contiene series, no el catalogo completo");
    }
    if (ruta.includes("mi-geografia")) {
      assert.match(html, /134\.5/);
      assert.match(html, /wa\.me\/528115387641\?text=/);
      const json = [...original.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
      assert.equal(json[0]["@type"], "VisualArtwork");
      assert.ok(!json[0].offers, "No se inventan precios ni disponibilidad");
    }
  });
}

test("Paginacion real: 12 obras, sin repetir, con enlaces y filtros persistentes", async () => {
  const uno = await leer("/galeria/series/folias");
  const dos = await leer("/galeria/series/folias?pagina=2");
  const filtrada = await leer("/galeria/series/folias?categoria=Figurativa&pagina=2");
  assert.equal(tarjetas(uno).length, 12);
  assert.equal(tarjetas(dos).length, 12);
  assert.ok(tarjetas(dos).every((ruta) => !tarjetas(uno).includes(ruta)));
  assert.deepEqual(tarjetas(filtrada), tarjetas(dos));
  assert.match(sinScripts(dos), /rel="prev"/);
  assert.match(sinScripts(dos), /rel="next"/);
  assert.match(sinScripts(filtrada), /href="\/galeria\/series\/folias\?categoria=Figurativa&amp;pagina=3#obras-serie"/);
  assert.match(sinScripts(filtrada), /href="\/galeria\/series\/folias\?categoria=Abstracta"/);
  const vacia = await leer("/galeria/series/folias?categoria=Abstracta");
  assert.equal(tarjetas(vacia).length, 0);
  assert.match(sinScripts(vacia), /No hay obras de esta/);
  assert.match(vacia, /name="robots" content="noindex, follow"/);
});

test("404 reales y en espanol, tambien para series y paginas fuera de rango", async () => {
  for (const ruta of ["/galeria/obra-inexistente-revision", "/galeria/series/serie-inexistente", "/galeria/series/folias?pagina=999999"]) {
    const html = await leer(ruta, 404);
    // Next.js 16.5 transporta la interfaz de errores en su respuesta React.
    // La interfaz se comprueba además en Chrome; el estado y noindex son HTTP/HTML.
    assert.match(html, /No encontramos esta/);
    assert.match(html, /Volver a la galer/);
    assert.match(html, /name="robots" content="noindex/);
  }
});

test("Vista previa de WhatsApp con metadatos completos e imagen publica", async () => {
  for (const ruta of ["/galeria/series/folias", "/galeria/mi-geografia"]) {
    const html = await leer(ruta, 200, { "User-Agent": "WhatsApp/2.24.1" });
    const head = html.match(/<head>([\s\S]*?)<\/head>/)?.[1] || "";
    const imagen = atributo(head, 'property="og:image"', "content");
    assert.ok(imagen?.startsWith(dominio));
    const respuesta = await fetch(base + new URL(imagen).pathname, { signal: AbortSignal.timeout(30000) });
    assert.equal(respuesta.status, 200);
    assert.match(respuesta.headers.get("content-type"), /^image\//);
  }
});

test("Robots y sitemap coherentes con todas las publicaciones de Supabase", async () => {
  const [robots, sitemap] = await Promise.all([leer("/robots.txt"), leer("/sitemap.xml")]);
  assert.ok(robots.includes(`Sitemap: ${dominio}/sitemap.xml`));
  assert.match(robots, /Disallow: \/admin/);
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(urls.every((url) => url.startsWith(dominio) && !url.includes("/admin") && !url.includes("?")));
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    const cliente = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, { auth: { persistSession: false } });
    const [series, obras] = await Promise.all([
      cliente.from("series").select("id,slug").eq("publicada", true),
      cliente.from("obras").select("slug,serie_id,publicada").order("slug"),
    ]);
    assert.ifError(series.error);
    assert.ifError(obras.error);
    const publicadas = obras.data.filter((obra) => obra.publicada && (!obra.serie_id || series.data.some((serie) => serie.id === obra.serie_id)));
    for (const obra of publicadas) assert.ok(urls.includes(`${dominio}/galeria/${obra.slug}`), `Falta ${obra.slug}`);
    for (const obra of obras.data.filter((obra) => !obra.publicada)) {
      assert.ok(!urls.includes(`${dominio}/galeria/${obra.slug}`), `Borrador en sitemap: ${obra.slug}`);
      await leer(`/galeria/${obra.slug}`, 404);
    }
    const pobladas = series.data.filter((serie) => publicadas.some((obra) => obra.serie_id === serie.id));
    const sinSerie = publicadas.some((obra) => !obra.serie_id) && !pobladas.some((serie) => serie.slug === "otras-obras");
    assert.equal(urls.length, 3 + pobladas.length + publicadas.length + Number(sinSerie));
    console.log(`Sitemap comprobado: ${publicadas.length} obras y ${pobladas.length + Number(sinSerie)} series.`);
  }
});
