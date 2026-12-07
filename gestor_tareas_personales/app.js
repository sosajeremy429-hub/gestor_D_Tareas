"use strict";

// BASE: referencias y datos principales del proyecto.
const CLAVE_ALMACENAMIENTO = "gestorTareas";
const formulario = document.getElementById("formulario-tarea");
const campoDescripcion = document.getElementById("descripcion");
const campoPrioridad = document.getElementById("prioridad");
const filtro = document.getElementById("filtro");
const listaTareas = document.getElementById("lista-tareas");
const mensajeVacio = document.getElementById("mensaje-vacio");
const resumenTareas = document.getElementById("resumen-tareas");

let tareas = cargarTareas();

// Carga las tareas guardadas en localStorage.
function cargarTareas() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE_ALMACENAMIENTO));
    return Array.isArray(datos) ? datos : [];
  } catch (error) {
    console.error("No se pudieron cargar las tareas:", error);
    return [];
  }
}

// Guarda la lista actual de tareas.
function guardarTareas() {
  localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(tareas));
}

// Crea y devuelve un elemento span con texto seguro.
function crearTexto(clase, contenido) {
  const elemento = document.createElement("span");
  elemento.className = clase;
  elemento.textContent = contenido;
  return elemento;
}

// Construye el elemento HTML de una tarea.
function crearElementoTarea(tarea) {
  const elemento = document.createElement("li");
  elemento.className = "tarea";

  if (tarea.estado === "Completada") {
    elemento.classList.add("tarea--completada");
  }

  elemento.appendChild(crearTexto("tarea__texto", tarea.descripcion));

  const clasePrioridad = tarea.prioridad.toLowerCase();
  elemento.appendChild(
    crearTexto(`prioridad prioridad--${clasePrioridad}`, tarea.prioridad)
  );

  const botonAlternar = document.createElement("button");
  botonAlternar.className = "btn btn--completar";
  botonAlternar.type = "button";
  botonAlternar.dataset.accion = "alternar";
  botonAlternar.dataset.id = String(tarea.id);
  botonAlternar.textContent =
    tarea.estado === "Pendiente" ? "Completar" : "Reabrir";

  const botonEliminar = document.createElement("button");
  botonEliminar.className = "btn btn--eliminar";
  botonEliminar.type = "button";
  botonEliminar.dataset.accion = "eliminar";
  botonEliminar.dataset.id = String(tarea.id);
  botonEliminar.textContent = "Eliminar";

  elemento.append(botonAlternar, botonEliminar);
  return elemento;
}

// Muestra las tareas según el filtro seleccionado.
function renderizarTareas() {
  const valorFiltro = filtro.value;
  const tareasFiltradas = tareas.filter((tarea) => {
    return valorFiltro === "Todas" || tarea.estado === valorFiltro;
  });

  listaTareas.replaceChildren();

  tareasFiltradas.forEach((tarea) => {
    listaTareas.appendChild(crearElementoTarea(tarea));
  });

  mensajeVacio.classList.toggle("oculto", tareasFiltradas.length > 0);

  const total = tareas.length;
  const completadas = tareas.filter(
    (tarea) => tarea.estado === "Completada"
  ).length;

  resumenTareas.textContent =
    `${total} ${total === 1 ? "tarea" : "tareas"} registradas · ${completadas} completadas`;
}

// Registra una nueva tarea.
function agregarTarea(evento) {
  evento.preventDefault();

  const descripcion = campoDescripcion.value.trim();
  const prioridad = campoPrioridad.value;

  if (!descripcion) {
    campoDescripcion.focus();
    return;
  }

  const nuevaTarea = {
    id: Date.now(),
    descripcion: descripcion,
    estado: "Pendiente",
    prioridad: prioridad || "Media"
  };

  tareas.push(nuevaTarea);
  guardarTareas();
  renderizarTareas();

  formulario.reset();
  campoPrioridad.value = "Media";
  campoDescripcion.focus();
}

// Cambia el estado de una tarea entre Pendiente y Completada.
function alternarEstado(id) {
  const tarea = tareas.find((elemento) => elemento.id === id);

  if (!tarea) return;

  tarea.estado =
    tarea.estado === "Pendiente" ? "Completada" : "Pendiente";

  guardarTareas();
  renderizarTareas();
}

// Elimina una tarea por su identificador.
function eliminarTarea(id) {
  tareas = tareas.filter((tarea) => tarea.id !== id);
  guardarTareas();
  renderizarTareas();
}

// Atiende los botones de cada tarea mediante delegación de eventos.
function gestionarAcciones(evento) {
  const boton = evento.target.closest("button[data-accion]");

  if (!boton || !listaTareas.contains(boton)) return;

  const id = Number(boton.dataset.id);
  if (!Number.isFinite(id)) return;

  if (boton.dataset.accion === "alternar") {
    alternarEstado(id);
  } else if (boton.dataset.accion === "eliminar") {
    eliminarTarea(id);
  }
}

// Eventos principales.
formulario.addEventListener("submit", agregarTarea);
filtro.addEventListener("change", renderizarTareas);
listaTareas.addEventListener("click", gestionarAcciones);

// Presenta las tareas guardadas al abrir la página.
renderizarTareas();
