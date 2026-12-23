# Patagonix Shop

E-commerce del Proyecto Integrador M5 Frontend (Henry). Un cliente del sector retail necesita vender online: los clientes navegan y compran; los administradores gestionan el catálogo y las órdenes.

**Estado:** en desarrollo. Hoy funcionan el catálogo desde Firestore (filtro, búsqueda y paginación) y el enrutado. El avance está en [docs/sprints.md](docs/sprints.md).

## Stack

React 19, TypeScript, Vite, React Router, Tailwind CSS, Context API, Firebase (Firestore), Vitest y React Testing Library. Previstos: Firebase Auth, AWS S3, Vercel Functions.

La consigna menciona React 18. Se usa React 19 por ser la versión estable actual y la usada en clase (ver [ADR-001](docs/decisions/decisiones.md)).

## Instalación

Requiere Node 24.

1. `npm ci`
2. Copiar `.env.example` como `.env.local` y completar las variables de Firebase (consola de Firebase, Configuración del proyecto, app web).
3. `npm run dev`

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Chequeo de tipos y build de producción |
| `npm run lint` | ESLint |
| `npm test` | Tests una vez |
| `npm run test:watch` | Tests en modo observación |
| `npm run test:coverage` | Tests con cobertura |

Para cargar productos de ejemplo: `node scripts/seed-products.cjs`, con la variable `GOOGLE_APPLICATION_CREDENTIALS` apuntando a una clave de cuenta de servicio guardada fuera del repositorio.

## Variables de entorno

Los nombres están en [.env.example](.env.example). Las `VITE_*` llegan al navegador; las de AWS y la cuenta de servicio solo se cargan en Vercel.

## Arquitectura

La UI no llama a Firebase directamente: pasa por contextos y servicios. Detalle en [docs/architecture.md](docs/architecture.md) y decisiones en [docs/decisions/decisiones.md](docs/decisions/decisiones.md).

## Límites conocidos

El pago es simulado. La orden y el descuento de stock se harán desde el navegador en una transacción: un usuario con sesión podría alterarlos por fuera de la app. En un sistema real, una función del servidor crearía la orden y calcularía precios y stock.

## Producción

Pendiente de deploy.

## Bitácora de uso de IA

Las entradas se van anotando en [docs/ai-notes.md](docs/ai-notes.md) y la tabla final se completa acá.
