"use server";

import { redirect } from "next/navigation";
import { estaAutorizado } from "@/lib/admin/acceso";
import { crearSupabaseServidor } from "@/lib/supabase/servidor";

export async function iniciarSesion(formulario: FormData) {
  const correo = formulario.get("correo");
  const contrasena = formulario.get("contrasena");
  if (typeof correo !== "string" || !correo.trim() || typeof contrasena !== "string" || !contrasena) {
    redirect("/admin/login?error=credenciales");
  }

  const supabase = await crearSupabaseServidor();
  if (!supabase) redirect("/admin/login?error=configuracion");

  const { data, error } = await supabase.auth.signInWithPassword({
    email: correo.trim(),
    password: contrasena,
  });
  if (error || !data.user) redirect("/admin/login?error=credenciales");

  if (!(await estaAutorizado(supabase, data.user.id))) {
    await supabase.auth.signOut({ scope: "local" });
    redirect("/admin/login?error=acceso");
  }

  redirect("/admin");
}

export async function cerrarSesion() {
  const supabase = await crearSupabaseServidor();
  if (supabase) {
    const { error } = await supabase.auth.signOut({ scope: "local" });
    if (error) redirect("/admin?error=salida");
  }

  redirect("/admin/login");
}
