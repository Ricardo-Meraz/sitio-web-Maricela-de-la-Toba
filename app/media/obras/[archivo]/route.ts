import { crearSupabaseServidor } from "@/lib/supabase/servidor";
import { DEPOSITO_OBRAS } from "@/lib/catalogo/datos";

export async function GET(_: Request, contexto: RouteContext<"/media/obras/[archivo]">) {
  const { archivo } = await contexto.params;
  if (!/^[a-f0-9-]{36}\.(jpg|png|webp)$/.test(archivo)) return new Response(null, { status: 404 });

  const supabase = await crearSupabaseServidor();
  if (!supabase) return new Response(null, { status: 404 });

  const { data, error } = await supabase.storage.from(DEPOSITO_OBRAS).download(archivo);
  if (error || !data) return new Response(null, { status: 404 });

  const tipo = archivo.endsWith(".jpg") ? "image/jpeg" : archivo.endsWith(".png") ? "image/png" : "image/webp";

  return new Response(data, {
    headers: {
      "Content-Type": tipo,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
