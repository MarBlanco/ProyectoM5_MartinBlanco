# Sprints y tickets

## Forma de trabajo

- Ticket = Issue de GitHub. Sprint = Milestone. Tablero: Todo, Doing, Done.
- Una rama corta por ticket (`feat/T12-cart-reducer`). Al terminar, `main` avanza hasta ella (fast-forward) y se sube. Sin PRs.
- Commits convencionales: tipo en inglés y descripción en español (`feat: agregar componentes reutilizables`).
- Nombres de ramas, archivos, carpetas y código en inglés; explicaciones en español.
- Se sube a `main` solo con lint, tests y build en verde. Tag al cerrar cada sprint.

**Terminado significa:** criterios cumplidos, tests en verde, probado en el navegador, apunte escrito en `docs/notes/`, entrada de bitácora si se usó IA y que puedas explicarlo.

## Calendario propuesto

Sobre una entrega el 4/1/2027 (a confirmar). El estudio se acorta si un sprint se atrasa.

| Fecha | Trabajo |
|---|---|
| 23 y 24/12 | Sprints 0 y 1 |
| 25 y 26/12 | Sprints 2 y 3 |
| 27 y 28/12 | Sprint 4 |
| 29 y 30/12 | Sprint 5 y entrega lista |
| 31/12 al 5/1 | Sprint 6: estudio y defensa |

## Sprint 0: base ordenada

| Ticket | Trabajo | Cubre | Lectura |
|---|---|---|---|
| T01 | Rotar la clave de Firebase Admin (lo hacés vos; yo actualizo el script) | RNF-04 | |
| T02 | Commitear en una rama el trabajo de Firestore que está sin guardar | | L4 |
| T03 | Tailwind, React Router, alias `@` y estructura de carpetas | RNF-01 | L1, L3 |
| T04 | CI en GitHub Actions, `.env.example`, README inicial y `docs/ai-notes.md` | RNF-04, RNF-08 | L9 |
| T05 | Primer deploy en Vercel | | L9 |

## Sprint 1: autenticación y roles

| Ticket | Trabajo | Cubre | Lectura |
|---|---|---|---|
| T06 | `AuthContext` con Firebase Auth y documento de usuario | AC-1, 3, 4, 6, 10 | L6 |
| T07 | Páginas de login y registro | AC-2, 5 | L6 |
| T08 | `ProtectedUserRoute`, `ProtectedAdminRoute`, 404 y header según rol | AC-7, 8, 9, 11, 49 | L6 |
| T09 | Reglas de `users` y `products` | RNF-05 | L2, L6, L7 |

## Sprint 2: catálogo

| Ticket | Trabajo | Cubre | Lectura |
|---|---|---|---|
| T10 | Cerrar catálogo: filtros, búsqueda, paginación y errores | AC-12 a 17 | L4 |
| T11 | Detalle de producto | AC-18, 19 | L3, L4 |

## Sprint 3: carrito y compra

| Ticket | Trabajo | Cubre | Lectura |
|---|---|---|---|
| T12 | `cartReducer`, `CartContext`, `useCart` y tests | AC-20 a 22 | L5 |
| T13 | Página de carrito, badge y persistencia local y en la nube | AC-23 a 26 | L5 |
| T14 | `orders.service` con transacción, `OrdersContext`, checkout y confirmación | AC-27 a 31, 50, 51 | L8 |
| T15 | Historial, detalle de orden, reglas e índices | AC-32 a 35 | L8 |

## Sprint 4: administración

| Ticket | Trabajo | Cubre | Lectura |
|---|---|---|---|
| T16 | `AdminLayout` y rutas anidadas | AC-36 | L7 |
| T17 | Tabla de productos y borrado | AC-37, 39 | L7 |
| T18 | Formulario de alta y edición | AC-38, 40, 41 | L7 |
| T19 | Bucket S3, IAM y `/api/presign` | AC-42 a 45 | L7, L9 |
| T20 | Órdenes del admin: filtro, tiempo real y estados | AC-46 a 48 | L8 |

## Sprint 5: calidad y entrega

| Ticket | Trabajo | Cubre | Lectura |
|---|---|---|---|
| T21 | Pulido de UI, responsive y accesibilidad | RNF-02, 03 | L3 |
| T22 | Tests de flujo (agregar al carrito, checkout, permisos) | RNF-06 | L9 |
| T23 | Deploy final y `production-checklist.md` | RNF-04, 07 | L9 |
| T24 | README final, bitácora y diagramas | RNF-08 | |
| T25 | Opcional: dashboard de analytics | Extra | |

Cada ticket trae sus tests; T22 cubre los flujos completos.

## Sprint 6: estudio y defensa

Repaso ticket por ticket sobre el código, preguntas tipo corrector, ensayo de la demo y de las preguntas de la consigna.
