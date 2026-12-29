<p align="center">
  <img src="docs/images/banner.jpg" alt="Patagonix Shop: e-commerce con panel de administración" width="100%">
</p>

<p align="center">
  <a href="https://github.com/MarBlanco/ProyectoM5_MartinBlanco/actions/workflows/ci.yml"><img src="https://github.com/MarBlanco/ProyectoM5_MartinBlanco/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white" alt="TypeScript 6">
  <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" alt="Vite 8">
  <img src="https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/Firebase-Auth%20%2B%20Firestore-FFCA28?logo=firebase&logoColor=black" alt="Firebase">
  <img src="https://img.shields.io/badge/AWS-S3-569A31" alt="AWS S3">
  <img src="https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white" alt="Vercel">
</p>

# Patagonix Shop

Tienda online desarrollada como **Proyecto Integrador del Módulo 5 (Frontend) de Henry**.

Un cliente del sector retail necesita vender por internet. Las personas navegan el catálogo, arman su carrito y compran. Quien administra la tienda gestiona los productos y sigue las órdenes desde un panel propio.

**Aplicación en producción:** [Ver Patagonix Shop](https://proyecto-m5-martin-blanco.vercel.app)

**Repositorio:** [GitHub - ProyectoM5_MartinBlanco](https://github.com/MarBlanco/ProyectoM5_MartinBlanco)

**Contenido:** [Capturas](#capturas) · [Funcionalidades](#funcionalidades) · [Tecnologías](#tecnologías-utilizadas) · [Organización](#cómo-está-organizado-el-proyecto) · [Datos y seguridad](#base-de-datos-y-seguridad) · [La compra](#cómo-funciona-una-compra) · [Imágenes en S3](#subida-de-imágenes-a-s3) · [Instalación](#instalación-y-ejecución-local) · [Pruebas](#pruebas-y-calidad) · [Uso de IA](#uso-de-inteligencia-artificial-durante-el-desarrollo)

---

## Capturas

Las capturas usan datos de prueba.

### La tienda

| Modo claro | Modo oscuro |
|---|---|
| ![Catálogo en modo claro](docs/images/catalogo-claro.jpg) | ![Catálogo en modo oscuro](docs/images/catalogo-oscuro.jpg) |
| **Detalle de producto** | **Carrito** |
| ![Detalle de un producto](docs/images/detalle.jpg) | ![Carrito con tres productos](docs/images/carrito.jpg) |
| **Confirmar compra** | **Mis órdenes** |
| ![Confirmación de la compra](docs/images/checkout.jpg) | ![Historial de órdenes](docs/images/ordenes.jpg) |

### Panel de administración

| Productos | Órdenes |
|---|---|
| ![Lista de productos del panel](docs/images/admin-productos.jpg) | ![Órdenes del panel con su estado](docs/images/admin-ordenes.jpg) |

### En el celular

<p align="center">
  <img src="docs/images/movil-catalogo.jpg" alt="Catálogo en un celular" width="260">
  &nbsp;&nbsp;
  <img src="docs/images/movil-detalle.jpg" alt="Detalle de producto en un celular, en modo oscuro" width="260">
</p>

---

## Funcionalidades

**Para quien compra**

- Registro e ingreso con email o con Google, y cierre de sesión.
- Catálogo con filtro por categoría, búsqueda, paginado y detalle de producto.
- Carrito que se conserva en el navegador y en la nube. Lo que se arma sin sesión pasa a la cuenta al ingresar.
- Favoritos.
- Compra con pago simulado, que controla y descuenta el stock.
- Historial de órdenes y detalle de cada una.
- Modo claro y oscuro, y diseño adaptable a celular y computadora.

**Para quien administra**

- Alta, edición y borrado de productos, con imagen.
- Órdenes en vivo, con filtro por estado y cambio de estado.

## Tecnologías utilizadas

| Área | Tecnología |
|---|---|
| Frontend | React 19, TypeScript 6 y Vite 8 |
| Navegación | React Router 7 |
| Estilos | Tailwind CSS 4 |
| Estado | Context API y `useReducer` |
| Autenticación | Firebase Authentication |
| Base de datos | Cloud Firestore |
| Imágenes | AWS S3 |
| Backend | Vercel Functions y Node.js 24 |
| Administración de Firebase | Firebase Admin |
| Pruebas | Vitest, React Testing Library y MSW |
| Calidad de código | ESLint y TypeScript |
| Integración y despliegue | GitHub Actions y Vercel |

La consigna menciona React 18. Se usa React 19 por ser la versión estable actual y la usada en clase (ver [ADR-001](docs/decisions/decisions.md)).

## Cómo está organizado el proyecto

Las carpetas se separan por capa: así se ve rápido quién hace qué y cada parte se puede cambiar sin romper las demás.

```text
├── api/
│   └── presign.ts          # Función de Vercel: autoriza la subida a S3
│
├── src/
│   ├── components/         # Componentes visuales: ui, feedback, commerce, layout, auth, admin
│   ├── config/             # Inicialización de Firebase
│   ├── contexts/           # Estado global: auth, products, cart, favorites, orders, theme
│   ├── hooks/              # Hooks generales
│   ├── pages/              # Una pantalla por ruta
│   ├── routes/             # Rutas y protección por rol
│   ├── services/           # La comunicación con Firebase y con la función
│   ├── types/              # Tipos de datos del negocio
│   ├── utils/              # Validaciones y formatos
│   └── test/               # Pruebas
│
├── scripts/seed.ts         # Carga de productos de ejemplo
├── firestore.rules         # Reglas de seguridad de la base de datos
├── firestore.indexes.json  # Índices de las consultas
└── vercel.json             # Rutas de la aplicación y región de la función
```

### Cómo funciona la aplicación

- **React** construye las pantallas.
- **Los contextos** guardan lo que comparten varias pantallas, sin pasar datos de componente en componente.
- **Los servicios** son la única puerta hacia Firebase.
- **Las rutas protegidas** controlan quién puede entrar a cada pantalla.
- **Vercel Functions** ejecuta en el servidor lo que necesita claves privadas.

```mermaid
flowchart LR
    UI[Pantallas y componentes] --> CTX[Contextos]
    CTX --> SRV[Servicios]
    UI --> SRV
    SRV --> AUTH[Firebase Auth]
    SRV --> DB[(Firestore)]
    SRV --> FN[Función /api/presign]
    SRV --> S3[(AWS S3)]
```

Algunas pantallas (detalle de producto y panel de productos) llaman a los servicios directamente, sin pasar por un contexto.

### Decisiones principales

**Context API + `useReducer`.** El estado compartido es chico, así que alcanza sin sumar Redux ni Zustand. El carrito usa `useReducer` porque tiene varias acciones con reglas (sumar, restar, quitar, vaciar, cargar) y no se puede superar el stock. Esas reglas quedan en una función pura que se prueba sin React.

**S3 para las imágenes.** Firestore guarda datos, no archivos: en cada producto solo queda la URL de la imagen.

Más detalle en [docs/architecture.md](docs/architecture.md) y [docs/decisions/decisions.md](docs/decisions/decisions.md).

<details>
<summary><strong>Convenciones del código (las de las clases del módulo)</strong></summary>

| Qué | Cómo |
|---|---|
| Carpetas | Por capa |
| Contexto por dominio | `XContext.ts`, `XContext.types.ts`, `XProvider.tsx`, `useX.ts` (y `XReducer.ts`) |
| Tipos globales | `types/x.types.ts` |
| Servicios | `services/x.service.ts` |
| Acciones de reducer | `MAYÚSCULAS_CON_GUIONES` y `payload` |
| Nombres e idioma | Código en inglés; explicaciones y commits en español |

</details>

## Base de datos y seguridad

| Colección | Qué guarda | Campos principales |
|---|---|---|
| `users/{uid}` | Perfil de cada persona | `uid`, `email`, `displayName`, `role`, `createdAt` |
| `products/{id}` | Catálogo | `name`, `nameLower`, `description`, `price`, `stock`, `category`, `categoryId`, `imageUrl` |
| `carts/{uid}` | Carrito | `items` (producto y cantidad), `updatedAt` |
| `orders/{id}` | Compras | `userId`, `items`, `total`, `status`, `createdAt`, `updatedAt` |

El carrito guarda solo producto y cantidad: el precio y el stock se leen siempre de la base.

### Protección de los datos

Ocultar un botón no protege nada. Las reglas de [firestore.rules](firestore.rules) se aplican en el servidor de Firebase:

- Toda persona nueva nace como `customer` y no puede cambiarse el rol.
- Cada cliente ve solo su perfil, su carrito y sus órdenes. El admin puede ver todas las órdenes.
- El catálogo es público; solo un admin crea, edita o borra productos.
- Al comprar, una persona con sesión solo puede **bajar** el stock.
- Las órdenes nacen en `pending`, no se borran y solo un admin les cambia el estado.
- Lo que no está permitido de forma explícita queda denegado.

```mermaid
stateDiagram-v2
    direction LR
    [*] --> pending
    pending --> processing
    pending --> cancelled
    processing --> completed
    processing --> cancelled
```

## Cómo funciona una compra

```mermaid
sequenceDiagram
    participant C as Cliente
    participant A as App
    participant D as Firestore
    C->>A: Confirmar compra
    A->>D: Inicia una transacción
    A->>D: Lee la orden y cada producto
    alt Hay stock
        A->>D: Descuenta stock y crea la orden
        A-->>C: Compra confirmada y carrito vacío
    else Falta stock
        A-->>C: Aviso con el producto, el carrito se conserva
    end
```

- La transacción hace todo junto o no hace nada: dos personas no pueden comprar la última unidad.
- El nombre y el precio salen de la base en ese momento, no del carrito.
- Un doble clic o un reintento no crean dos órdenes: se reutiliza el mismo identificador.

## Subida de imágenes a S3

Las claves de AWS no pueden estar en el navegador. La función `/api/presign` entrega una URL temporal y el archivo va directo del navegador a S3.

```mermaid
sequenceDiagram
    participant A as Admin
    participant F as /api/presign
    participant S as S3
    participant D as Firestore
    A->>F: Nombre, tipo, tamaño y token de sesión
    F->>F: Verifica sesión, rol, tipo y tamaño
    F-->>A: URL firmada (10 minutos)
    A->>S: Sube el archivo
    A->>D: Guarda el producto con la URL
```

Se aceptan JPG, PNG y WebP de hasta 5 MB.

| Código | Significado |
|---|---|
| `200` | URL firmada creada. |
| `400` | Faltan datos, el tipo no está permitido o supera los 5 MB. |
| `401` | Falta la sesión o no es válida. |
| `403` | La persona no es admin. |
| `405` | Método distinto de `POST`. |
| `500` | Error interno o falta una configuración del servidor. |

---

## Instalación y ejecución local

Requisitos: Node.js 24, npm y un proyecto de Firebase.

<details>
<summary><strong>Ver los pasos</strong></summary>

1. Clonar e instalar:

```bash
git clone https://github.com/MarBlanco/ProyectoM5_MartinBlanco.git
cd ProyectoM5_MartinBlanco
npm ci
```

2. En la consola de Firebase: crear el proyecto, registrar una app web, activar en Authentication los métodos «Correo y contraseña» y «Google», y crear la base de Firestore.
3. Copiar `.env.example` como `.env.local` y completar las variables de Firebase.

```powershell
Copy-Item .env.example .env.local
```

4. Publicar las reglas y los índices:

```bash
npx firebase-tools deploy --only firestore --project ID_DEL_PROYECTO
```

5. Iniciar la aplicación:

```bash
npm run dev
```

6. Para tener un administrador: registrarse en la app y cambiar `role` a `admin` en el documento `users/{uid}` desde la consola.

`npm run dev` no ejecuta la carpeta `api/`. Para probar la subida de imágenes en local se usa `npx vercel dev`. Los pasos de S3 e IAM están en [docs/aws-setup.md](docs/aws-setup.md).

Para cargar productos de ejemplo: `npm run seed`, con `FIREBASE_SERVICE_ACCOUNT` (el JSON de la cuenta de servicio) o `GOOGLE_APPLICATION_CREDENTIALS` (ruta a ese JSON, guardado fuera del repositorio).

</details>

## Variables de entorno

<details>
<summary><strong>Ver las variables</strong></summary>

Las que empiezan con `VITE_` llegan al navegador y son la configuración pública de Firebase.

| Variable | Descripción |
|---|---|
| `VITE_FIREBASE_API_KEY` | API Key de la app web. |
| `VITE_FIREBASE_AUTH_DOMAIN` | Dominio de autenticación. |
| `VITE_FIREBASE_PROJECT_ID` | Identificador del proyecto. |
| `VITE_FIREBASE_STORAGE_BUCKET` | Bucket de Firebase. |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Identificador del remitente. |
| `VITE_FIREBASE_APP_ID` | Identificador de la app. |

Las del servidor son privadas, se cargan en Vercel y no llevan el prefijo `VITE_`.

| Variable | Descripción |
|---|---|
| `AWS_ACCESS_KEY_ID` | Credencial de AWS. |
| `AWS_SECRET_ACCESS_KEY` | Clave secreta de AWS. |
| `AWS_REGION` | Región del bucket (en Vercel la define la región de la función). |
| `S3_BUCKET` | Nombre del bucket. |
| `FIREBASE_SERVICE_ACCOUNT` | JSON de la cuenta de servicio de Firebase. |

El archivo `.env.local` no se sube al repositorio. `.env.example` sirve de referencia y no contiene valores reales.

</details>

## Scripts disponibles

| Comando | Función |
|---|---|
| `npm run dev` | Servidor de desarrollo. |
| `npm run build` | Chequea los tipos y genera la versión de producción. |
| `npm run preview` | Muestra la versión compilada. |
| `npm run lint` | Analiza el código con ESLint. |
| `npm test` | Ejecuta las pruebas. |
| `npm run test:watch` | Pruebas en modo observación. |
| `npm run test:coverage` | Pruebas con medición de cobertura. |
| `npm run seed` | Carga productos de ejemplo. |

## Pruebas y calidad

Hay **103 pruebas en 23 archivos**. Corren sin red: Firebase se simula con *mocks* y MSW intercepta `/api/presign` y S3. La cobertura es de 89,9 % de líneas y 78,4 % de ramas.

GitHub Actions ejecuta lint, pruebas con cobertura y build en cada push.

<details>
<summary><strong>Qué verifica cada archivo</strong></summary>

| Archivo | Qué se verifica |
|---|---|
| `auth.context.test.tsx` | Sesión, rol y registro. |
| `auth.pages.test.tsx` | Validaciones y errores de las pantallas de ingreso. |
| `auth.service.test.ts` | Creación del perfil como `customer`. |
| `routes.test.tsx` | Rutas públicas, privadas, de admin y página 404. |
| `catalog.test.tsx` | Carga, filtro, búsqueda, paginado y reintento. |
| `products.service.test.ts` | Consultas y guardado de productos. |
| `productDetail.test.tsx` | Detalle, stock y producto inexistente. |
| `ProductCard.test.tsx` | Confirmación al agregar, favoritos y stock. |
| `CartReducer.test.ts` | Reglas del carrito. |
| `cart.test.tsx` | Persistencia, unión de carritos y fallos de la nube. |
| `useCart.test.tsx` | Totales y actualización de precio y stock. |
| `favorites.test.tsx` | Reducer, pantalla y cierre de sesión. |
| `checkout.test.tsx` | Compra, doble clic, reintento y falta de stock. |
| `orders.service.test.ts` | Transacción, precios y stock. |
| `orders.test.tsx` | Historial y detalle de órdenes. |
| `purchaseFlow.test.tsx` | Recorrido completo, del catálogo a la orden. |
| `adminProductList.test.tsx` | Lista y borrado de productos. |
| `adminProductForm.test.tsx` | Alta, edición y subida de imagen. |
| `adminOrderList.test.tsx` | Órdenes en vivo y cambios de estado. |
| `presign.test.ts` | Validaciones de la función de subida. |
| `upload.service.test.ts` | Subida a S3 y sus errores. |
| `modal.test.tsx` | Accesibilidad del modal. |
| `theme.test.tsx` | Modo claro y oscuro. |

</details>

Las pruebas automáticas no reemplazan la verificación con los servicios reales, que está en [docs/production-checklist.md](docs/production-checklist.md).

## Despliegue en Vercel

Se publica desde `main` con cada push. Para configurarlo desde cero:

1. Importar el repositorio en Vercel.
2. Cargar las variables del frontend y del servidor.
3. Agregar el dominio de producción en los dominios autorizados de Firebase Authentication y en el CORS del bucket.
4. Publicar las reglas y los índices de Firestore.

## Seguridad y dependencias

- Los archivos con credenciales están fuera del control de versiones.
- Las claves de AWS y de Firebase Admin viven solo en el servidor.
- La función de subida verifica la sesión y el rol antes de firmar.
- React escapa el texto que escriben las personas.

### Estado de `npm audit`

Al 29/12/2026, `npm audit` informa **14 paquetes afectados (5 altos y 9 moderados)**. En producción (`npm audit --omit=dev`) quedan **7, todos moderados**.

| Origen | Severidad | Ámbito | Riesgo en esta app |
|---|---|---|---|
| `firebase-admin` arrastra una versión de `uuid` con una falla | Moderada | Producción (función de subida) | Bajo: la falla aparece al pasar un buffer propio a `uuid`, y el código de la app no lo llama. |
| `@vercel/node` arrastra `undici`, `path-to-regexp`, `ajv` y `tar` | Alta y moderada | Solo desarrollo | Bajo: del paquete se usan únicamente los tipos de TypeScript. |

Las actualizaciones todavía no se aplicaron.

## Límites conocidos

- El pago es simulado. La orden y el descuento de stock se hacen desde el navegador en una transacción, así que una persona con sesión podría alterarlos por fuera de la app. En un sistema real, una función del servidor crearía la orden y calcularía precios y stock.
- Cancelar una orden no repone el stock.
- Los favoritos no se guardan: se pierden al recargar o cerrar sesión.
- S3 revisa el tipo declarado, no el contenido del archivo.
- Borrar un producto no borra su imagen, y si falla el guardado después de subirla queda una imagen huérfana.

## Uso de inteligencia artificial durante el desarrollo

Usé **Claude Code** como apoyo para planificar, escribir código, probar y documentar.

El trabajo se organizó en especificaciones, sprints y tickets (ver [docs/sprints.md](docs/sprints.md)). Yo definí el rumbo y las prioridades, por ejemplo que lo visto en clase pesara más que la consigna cuando no coincidían.

| Momento | Qué se pidió | Qué se decidió |
|---|---|---|
| Planificación | Especificaciones en sprints y tickets | Trabajar ticket por ticket, con una rama por ticket |
| Validación técnica | Usar la versión más nueva de React | React 19, aclarando que la consigna dice 18 |
| Seguridad | Cómo evitar que se altere el stock por fuera de la app | Transacción en el front y límite documentado |
| Debugging | El filtro por categoría fallaba en el navegador | Versionar el índice compuesto que faltaba |
| Code review | Alinear el proyecto a las clases | Seguir la estructura y los contratos del profe |
| Testing | Probar el recorrido de compra | Simular solo lo que sale a la red |

El detalle está en [docs/ai-notes.md](docs/ai-notes.md).

## Créditos

Las fotos del catálogo son de licencia libre, con autor y licencia en [assets/imagenes/CREDITOS.md](assets/imagenes/CREDITOS.md).

---

**Proyecto Integrador — Módulo 5**

**Henry | Desarrollo Full Stack**

**Autor:** Martín Blanco
