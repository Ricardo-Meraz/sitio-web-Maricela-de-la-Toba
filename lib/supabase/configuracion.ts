export function configuracionSupabase() {
  // Las variables del servidor permiten pruebas aisladas sin cambiar .env.local.
  // Conserva las variables públicas ya configuradas como alternativa.
  const url = process.env.SUPABASE_URL?.trim() || process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const clave = process.env.SUPABASE_PUBLISHABLE_KEY?.trim() || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

  if (!url || !URL.canParse(url) || !clave?.startsWith("sb_publishable_")) {
    return null;
  }

  return { url, clave };
}

export const opcionesCookie = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
} as const;
