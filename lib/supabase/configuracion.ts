export function configuracionSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const clave = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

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
