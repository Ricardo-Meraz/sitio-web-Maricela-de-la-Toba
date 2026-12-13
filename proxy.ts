import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { configuracionSupabase, opcionesCookie } from "@/lib/supabase/configuracion";

export async function proxy(request: NextRequest) {
  let respuesta = NextResponse.next({ request });
  const configuracion = configuracionSupabase();

  if (configuracion) {
    const supabase = createServerClient(configuracion.url, configuracion.clave, {
      cookieOptions: opcionesCookie,
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cambios, cabeceras?: Record<string, string>) {
          for (const { name, value } of cambios) {
            request.cookies.set(name, value);
          }

          respuesta = NextResponse.next({ request });
          for (const { name, value, options } of cambios) {
            respuesta.cookies.set(name, value, options);
          }

          for (const [nombre, valor] of Object.entries(cabeceras ?? {})) {
            respuesta.headers.set(nombre, valor);
          }
        },
      },
    });

    await supabase.auth.getClaims();
  }

  respuesta.headers.set("Cache-Control", "private, no-store");
  return respuesta;
}

export const config = {
  matcher: "/admin/:path*",
};
