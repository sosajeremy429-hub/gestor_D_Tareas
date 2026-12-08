// ==========================================
// SECCIÓN: RF-04 (Prioridad) y RF-05 (Filtro)
// Responsable: Robert Iván Pérez Almanzar
// ==========================================

const PRIORIDADES = ["Alta", "Media", "Baja"];
let filtroActual = "Todas";

// RF-04: Devuelve la prioridad seleccionada si es válida; si no, "Media".
function leerPrioridadSeleccionada() {
  const selector =
    typeof el !== "undefined" && el.prioridad ? el.prioridad : campoPrioridad;
  const valor = selector ? selector.value : "Media";

  if (PRIORIDADES.includes(valor)) {
    return valor;
  }

  return "Media";
}

// RF-05: Devuelve todas las tareas o las filtradas por estado ("Pendiente" / "Completada").
function obtenerTareasVisibles() {
  if (filtroActual === "Todas") {
    return tareas;
  }

  return tareas.filter((tarea) => tarea.estado === filtroActual);
}

// RF-05: Actualiza filtroActual con el valor del filtro y vuelve a renderizar.
function manejarCambioFiltro(evento) {
  const selectorFiltro =
    typeof el !== "undefined" && el.filtro ? el.filtro : filtro;

  if (selectorFiltro) {
    filtroActual = selectorFiltro.value;
  } else if (evento && evento.target) {
    filtroActual = evento.target.value;
  }

  renderizarTareas();
}
