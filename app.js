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