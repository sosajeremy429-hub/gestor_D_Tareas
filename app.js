// RF-02 / RF-03: persistencia, renderizado, cambio de estado y eliminación.
const CLAVE_ALMACENAMIENTO = "gestorTareas";
const ESTADOS = Object.freeze({
  PENDIENTE: "Pendiente",
  COMPLETADA: "Completada"
});

const el = {
  input: document.getElementById("descripcion"),
  prioridad: document.getElementById("prioridad"),
  filtro: document.getElementById("filtro"),
  error: document.getElementById("error")
};
const campoPrioridad = el.prioridad;
const filtro = el.filtro;
const formulario = document.getElementById("formulario-tarea");
const listaTareas = document.getElementById("lista-tareas");
const mensajeVacio = document.getElementById("mensaje-vacio");
const resumenTareas = document.getElementById("resumen-tareas");

function cargarTareas() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE_ALMACENAMIENTO));
    if (!Array.isArray(datos)) {
      return [];
    }

    return datos.filter((tarea) => {
      return tarea &&
        (typeof tarea.id === "number" || typeof tarea.id === "string") &&
        typeof tarea.descripcion === "string" &&
        Object.values(ESTADOS).includes(tarea.estado);
    });
  } catch (error) {
    console.error("No se pudieron cargar las tareas:", error);
    return [];
  }
}

let tareas = cargarTareas();

function guardarTareas() {
  localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(tareas));
}

function crearElementoTarea(tarea) {
  const elemento = document.createElement("li");
  elemento.className = "tarea";

  if (tarea.estado === ESTADOS.COMPLETADA) {
    elemento.classList.add("tarea--completada");
  }

  const descripcion = document.createElement("span");
  descripcion.className = "tarea__texto";
  descripcion.textContent = tarea.descripcion;

  const prioridad = PRIORIDADES.includes(tarea.prioridad) ? tarea.prioridad : "Media";
  const etiquetaPrioridad = document.createElement("span");
  etiquetaPrioridad.className = `prioridad prioridad--${prioridad.toLowerCase()}`;
  etiquetaPrioridad.textContent = prioridad;

  const botonAlternar = document.createElement("button");
  botonAlternar.className = "btn btn--completar";
  botonAlternar.type = "button";
  botonAlternar.dataset.accion = "alternar";
  botonAlternar.dataset.id = String(tarea.id);
  botonAlternar.textContent = tarea.estado === ESTADOS.PENDIENTE ? "Completar" : "Reabrir";

  const botonEliminar = document.createElement("button");
  botonEliminar.className = "btn btn--eliminar";
  botonEliminar.type = "button";
  botonEliminar.dataset.accion = "eliminar";
  botonEliminar.dataset.id = String(tarea.id);
  botonEliminar.textContent = "Eliminar";

  elemento.append(descripcion, etiquetaPrioridad, botonAlternar, botonEliminar);
  return elemento;
}

function renderizarTareas() {
  if (!listaTareas) {
    return;
  }

  const tareasFiltradas = obtenerTareasVisibles();
  listaTareas.replaceChildren();
  tareasFiltradas.forEach((tarea) => {
    listaTareas.appendChild(crearElementoTarea(tarea));
  });

  if (mensajeVacio) {
    mensajeVacio.classList.toggle("oculto", tareasFiltradas.length > 0);
  }

  if (resumenTareas) {
    const completadas = tareas.filter((tarea) => tarea.estado === ESTADOS.COMPLETADA).length;
    resumenTareas.textContent = `${tareas.length} ${tareas.length === 1 ? "tarea" : "tareas"} registradas · ${completadas} completadas`;
  }
}

function alternarEstado(id) {
  const tarea = tareas.find((elemento) => String(elemento.id) === String(id));
  if (!tarea) {
    return;
  }

  tarea.estado = tarea.estado === ESTADOS.PENDIENTE ? ESTADOS.COMPLETADA : ESTADOS.PENDIENTE;
  guardarTareas();
  renderizarTareas();
}

function eliminarTarea(id) {
  const tareasRestantes = tareas.filter((tarea) => String(tarea.id) !== String(id));
  if (tareasRestantes.length === tareas.length) {
    return;
  }

  tareas = tareasRestantes;
  guardarTareas();
  renderizarTareas();
}

function manejarClickLista(evento) {
  if (!(evento.target instanceof Element)) {
    return;
  }

  const boton = evento.target.closest("button[data-accion]");
  if (!boton || !listaTareas.contains(boton)) {
    return;
  }

  if (boton.dataset.accion === "alternar") {
    alternarEstado(boton.dataset.id);
  } else if (boton.dataset.accion === "eliminar") {
    eliminarTarea(boton.dataset.id);
  }
}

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

if (formulario) {
  formulario.addEventListener("submit", manejarEnvio);
}
if (filtro) {
  filtro.addEventListener("change", manejarCambioFiltro);
}
if (listaTareas) {
  listaTareas.addEventListener("click", manejarClickLista);
}

renderizarTareas();
