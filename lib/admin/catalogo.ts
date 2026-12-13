import { cache } from "react";
import { leerRegistros } from "@/lib/catalogo/datos";
import { exigirAdministrador } from "./acceso";

export const leerCatalogoAdmin = cache(async () => {
  const { supabase } = await exigirAdministrador();
  const catalogo = await leerRegistros(supabase);
  return { ...catalogo, seriesPorId: new Map(catalogo.series.map((serie) => [serie.id, serie])) };
});
