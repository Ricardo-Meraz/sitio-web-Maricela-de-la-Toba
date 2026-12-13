import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { obras } from "@/app/_data/catalogo";
import { SelectorTema } from "@/app/_components/selector-tema";
import { iniciarSesion } from "../acciones";
import { CamposAcceso } from "./campos-acceso";
import estilos from "../admin.module.css";

type Parametros = Promise<{ error?: string | string[] }>;

const mensajes = {
  acceso: "Esta cuenta todavía no tiene acceso al panel.",
  configuracion: "Revisa las variables de Supabase en .env.local.",
  credenciales: "Revisa tu correo y contraseña e inténtalo de nuevo.",
};

async function AvisoDeAcceso({ parametros }: { parametros: Parametros }) {
  const { error } = await parametros;
  if (typeof error !== "string" || !Object.hasOwn(mensajes, error)) {
    return null;
  }

  return <p role="alert" className={estilos.aviso}>{mensajes[error as keyof typeof mensajes]}</p>;
}

export default function InicioDeSesion({ searchParams }: { searchParams: Parametros }) {
  const obra = obras.find((pieza) => pieza.slug === "mi-geografia")!;

  return (
    <main className={`tema-galeria ${estilos.acceso}`}>
      <header className={estilos.cabeceraAcceso}>
        <Link href="/" className={estilos.marcaAcceso}><span aria-hidden="true">M.</span> Maricela de la Toba</Link>
        <SelectorTema />
      </header>
      <div className={estilos.accesoInterior}>
        <section className={estilos.arteAcceso} aria-label="Una obra de Maricela">
          <p className={estilos.ceja}>Pintura · Maricela de la Toba</p>
          <figure>
            <div className={estilos.obraAcceso}>
              <Image src={obra.imagen} alt={obra.alt} fill sizes="(max-width: 760px) 140px, (max-width: 1400px) 42vw, 540px" loading="eager" />
            </div>
            <figcaption>
              <div><strong>{obra.titulo}</strong><span>{obra.pie}</span></div>
              <span className={estilos.firma}>Maricela</span>
            </figcaption>
          </figure>
        </section>
        <section className={estilos.tarjeta} aria-labelledby="titulo-acceso">
          <div className={estilos.introduccionAcceso}>
            <p className={estilos.ceja}>Espacio de administración</p>
            <h1 id="titulo-acceso">Acceso al panel</h1>
            <p>Cuida la colección y prepara el próximo recorrido por la obra de Maricela.</p>
          </div>
          <Suspense fallback={null}>
            <AvisoDeAcceso parametros={searchParams} />
          </Suspense>
          <form action={iniciarSesion} className={estilos.formulario}>
            <CamposAcceso />
          </form>
          <Link href="/" className={estilos.volverAlSitio}><span aria-hidden="true">←</span> Volver al sitio</Link>
        </section>
      </div>
      <footer className={estilos.pieAcceso}>La obra, las historias y un espacio para compartirlas.</footer>
    </main>
  );
}
