import type { SupabaseClient } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import { crearSupabaseServidor } from "@/lib/supabase/servidor";

export async function estaAutorizado(supabase: SupabaseClient, usuarioId: string) {
  const { data, error } = await supabase
    .from("administradores")
    .select("usuario_id")
    .eq("usuario_id", usuarioId)
    .maybeSingle();

  return !error && data?.usuario_id === usuarioId;
}

export const exigirAdministrador = cache(async () => {
  await connection();
  const supabase = await crearSupabaseServidor();
  if (!supabase) redirect("/admin/login?error=configuracion");

  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) redirect("/admin/login");

  if (!(await estaAutorizado(supabase, data.user.id))) {
    redirect("/admin/login?error=acceso");
  }

  return { usuario: data.user, supabase };
});
