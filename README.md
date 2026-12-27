# Patagonix Shop

E-commerce del Proyecto Integrador M5 Frontend (Henry). Un cliente del sector retail necesita vender online: los clientes navegan y compran; los administradores gestionan el catálogo y las órdenes.

**Estado:** publicado en https://proyecto-m5-martin-blanco.vercel.app. La subida de imágenes a S3 está probada en producción y el catálogo tiene fotos de licencia libre, con autor y licencia en [assets/imagenes/CREDITOS.md](assets/imagenes/CREDITOS.md). El avance está en [docs/sprints.md](docs/sprints.md).

## Funcionalidades

- Ingreso con email o Google, con roles `customer` y `admin`.
- Catálogo con filtro por categoría, búsqueda, paginado y detalle.
- Carrito persistente (en el navegador y en la nube).
- Checkout con pago simulado: la orden y el descuento de stock van en una transacción.
- Historial y detalle de órdenes.
- Panel admin: alta, edición y borrado de productos con imagen, y órdenes en vivo con cambio de estado.

## Stack

React 19, TypeScript, Vite, React Router, Tailwind CSS, Context API + `useReducer`, Firebase (Auth y Firestore), AWS S3, Vercel Functions, Vitest, React Testing Library y MSW.

La consigna menciona React 18. Se usa React 19 por ser la versión estable actual y la usada en clase (ver [ADR-001](docs/decisions/decisions.md)).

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

Para cargar productos de ejemplo: `npm run seed`, con la variable `FIREBASE_SERVICE_ACCOUNT` (el JSON completo de la cuenta de servicio) o `GOOGLE_APPLICATION_CREDENTIALS` (ruta a ese JSON, guardado fuera del repositorio).

## Variables de entorno

Los nombres están en [.env.example](.env.example). Las `VITE_*` llegan al navegador; las de AWS y la cuenta de servicio solo se cargan en Vercel. Pasos de S3 e IAM en [docs/aws-setup.md](docs/aws-setup.md). Para probar la subida en local se usa `npx vercel dev`.

## Arquitectura

La UI no llama a Firebase directamente: pasa por contextos y servicios.

```mermaid
flowchart LR
    UI[pages y components] --> CTX[contexts]
    CTX --> SRV[services]
    UI --> SRV
    SRV --> AUTH[Firebase Auth]
    SRV --> DB[Firestore]
    SRV --> FN[/api/presign/]
    SRV --> S3[(AWS S3)]
```

### Subida de imágenes

```mermaid
sequenceDiagram
    participant A as Admin (navegador)
    participant F as /api/presign
    participant S as S3
    participant D as Firestore
    A->>F: nombre, tipo, tamaño e ID token
    F->>F: verifica sesión, rol, tipo y tamaño
    F-->>A: URL firmada (10 minutos)
    A->>S: PUT del archivo
    A->>D: guarda el producto con imageUrl
```

Detalle en [docs/architecture.md](docs/architecture.md) y decisiones en [docs/decisions/decisions.md](docs/decisions/decisions.md).

## Convenciones

Las de las clases del módulo:

| Qué | Cómo |
|---|---|
| Carpetas | Por capa: `components`, `pages`, `contexts`, `services`, `types`, `hooks`, `routes` |
| Contexto por dominio | `XContext.ts`, `XContext.types.ts`, `XProvider.tsx`, `useX.ts` (y `XReducer.ts`) |
| Tipos globales | `types/x.types.ts` |
| Servicios | `services/x.service.ts`; son lo único que habla con Firebase |
| Componentes | `ui` (estilos), `feedback` (estados), `commerce`, `layout`, `auth` |
| Acciones de reducer | `MAYÚSCULAS_CON_GUIONES` y `payload` |
| Nombres e idioma | Código en inglés; explicaciones y commits en español |

## Límites conocidos

- El pago es simulado. La orden y el descuento de stock se hacen desde el navegador en una transacción: un usuario con sesión podría alterarlos por fuera de la app. En un sistema real, una función del servidor crearía la orden y calcularía precios y stock.
- Cancelar una orden no repone el stock.
- S3 no revisa el contenido del archivo, solo el tipo declarado.
- Borrar un producto no borra su imagen; si falla el guardado después de subir, queda una imagen huérfana.

## Tests

`npm test` corre sin red: Firebase se mockea y MSW intercepta `/api/presign` y S3. `npm run test:coverage` da cerca de 90 % de líneas y 79 % de ramas.

## Producción

https://proyecto-m5-martin-blanco.vercel.app, publicado desde `main` con cada push. Verificación en [docs/production-checklist.md](docs/production-checklist.md).

## Bitácora de uso de IA

| Momento | Qué se pidió | Qué se decidió |
|---|---|---|
| Planificación | Especificaciones del proyecto en sprints y tickets | Trabajar ticket por ticket, con una rama por ticket |
| Validación técnica | Usar la versión más nueva de React | React 19, aclarado porque la consigna dice 18 |
| Seguridad | Cómo evitar que se altere el stock por fuera de la app | Transacción en el front y límite documentado |
| Debugging | El filtro por categoría fallaba en el navegador | Versionar el índice compuesto que faltaba |
| Code review | Alinear el proyecto a las clases | Seguir la estructura y los contratos del profesor |
| Testing | Probar el recorrido de compra | Mockear solo lo que sale a la red |

El detalle y lo aprendido en cada caso están en [docs/ai-notes.md](docs/ai-notes.md).
