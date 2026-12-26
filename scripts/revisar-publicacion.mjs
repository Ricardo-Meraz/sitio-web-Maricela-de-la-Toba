import assert from "node:assert/strict";
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { once } from "node:events";

// Catálogo aislado: prueba borradores y series ocultas sin escribir en Supabase.
const visible = "11111111-1111-4111-8111-111111111111";
const oculta = "22222222-2222-4222-8222-222222222222";
const series = [
  { id: visible, slug: "serie-prueba", nombre: "Serie de prueba", descripcion: "", publicada: true, orden: 0 },
  { id: oculta, slug: "serie-oculta", nombre: "Serie oculta", descripcion: "", publicada: false, orden: 1 },
];
const registro = (numero, cambios = {}) => ({
  id: String(numero), slug: `obra-prueba-${numero}`, serie_id: visible,
  titulo: `Obra de prueba ${numero}`, categoria: numero % 2 ? "Figurativa" : "Abstracta",
  pie: "Técnica de prueba", imagen: "/obras/mi-geografia.webp", imagen_archivo: null,
  alt: `Imagen de prueba ${numero}`, descripcion: "", credito: "", fuente: "", datos: [],
  publicada: true, orden: numero, orden_portada: null, revision: 0, ...cambios,
});
const obras = [
  ...Array.from({ length: 30 }, (_, indice) => registro(indice + 1)),
  registro(31, { slug: "borrador-prueba", publicada: false }),
  registro(32, { slug: "obra-serie-oculta", serie_id: oculta }),
  registro(33, { slug: "obra-sin-serie", serie_id: null }),
];
const consultas = [];

const api = createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  const tabla = url.pathname.split("/").pop();
  if (!["series", "obras"].includes(tabla)) { res.writeHead(404).end(); return; }
  let filas = [...(tabla === "series" ? series : obras)];
  for (const [campo, expresion] of url.searchParams) {
    if (expresion.startsWith("eq.")) filas = filas.filter((fila) => String(fila[campo]) === expresion.slice(3));
    if (expresion === "is.null") filas = filas.filter((fila) => fila[campo] === null);
    if (expresion === "not.is.null") filas = filas.filter((fila) => fila[campo] !== null);
  }
  if (url.searchParams.has("or")) {
    const condicion = url.searchParams.get("or");
    filas = filas.filter((fila) => fila.serie_id === null || condicion.includes(fila.serie_id));
  }
  const orden = url.searchParams.get("order")?.split(",").map((campo) => campo.split(".")[0]) || [];
  filas.sort((a, b) => {
    for (const campo of orden) { if (a[campo] !== b[campo]) return a[campo] < b[campo] ? -1 : 1; }
    return 0;
  });
  const total = filas.length;
  const inicio = Number(url.searchParams.get("offset") || 0);
  const limite = Number(url.searchParams.get("limit") || total);
  filas = filas.slice(inicio, inicio + limite);
  consultas.push({ tabla, metodo: req.method, parametros: Object.fromEntries(url.searchParams), devueltas: filas.length });
  const cabeceras = { "Content-Type": "application/json", "Content-Range": `${inicio}-${inicio + filas.length - 1}/${total}` };
  if (req.method === "HEAD") { res.writeHead(200, cabeceras).end(); return; }
  if (req.headers.accept?.includes("vnd.pgrst.object+json")) {
    if (!filas.length) { res.writeHead(406, cabeceras).end(JSON.stringify({ code: "PGRST116", details: "The result contains 0 rows" })); return; }
    res.writeHead(200, cabeceras).end(JSON.stringify(filas[0])); return;
  }
  res.writeHead(200, cabeceras).end(JSON.stringify(filas));
});
api.listen(0, "127.0.0.1");
await once(api, "listening");
const puertoApi = api.address().port;
const puertoSitio = Number(process.env.TEST_PUBLICACION_PORT || 3107);
const servidor = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", String(puertoSitio)], {
  env: { ...process.env, SUPABASE_URL: `http://127.0.0.1:${puertoApi}`, SUPABASE_PUBLISHABLE_KEY: "sb_publishable_catalogo_de_prueba", NODE_ENV: "production" },
  stdio: ["ignore", "pipe", "pipe"], windowsHide: true,
});
let diagnostico = "";
servidor.stdout.on("data", (dato) => { diagnostico += dato; });
servidor.stderr.on("data", (dato) => { diagnostico += dato; });

async function leer(ruta, status = 200) {
  const r = await fetch(`http://127.0.0.1:${puertoSitio}${ruta}`, { signal: AbortSignal.timeout(15000) });
  assert.equal(r.status, status, ruta);
  return (await r.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
}

try {
  const hasta = Date.now() + 20000;
  while (!diagnostico.includes("Ready")) {
    if (servidor.exitCode !== null || Date.now() > hasta) throw new Error(`No arrancó el servidor de prueba. ${diagnostico}`);
    await new Promise((resolver) => setTimeout(resolver, 100));
  }
  const indice = await leer("/galeria");
  assert.match(indice, /serie-prueba/);
  assert.match(indice, /serie-otras-obras/);
  assert.doesNotMatch(indice, /serie-oculta/);
  assert.ok(consultas.filter((consulta) => consulta.tabla === "obras" && consulta.metodo === "GET").every((consulta) => consulta.parametros.limit === "1"), "El índice solo solicita portadas");
  consultas.length = 0;
  const pagina = await leer("/galeria/series/serie-prueba?categoria=Figurativa&pagina=2");
  assert.equal([...pagina.matchAll(/class="tarjeta"/g)].length, 3, "15 figurativas: la segunda página contiene las 3 restantes");
  assert.ok(consultas.some((consulta) => consulta.parametros.offset === "12" && consulta.parametros.limit === "12" && consulta.parametros.categoria === "eq.Figurativa"), "El filtro y el rango llegan juntos a Supabase");
  assert.ok(consultas.every((consulta) => consulta.tabla !== "obras" || consulta.parametros.publicada === "eq.true"));
  const mapa = await leer("/sitemap.xml");
  assert.equal([...mapa.matchAll(/<loc>/g)].length, 36, "3 páginas, 2 series, 31 obras públicas");
  assert.doesNotMatch(mapa, /borrador-prueba|serie-oculta|obra-serie-oculta/);
  await leer("/galeria/borrador-prueba", 404);
  await leer("/galeria/obra-serie-oculta", 404);
  await leer("/galeria/series/serie-oculta", 404);
  await leer("/galeria/series/serie-prueba?categoria=Figurativa&pagina=3", 404);
  console.log("Publicación comprobada: borradores y series ocultas excluidos; índice con portadas; filtro y rango aplicados en Supabase; páginas fuera de rango devuelven 404.");
} catch (error) {
  console.error("Servidor de prueba:", diagnostico);
  console.error("Consultas recibidas por la API de prueba:", consultas);
  throw error;
} finally {
  servidor.kill();
  api.closeAllConnections();
  api.close();
}
