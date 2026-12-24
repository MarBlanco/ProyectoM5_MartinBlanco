# Arquitectura

## Capas

```
pages / components  →  contexts (useX)  →  services  →  Firebase / api / S3
```

La UI no llama a Firebase directo: siempre pasa por `services`.

```
api/presign.ts            Vercel Function (única que usa claves de AWS)
vercel.json               rewrite de todas las rutas a index.html
src/
  components/{ui,feedback,commerce,auth,admin,layout}
  pages/{,admin}
  routes/                 AppRoutes, ProtectedUserRoute, ProtectedAdminRoute
  contexts/{auth,products,cart,orders}/
                          XContext.ts, XContext.types.ts, XProvider.tsx, useX.ts
                          cart además: CartReducer.ts
  contexts/AppProviders.tsx
  hooks/                  useDebounce
  services/               auth, products, cart, orders, upload (*.service.ts)
  config/firebase.ts
  types/                  product, cartItem, order, auth (*.types.ts)
  utils/                  mensajes de error, formato, carrito guardado
  test/                   setup, smoke, fixtures, renderWithProviders
firestore.rules
firestore.indexes.json
```

## Estado

| Estado | Dónde | Por qué |
|---|---|---|
| Sesión y rol | `AuthContext` | La fuente es Firebase (`onAuthStateChanged`); `loading` empieza en `true` |
| Carrito | `CartContext` + `useReducer` (`CartState`, `CartAction`) | Varias acciones sobre la misma estructura; reducer puro y testeable |
| Catálogo | `ProductsContext` | Lista, cursores por página, filtros y debounce |
| Órdenes | `OrdersContext` + `useState`, `useCallback`, `useMemo` | No precarga: depende del rol y de qué se pide |
| Formularios | Estado local | No lo necesita nadie más |

Orden de providers: `BrowserRouter > Auth > Products > Cart > Orders`. Al cerrar sesión se limpian carrito y órdenes.

## Rutas

| Ruta | Acceso |
|---|---|
| `/`, `/products`, `/products/:id`, `/signin`, `/signup`, `*` (404) | Pública |
| `/cart`, `/checkout`, `/checkout/success/:orderId`, `/orders`, `/orders/:orderId` | `ProtectedUserRoute` |
| `/admin/products`, `/admin/products/new`, `/admin/products/:id/edit`, `/admin/orders` | `ProtectedAdminRoute` con `AdminLayout`; `/admin` redirige a `products` |

Las páginas se cargan bajo demanda (`lazy` + `Suspense` en los layouts). Los guards miran `loading`, después `user`, después `role`. `/playground` se conserva solo en desarrollo.

## Modelo de datos

```ts
users/{uid}    { uid, email, displayName, role: 'customer' | 'admin', createdAt }
products/{id}  { name, nameLower, description, price, stock, category, categoryId,
                 rating, imageUrl, createdAt, updatedAt }
carts/{uid}    { items: [{ productId, quantity }], updatedAt }
orders/{id}    { userId, items: [{ productId, name, price, imageUrl, categoryId, quantity }],
                 total, status: 'pending' | 'processing' | 'completed' | 'cancelled',
                 createdAt, updatedAt }
```

## Reglas de Firestore

| Colección | Leer | Escribir |
|---|---|---|
| `users` | El dueño | Crear el propio con `role == 'customer'`; nadie cambia `role` |
| `products` | Todos | Admin todo; un usuario con sesión solo puede bajar `stock` (nunca menor a 0) |
| `carts` | El dueño | El dueño |
| `orders` | El dueño o admin (`get` de un id que no existe, con sesión) | Crear propia en `pending`; el admin cambia solo `status` y `updatedAt` con transiciones válidas; no se borra |

El primer admin se asigna a mano desde la consola de Firebase.

El ejemplo de L7 bloquea toda escritura en `users`, lo que rompería el registro. Por eso se permite crear el propio documento.

## Índices compuestos

`products (categoryId, nameLower)`, `orders (userId, createdAt desc)`, `orders (status, createdAt desc)`.

## Upload de imágenes

1. El admin elige el archivo.
2. `upload.service` envía a `/api/presign` (`POST`) el nombre, tipo, tamaño y su ID token.
3. La función verifica token y rol, valida tipo (JPG, PNG, WebP) y tamaño (5 MB), limpia el nombre y firma una URL de 10 minutos, con clave `products/{uuid}-{nombre}`.
4. El navegador hace `PUT` directo a S3.
5. Solo si S3 responde bien se guarda `imageUrl` en Firestore.

En local se usa `vercel dev` (puerto 3000; en Windows requiere el modo de desarrollador). El bucket necesita CORS para `localhost:3000` y el dominio de Vercel, lectura pública de `products/` y un usuario IAM con permiso de `PutObject` sobre ese prefijo. Si el guardado en Firestore falla queda una imagen huérfana; se documenta y no se hace rollback.

## Variables de entorno

| Variable | Dónde | Secreta |
|---|---|---|
| `VITE_FIREBASE_*` | Front | No, es configuración pública |
| `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`, `S3_BUCKET` | Function | Sí |
| `FIREBASE_SERVICE_ACCOUNT` | Function | Sí |

## Checkout

`orders.service` genera el id de la orden y usa `runTransaction`: lee la orden (si ya existe, termina), lee los productos, valida stock, descuenta y escribe la orden con precios de esa lectura. Todas las lecturas van antes de las escrituras.

## Tests y CI

- Alias `@` a `src`; Vitest con `jsdom` y `src/test/setup.ts`.
- `renderWithProviders`, fixtures tipados, MSW para `/api/presign` y el `PUT` a S3, `vi.mock` para Firebase.
- Scripts: `test`, `test:watch`, `test:coverage`.
- GitHub Actions con Node 24: `npm ci`, lint, test, coverage, build.

## Convenciones del profe que se respetan

Componentes chicos y tipados; props con uniones en vez de muchos booleanos; hooks con guard ("debe usarse dentro de…"); reducers puros; estados explícitos de carga, vacío y error; `getDocs` por defecto y `onSnapshot` solo en vistas en vivo; `serverTimestamp()`; tests por comportamiento, no por implementación.
