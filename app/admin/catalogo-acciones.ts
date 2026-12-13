"use server";

import { revalidatePath } from "next/cache";
import { exigirAdministrador } from "@/lib/admin/acceso";
import { DEPOSITO_OBRAS, MAX_BYTES_IMAGEN, type ObraRegistro } from "@/lib/catalogo/datos";

type Resultado = { error: string } | { destino: string };

const esUid = (valor: unknown): valor is string => typeof valor === "string"
  && /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(valor);

function texto(formulario: FormData, nombre: string) {
  const valor = formulario.get(nombre);
  return typeof valor === "string" ? valor.trim() : "";
}

function numero(formulario: FormData, nombre: string) {
  const valor = texto(formulario, nombre);
  const convertido = Number(valor);
  return /^\d+$/.test(valor) && convertido <= 2147483647 ? convertido : null;
}

function slug(valor: string) {
  return valor.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function listo(destino: string): Resultado {
  revalidatePath("/", "layout");
  return { destino };
}

function errorDeGuardado(codigo?: string) {
  return codigo === "23505"
    ? "Ya existe ese enlace. Elige otro nombre de URL."
    : "No se pudo guardar en Supabase. Revisa los datos y que tu cuenta tenga acceso administrativo.";
}

async function extensionImagen(archivo: File) {
  const cabecera = new Uint8Array(await archivo.slice(0, 12).arrayBuffer());
  if (archivo.type === "image/jpeg" && cabecera[0] === 0xff && cabecera[1] === 0xd8 && cabecera[2] === 0xff) return "jpg";
  if (archivo.type === "image/png" && cabecera[0] === 0x89 && cabecera[1] === 0x50 && cabecera[2] === 0x4e && cabecera[3] === 0x47) return "png";
  if (archivo.type === "image/webp" && new TextDecoder().decode(cabecera.slice(0, 4)) === "RIFF"
    && new TextDecoder().decode(cabecera.slice(8, 12)) === "WEBP") return "webp";
  return null;
}

export async function guardarObra(formulario: FormData): Promise<Resultado> {
  const { supabase } = await exigirAdministrador();
  const id = texto(formulario, "id");
  const revision = numero(formulario, "revision");
  const titulo = texto(formulario, "titulo");
  const categoria = texto(formulario, "categoria");
  const serie = texto(formulario, "serie_id");
  const orden = numero(formulario, "orden");
  const fuente = texto(formulario, "fuente");
  const ajuste = texto(formulario, "ajuste_portada");
  const enlace = slug(texto(formulario, "slug") || titulo);

  if (!titulo || titulo.length > 180 || !(id || enlace) || orden === null
    || (categoria !== "Figurativa" && categoria !== "Abstracta")
    || (id && (!esUid(id) || revision === null))
    || (serie && !esUid(serie))
    || (fuente && (!URL.canParse(fuente) || !/^https?:\/\//i.test(fuente)))
    || (ajuste && ajuste !== "cover" && ajuste !== "contain")) {
    return { error: "Revisa el título, la categoría, el orden y el enlace de la fuente." };
  }

  const datos = texto(formulario, "datos").split("\n").flatMap((linea) => {
    const separador = linea.indexOf(":");
    const etiqueta = linea.slice(0, separador).trim();
    const valor = linea.slice(separador + 1).trim();
    return separador > 0 && etiqueta && valor ? [{ etiqueta, valor }] : [];
  });
  if (datos.length !== texto(formulario, "datos").split("\n").filter((linea) => linea.trim()).length) {
    return { error: "Escribe cada dato en su propia línea con el formato que se indica debajo del campo." };
  }

  let actual: Pick<ObraRegistro, "imagen" | "imagen_archivo"> | undefined;
  if (id) {
    const { data, error } = await supabase.from("obras").select("imagen,imagen_archivo")
      .eq("id", id).eq("revision", revision).maybeSingle();
    if (error || !data) return { error: "La obra cambió. Abre su ficha de nuevo antes de guardar." };
    actual = data;
  }

  const archivos = supabase.storage.from(DEPOSITO_OBRAS);
  const fichero = formulario.get("archivo");
  let nuevaImagen: string | undefined;
  if (fichero instanceof File && fichero.size > 0) {
    if (fichero.size > MAX_BYTES_IMAGEN) {
      return { error: "La imagen debe pesar hasta 4 MB." };
    }
    const extension = await extensionImagen(fichero);
    if (!extension) return { error: "Elige una imagen JPG, PNG o WebP." };

    const nombre = crypto.randomUUID() + "." + extension;
    const { error } = await archivos.upload(nombre, fichero, { contentType: fichero.type, upsert: false });
    if (error) return { error: "No se pudo subir la imagen. Revisa el permiso de almacenamiento y vuelve a intentarlo." };
    nuevaImagen = nombre;
  }

  if (!nuevaImagen && !actual) return { error: "Selecciona una imagen para la obra." };

  const campos = {
    titulo,
    categoria,
    serie_id: serie || null,
    orden,
    publicada: formulario.get("publicada") === "true",
    pie: texto(formulario, "pie"),
    alt: texto(formulario, "alt") || titulo,
    descripcion: texto(formulario, "descripcion"),
    credito: texto(formulario, "credito"),
    fuente,
    datos,
    titulo_descriptivo: formulario.get("titulo_descriptivo") === "true",
    nota_imagen: texto(formulario, "nota_imagen") || null,
    encuadre: texto(formulario, "encuadre") || null,
    encuadre_portada: texto(formulario, "encuadre_portada") || null,
    ajuste_portada: ajuste || null,
    imagen: nuevaImagen ? "/media/obras/" + nuevaImagen : actual!.imagen,
    imagen_archivo: nuevaImagen ?? actual?.imagen_archivo ?? null,
  };

  const consulta = id
    ? supabase.from("obras").update({ ...campos, revision: revision! + 1 }).eq("id", id).eq("revision", revision)
    : supabase.from("obras").insert({ ...campos, slug: enlace });

  const { data, error } = await consulta.select("id").maybeSingle();
  if (error || !data) {
    if (nuevaImagen) await archivos.remove([nuevaImagen]);
    return { error: error ? errorDeGuardado(error.code) : "La obra cambió mientras la editabas. Vuelve a abrirla." };
  }

  if (nuevaImagen && actual?.imagen_archivo) await archivos.remove([actual.imagen_archivo]);
  return listo("/admin/obras?guardado=obra");
}

export async function guardarSerie(formulario: FormData): Promise<Resultado> {
  const { supabase } = await exigirAdministrador();
  const id = texto(formulario, "id");
  const revision = numero(formulario, "revision");
  const nombre = texto(formulario, "nombre");
  const enlace = slug(texto(formulario, "slug") || nombre);
  const orden = numero(formulario, "orden");

  if (!nombre || nombre.length > 180 || orden === null || !(id || enlace) || (id && (!esUid(id) || revision === null))) {
    return { error: "Escribe el nombre de la serie y un orden válido." };
  }

  const campos = {
    nombre,
    descripcion: texto(formulario, "descripcion"),
    orden,
    publicada: formulario.get("publicada") === "true",
  };
  const consulta = id
    ? supabase.from("series").update({ ...campos, revision: revision! + 1 }).eq("id", id).eq("revision", revision)
    : supabase.from("series").insert({ ...campos, slug: enlace });
  const { data, error } = await consulta.select("id").maybeSingle();

  if (error || !data) {
    return { error: error ? errorDeGuardado(error.code) : "La serie cambió. Vuelve a abrirla antes de guardar." };
  }

  return listo("/admin/series?guardado=serie");
}

export async function guardarPortada(formulario: FormData): Promise<Resultado> {
  const { supabase } = await exigirAdministrador();
  const nuevo = formulario.getAll("orden_nuevo");
  const anterior = formulario.getAll("orden_anterior");

  if (!nuevo.every(esUid) || !anterior.every(esUid) || new Set(nuevo).size !== nuevo.length) {
    return { error: "Revisa que cada obra aparezca una sola vez en el carrusel." };
  }

  const { error } = await supabase.rpc("guardar_carrusel", { orden_nuevo: nuevo, orden_anterior: anterior });
  if (error) {
    return { error: error.message === "PORTADA_MODIFICADA"
      ? "El carrusel cambió. Actualiza la página y ordena la selección de nuevo."
      : "Revisa que las obras elegidas sigan publicadas y que el SQL del panel esté aplicado." };
  }
  return listo("/admin/carrusel?guardado=portada");
}
