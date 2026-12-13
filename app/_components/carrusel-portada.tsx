"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { rutaObra, type Obra } from "../_data/catalogo";
import { EnlaceAccion, Icono } from "./portafolio";
import { useMovimientoReducido } from "./movimiento";

export function CarruselPortada({ lista }: { lista: readonly Obra[] }) {
  const [actual, setActual] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [enFoco, setEnFoco] = useState(false);
  const [sobre, setSobre] = useState(false);
  const reducido = useMovimientoReducido();
  const region = useRef<HTMLElement>(null);
  const toque = useRef<{ x: number; y: number } | null>(null);
  const obra = lista[actual];
  const varias = lista.length > 1;
  const reproduciendo = varias && !pausado && !reducido;

  useEffect(() => {
    if (!reproduciendo || enFoco || sobre) return;
    let temporizador: ReturnType<typeof setInterval> | undefined;
    let visible = true;
    const detener = () => clearInterval(temporizador);
    const iniciar = () => {
      detener();
      if (!document.hidden && visible) {
        temporizador = setInterval(() => setActual((indice) => (indice + 1) % lista.length), 6000);
      }
    };
    const observador = new IntersectionObserver(([entrada]) => {
      visible = entrada.isIntersecting;
      iniciar();
    });
    if (region.current) observador.observe(region.current);
    document.addEventListener("visibilitychange", iniciar);
    iniciar();
    return () => {
      detener();
      observador.disconnect();
      document.removeEventListener("visibilitychange", iniciar);
    };
  }, [reproduciendo, enFoco, sobre, lista.length, actual]);

  function ir(indice: number) {
    if (!varias) return;
    setActual((indice + lista.length) % lista.length);
    setPausado(true);
  }

  function alternarReproduccion() {
    if (reducido) return;
    setPausado(!pausado);
    if (pausado) {
      // Reanudar explícitamente también funciona con el foco en este control.
      setEnFoco(false);
      setSobre(false);
    }
  }

  function teclado(evento: KeyboardEvent<HTMLElement>) {
    if (!varias || evento.altKey || evento.ctrlKey || evento.metaKey) return;
    switch (evento.key) {
      case "ArrowRight": ir(actual + 1); break;
      case "ArrowLeft": ir(actual - 1); break;
      case "Home": ir(0); break;
      case "End": ir(lista.length - 1); break;
      case " ":
        if (evento.target !== evento.currentTarget || reducido) return;
        alternarReproduccion();
        break;
      default: return;
    }
    evento.preventDefault();
  }

  function deslizar(evento: TouchEvent<HTMLElement>) {
    if (!toque.current) return;
    const fin = evento.changedTouches[0];
    const x = fin.clientX - toque.current.x;
    const y = fin.clientY - toque.current.y;
    if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.4) ir(actual + (x < 0 ? 1 : -1));
    toque.current = null;
  }

  return (
    <section
      ref={region}
      className="portada"
      aria-label="Obras destacadas de Maricela de la Toba"
      aria-roledescription="carrusel"
      aria-describedby={varias ? "ayuda-carrusel" : undefined}
      tabIndex={varias ? 0 : undefined}
      data-pausado={!reproduciendo || enFoco || sobre}
      onKeyDown={teclado}
      onMouseEnter={() => setSobre(true)}
      onMouseLeave={() => setSobre(false)}
      onFocusCapture={() => setEnFoco(true)}
      onBlurCapture={(evento) => {
        if (!evento.currentTarget.contains(evento.relatedTarget)) setEnFoco(false);
      }}
      onTouchStart={(evento) => {
        const inicio = evento.touches[0];
        toque.current = { x: inicio.clientX, y: inicio.clientY };
      }}
      onTouchEnd={deslizar}
      onTouchCancel={() => { toque.current = null; }}
    >
      {varias && <p id="ayuda-carrusel" className="solo-lectores">
        Usa las flechas izquierda y derecha para cambiar de obra, Inicio y Fin para ir a los extremos,
        o desliza en móvil. Espacio pausa o reanuda cuando el carrusel tiene el foco.
        {reducido ? " La reproducción automática está desactivada por tu preferencia de movimiento reducido." : ""}
      </p>}
      <div className="portada-imagen" id="diapositivas-portada">
        {lista.map((pieza, indice) => (
          <div key={pieza.slug} className="portada-diapositiva" data-activa={indice === actual} data-ajuste={pieza.ajustePortada ?? "cover"} aria-hidden={indice !== actual}>
            <Image
              src={pieza.imagen}
              alt=""
              fill
              unoptimized={pieza.imagen.startsWith("/media/obras/")}
              sizes="100vw"
              loading={indice === 0 ? "eager" : "lazy"}
              className="portada-ambiente"
            />
            <div className="portada-lienzo">
              <Image
                src={pieza.imagen}
                alt={pieza.alt}
                fill
                unoptimized={pieza.imagen.startsWith("/media/obras/")}
                sizes="(max-width: 860px) 100vw, 72vw"
                loading={indice === 0 ? "eager" : "lazy"}
                className="portada-obra"
                style={{ objectPosition: pieza.encuadrePortada ?? pieza.encuadre ?? "center", objectFit: pieza.ajustePortada ?? "cover" }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="portada-veladura" aria-hidden="true" />
      <div className="portada-texto">
        <p className="versales">Pintora y poeta · Monterrey</p>
        <h1>Maricela <span>de la Toba</span></h1>
        <p className="introduccion">Entre la pintura y la poesía, una mirada propia.</p>
        <EnlaceAccion href="/galeria" apariencia="principal" flecha="derecha-tinta">Explorar galería</EnlaceAccion>
      </div>
      <div className="portada-inferior">
        {varias ? <div className="carrusel-controles" role="group" aria-label="Controles del carrusel">
          <div className="carrusel-botones">
            <button type="button" className="carrusel-boton" onClick={() => ir(actual - 1)} aria-label="Obra anterior" aria-controls="diapositivas-portada">
              <Icono flecha="izquierda-marfil" />
            </button>
            <span className="carrusel-contador" aria-hidden="true">{String(actual + 1).padStart(2, "0")} <span>/ {String(lista.length).padStart(2, "0")}</span></span>
            <button type="button" className="carrusel-boton" onClick={() => ir(actual + 1)} aria-label="Obra siguiente" aria-controls="diapositivas-portada">
              <span className="flecha-derecha"><Icono flecha="izquierda-marfil" /></span>
            </button>
            <button type="button" className="carrusel-boton" onClick={alternarReproduccion} disabled={reducido}
              aria-label={reducido ? "Reproducción automática desactivada por movimiento reducido" : pausado ? "Reanudar carrusel" : "Pausar carrusel"}
              title={reducido ? "Movimiento reducido: usa las flechas para explorar" : pausado ? "Reanudar" : "Pausar"}>
              <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                {pausado || reducido ? <path d="m6 3 11 7-11 7Z" /> : <path d="M5 3h3v14H5zm7 0h3v14h-3z" />}
              </svg>
            </button>
          </div>
          <div className="carrusel-indicadores" role="group" aria-label="Elegir obra destacada">
            {lista.map((pieza, indice) => (
              <button type="button" key={pieza.slug} onClick={() => ir(indice)} aria-label={`Mostrar ${pieza.titulo}`}
                aria-current={indice === actual ? "true" : undefined} aria-controls="diapositivas-portada" className="carrusel-indicador">
                <Image src={pieza.imagen} alt="" fill unoptimized={pieza.imagen.startsWith("/media/obras/")} sizes="(min-width: 2200px) 80px, 56px" />
              </button>
            ))}
          </div>
        </div> : <div aria-hidden="true" />}
        <div className="portada-anuncio" aria-live={reproduciendo ? "off" : "polite"} aria-atomic="true">
          <Link className="portada-ficha" href={rutaObra(obra)} aria-label={`Ver ficha de ${obra.titulo}`}>
            <span key={obra.slug} className="portada-ficha-texto">
              <span className="solo-lectores">Obra {actual + 1} de {lista.length}. </span>
              <span className="versales">Obra destacada</span>
              <strong>{obra.titulo}</strong>
              <span className="leyenda">{obra.pie}</span>
            </span>
            <span className="portada-flecha" aria-hidden="true"><Icono flecha="diagonal-marfil" /></span>
          </Link>
        </div>
      </div>
    </section>
  );
}
