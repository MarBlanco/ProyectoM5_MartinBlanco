# Trazabilidad con la rúbrica

Objetivo: nivel "Excepcional" en cada fila.

| Criterio | Qué pide el nivel máximo | Requisitos | Tickets | Evidencia | Estado hoy |
|---|---|---|---|---|---|
| Arquitectura | Capas claras, TypeScript sin `any` | RNF-01 | T03 | build, lint, README | Hecho |
| Autenticación | Email y Google, persistencia, rutas, roles | RF-01, RF-02 | T06 a T09 | tests de `useAuth` y guards | Hecho |
| Estado global | Contexts separados, reducers, hooks | RF-05 | T06, T12 | tests del reducer y hooks | Hecho |
| Funciones core | Filtros, debounce, checkout, órdenes | RF-03 a RF-07 (incluye AC-50 y 51) | T10 a T15 | tests de flujo y demo | Hecho |
| Panel admin | CRUD, uploads, filtros, diseño propio | RF-08, RF-10 | T16 a T18, T20 | demo | Hecho; falta probar con datos reales |
| Firebase | `where`, `limit`, `onSnapshot`, reglas | RNF-05, AC-47 | T09, T10, T15, T20 | reglas y pruebas | Hecho, reglas publicadas |
| S3 y Functions | Flujo completo y seguro | RF-09 | T19 | test con mocks y demo | Hecho; subida probada en producción |
| UI y UX | Mobile-first, estados, reutilizables | RNF-02, RNF-03 | T21 | capturas | Hecho, revisado a 360 y 1280 px |
| Testing | Hooks, reducers, componentes y flujos | RNF-06, RNF-09 | cada ticket, T22 | salida de `npm test` | 102 tests, 90 % de líneas |
| Uso de IA | Arquitectura, testing, debugging, reviews | RNF-08 | T04, T24 | bitácora en README | 7 entradas; falta "Qué aprendí" |
| Deploy y seguridad | Producción estable, secretos protegidos | RNF-04, RNF-07 | T05, T23 | URL y checklist | Publicado; falta rotar la clave de Firebase |
| Extra | Al menos una opción | AC-15 | T10 (T25 opcional) | demo | Paginación hecha |

## Soft skills de la defensa

Puntualidad, entorno ordenado, cámara encendida, herramientas probadas antes, discurso fluido y respuestas a lo que se pregunta. Se ensaya en el sprint 6.
