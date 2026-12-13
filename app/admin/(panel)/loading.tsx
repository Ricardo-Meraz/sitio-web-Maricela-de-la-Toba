import estilos from "../admin.module.css";

export default function CargandoPanel() {
  return (
    <div className={estilos.estadoCarga} role="status" aria-busy="true">
      <p><span className={estilos.girando} aria-hidden="true" /> Cargando el contenido del panel…</p>
      <div className={estilos.listaEsqueleto} aria-hidden="true">
        <div className={estilos.esqueleto} /><div className={estilos.esqueleto} /><div className={estilos.esqueleto} />
      </div>
    </div>
  );
}
