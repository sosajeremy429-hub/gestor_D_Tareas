# gestor_D_Tareas


# Gestor de Tareas Personales (To-do List)

Aplicación web sencilla para registrar, consultar, completar y eliminar tareas. Funciona directamente en el navegador, sin servidor, y guarda los datos en `localStorage`, por lo que las tareas se conservan al recargar la página.

Proyecto universitario del **Grupo A**.
- Profesor: Francisco Antonio Franquel Jose
- Fecha de entrega: 8 de diciembre de 2026

## Integrantes

| Nombre | Matrícula | Rol |
| Jeremy Sosa Castro | LR-2024-01471 | Coordinador |
| Luz Almonte | LR-2024-00939 | Integrante |
| Neifry Dariell Terrero Arache | LR-2024-01814 | Integrante |
| Roberto Ángel Ruiz Acosta | LR-2024-01340 | Integrante |
| Robert Iván Pérez Almanzar | LR-2024-00459 | Integrante |

## Tecnología

HTML, CSS y JavaScript puro. Sin librerías ni frameworks. Persistencia con `localStorage`.

## Cómo ejecutarlo

1. Clona el repositorio:
   ```
   git clone https://github.com/sosajeremy429-hub/gestor_D_Tareas.git
   ```
2. Abre el archivo `index.html` en el navegador. No requiere instalar nada.

## Estructura del proyecto

```
gestor_D_Tareas/
├── docs/          Documentación de requisitos (PDF) y pruebas
├── index.html     Estructura de la página
├── style.css      Estilos
├── app.js         Lógica de la aplicación
└── README.md      Este archivo
```

## Requisitos y estado

El detalle de cada requisito y su criterio de aceptación está en `docs/Documentacion_Gestor_de_Tareas.pdf`.

| ID | Versión | Descripción | Estado |
|---|---|---|---|
| RF-01 | V1 | Registro de tareas con estado inicial Pendiente | Implementado |
| RF-02 | V1 | Consulta y cambio de estado (Pendiente/Completada) | Implementado |
| RF-03 | V1 | Eliminación de tareas | Implementado |
| RF-04 | V2 | Prioridad Alta, Media o Baja | Implementado al crear la tarea; edición pendiente |
| RF-05 | V2 | Filtro por estado (Todas, Pendientes, Completadas) | Implementado |
| RNF-01 | V1 | Usabilidad: agregar = escribir + confirmar; completar y eliminar = 1 clic | En revisión |
| RNF-02 | V1 | Operaciones en menos de 1 segundo | Por medir |
| RNF-03 | V1 | Bloquear tareas vacías o solo espacios, con mensaje de error | Parcial: bloquea el envío; falta el mensaje de error |

> Esta tabla se actualiza a medida que se fusionan los Pull Requests.

## Contribuciones del equipo

El historial real de cada aporte está en la
