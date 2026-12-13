import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { configuracionSupabase, opcionesCookie } from "./configuracion";

export async function crearSupabaseServidor() {
  const almacen = await cookies();
  const configuracion = configuracionSupabase();
  if (!configuracion) return null;

  return createServerClient(configuracion.url, configuracion.clave, {
    cookieOptions: opcionesCookie,
    cookies: {
      getAll() {
        return almacen.getAll();
      },
      setAll(cambios) {
        try {
          for (const { name, value, options } of cambios) {
            almacen.set(name, value, options);
          }
        } catch {
          // Durante el render las cookies son de solo lectura.
          // El proxy se encarga de renovar la sesión.
        }
      },
    },
  });
}
