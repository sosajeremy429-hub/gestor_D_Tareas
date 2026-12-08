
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

// --- SECCIÓN DE NEIFRY: RF-01 y RNF-03 ---

function validarDescripcion(texto) {
  if (typeof texto !== "string") {
    return false;
  }
  return texto.trim().length > 0;
}

function mostrarError(mensaje) {
  if (!el || !el.error) {
    return;
  }

  const textoLimpio = typeof mensaje === "string" ? mensaje.trim() : "";

  if (textoLimpio.length > 0) {
    el.error.textContent = textoLimpio;
    el.error.hidden = false;
  } else {
    el.error.textContent = "";
    el.error.hidden = true;
  }
}

function agregarTarea(descripcion, prioridad = "Media") {
  const descripcionLimpia = descripcion.trim();
  const prioridadFinal = prioridad || "Media";

  const nuevaTarea = {
    id: Date.now(),
    descripcion: descripcionLimpia,
    estado: ESTADOS.PENDIENTE,
    prioridad: prioridadFinal
  };

  tareas.push(nuevaTarea);
  guardarTareas();
  renderizarTareas();
}

function manejarEnvio(evento) {
  if (evento && typeof evento.preventDefault === "function") {
    evento.preventDefault();
  }

  const valor = el.input.value;

  if (!validarDescripcion(valor)) {
    mostrarError("La tarea no puede estar vacía.");
    el.input.focus();
    return;
  }

  mostrarError("");
  agregarTarea(valor, leerPrioridadSeleccionada());
  el.input.value = "";
  el.input.focus();
}
