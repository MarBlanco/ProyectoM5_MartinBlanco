# E-commerce Patagonix Tech: especificación

**Estado:** borrador · **Fecha:** 2026-12-23

Fuentes: `ENTREGA FINAL` (EF), `consigna` (CO), rúbrica (RU), lecturas y homeworks L1 a L9, y los videos de clase ([informe](../henry/_procesado/informe_videos.md), local). Si se contradicen las clases en vivo y lo escrito, mandan las clases (decidido el 2026-12-27).

## Problema y éxito

Un cliente minorista necesita vender online. Hay dos tipos de usuario: el cliente que compra y el administrador que gestiona catálogo y órdenes.

**Éxito:** en la URL pública, un cliente completa una compra y un administrador crea un producto con imagen y cambia el estado de esa orden, sin errores. Además, el autor puede explicar cada decisión en la defensa oral.

## Usuarios

| Rol | Puede |
|---|---|
| Visitante | Ver catálogo y detalle, armar carrito, registrarse e ingresar |
| Customer | Todo lo anterior, ver carrito, comprar, ver sus órdenes |
| Admin | Gestionar productos e imágenes, ver todas las órdenes y cambiar su estado |

## Alcance

Entra: autenticación con roles, catálogo, carrito, checkout simulado, órdenes, panel admin, upload a S3, tests, deploy, README y bitácora de IA, la paginación como extra y la página 404.

No entra: pago real, envíos, facturación, recuperación de contraseña, gestión de usuarios desde la UI, reserva de stock, descuento de stock en servidor, devolver stock al cancelar, soft delete, custom claims, reviews. El dashboard de analytics queda como segundo extra opcional.

## Requisitos y criterios de aceptación

### RF-01 Registro y sesión (EF, RU, L6)
- AC-1 Dado un visitante, cuando se registra con nombre, email y contraseña, entonces queda autenticado y existe `users/{uid}` con `role: customer`.
- AC-2 Cuando las contraseñas no coinciden, se muestra el error sin llamar a Firebase.
- AC-3 Cuando ingresa con Google por primera vez, se crea su documento; las siguientes veces no se sobrescribe.
- AC-4 Cuando recarga la página con sesión activa, sigue autenticado y no ve parpadear el login.
- AC-5 Cuando Firebase devuelve un error, ve un mensaje en español y nunca el código técnico.
- AC-6 Cuando cierra sesión, desaparecen sus datos de la pantalla (carrito y órdenes).

### RF-02 Roles y rutas protegidas (EF, CO, L6)
- AC-7 Un visitante que entra a `/cart`, `/checkout` u `/orders` es enviado a `/signin`.
- AC-8 Un customer que entra a `/admin` es enviado a `/`.
- AC-9 Mientras el rol se está cargando, no hay redirección.
- AC-10 Un usuario autenticado sin documento o sin rol válido no obtiene permisos.
- AC-11 El header muestra ingresar o salir según la sesión, y el acceso al panel solo a un admin.
- AC-49 Una ruta inexistente muestra la página 404 con enlace al inicio.

### RF-03 Catálogo (EF, L3, L4)
- AC-12 La lista se lee de Firestore, con skeletons mientras carga.
- AC-13 Se puede filtrar por categoría, desde el catálogo o desde el menú «Categorías» del header. Entrar en `/` muestra el catálogo.
- AC-14 La búsqueda por nombre usa debounce de 400 ms y desde 2 caracteres.
- AC-15 "Anterior" y "Siguiente" cambian de página con cursores; se puede elegir el tamaño (extra: paginación con `limit` y `startAfter`).
- AC-16 Sin resultados se muestra un mensaje con la opción de limpiar la búsqueda.
- AC-17 Si falla la consulta se muestra el error con "Intentar nuevamente".

### RF-04 Detalle de producto (EF, CO)
- AC-18 `/products/:id` muestra imagen, nombre, descripción, precio y stock, y permite agregar al carrito.
- AC-19 Un id inexistente muestra "Producto no encontrado" con enlace al catálogo.

### RF-05 Carrito (EF, L5)
- AC-20 Agregar un producto repetido aumenta la cantidad.
- AC-21 Cambiar cantidad recalcula el total; cantidad 0 elimina el ítem.
- AC-22 No se puede superar el stock.
- AC-23 El carrito sobrevive a una recarga.
- AC-24 El carrito de un customer se guarda en la nube y aparece en otro dispositivo.
- AC-25 El header muestra la cantidad de unidades.
- AC-26 El carrito vacío muestra un mensaje con enlace al catálogo.

### RF-11 Favoritos (V5)
- AC-52 Desde la tarjeta se agrega o quita un favorito; el header muestra cuántos hay.
- AC-53 `/favorites` los lista, permite vaciarlos y muestra un mensaje si no hay.
- AC-54 Se guardan en memoria con Context y `useReducer`, y se vacían al cerrar sesión.

- AC-55 Al entrar al carrito o a favoritos se vuelven a leer precio y stock; lo que ya no existe se quita.

- AC-56 El header cambia entre modo claro y oscuro (ThemeContext); la elección se guarda y, si no hay, se usa la del sistema.

### RF-06 Checkout (EF, L8)
- AC-27 Antes de confirmar se ven ítems, cantidades, precios y total; el pago es simulado.
- AC-28 Al confirmar se crea una orden `pending` con copia de nombre y precio de cada ítem y fecha del servidor.
- AC-29 Un doble clic crea una sola orden.
- AC-30 Si falla, el carrito no se vacía y se puede reintentar sin duplicar.
- AC-31 Si sale bien, se vacía el carrito y se muestra la confirmación con el número de orden.
- AC-50 La orden y el descuento de stock se hacen en una sola transacción: si no hay stock suficiente no se crea nada y se informa qué producto falta.
- AC-51 El precio y el total de la orden salen del producto leído en la transacción, no del carrito.

### RF-07 Órdenes del cliente (EF, L8)
- AC-32 `/orders` lista solo las órdenes propias, de la más nueva a la más antigua.
- AC-33 El detalle muestra los precios del momento de la compra.
- AC-34 Sin órdenes se muestra un mensaje con enlace al catálogo.
- AC-35 Nadie puede leer una orden ajena escribiendo la URL.

### RF-08 Admin: productos (EF, L7)
- AC-36 El panel tiene un layout distinto al de la tienda.
- AC-37 La tabla muestra imagen, nombre, precio, stock y acciones.
- AC-38 Crear y editar validan: nombre obligatorio, precio mayor a 0, stock no negativo, categoría obligatoria.
- AC-39 Eliminar pide confirmación y muestra el estado solo en esa fila.
- AC-40 Editar sin elegir imagen nueva conserva la anterior.
- AC-41 Un error de permisos se explica y el formulario no pierde lo escrito.

### RF-09 Imágenes en S3 (EF, L7, L9)
- AC-42 El navegador pide una presigned URL a `/api/presign` y sube el archivo directo a S3.
- AC-43 La función rechaza a quien no es admin, los tipos que no sean JPG, PNG o WebP y los archivos de más de 5 MB.
- AC-44 Las claves de AWS no aparecen en el bundle ni en la red.
- AC-45 Si el upload falla se informa y no se guarda el producto a medias.

### RF-10 Admin: órdenes (EF, L8)
- AC-46 El admin ve todas las órdenes y puede filtrarlas por estado.
- AC-47 La lista se actualiza en vivo (`onSnapshot`).
- AC-48 Solo se permiten las transiciones `pending` → `processing` o `cancelled`, y `processing` → `completed` o `cancelled`.

## Requisitos no funcionales

| ID | Requisito | Cómo se comprueba |
|---|---|---|
| RNF-01 | TypeScript estricto, sin `any` | lint y build |
| RNF-02 | Mobile-first, usable desde 360 px | revisión en 360, 768 y 1280 px |
| RNF-03 | Formularios con label, foco visible y errores anunciados | revisión manual |
| RNF-04 | Secretos fuera del repo y del bundle; `.env.example` sin valores | búsqueda en `dist/` y en git |
| RNF-05 | Reglas de Firestore versionadas que validan rol y dueño | pruebas con usuario no admin |
| RNF-06 | Tests sin red real: Firebase y AWS simulados | `npm test` sin conexión |
| RNF-07 | Build de producción sin avisos de tamaño (división por rutas) | `npm run build` |
| RNF-08 | README profesional y bitácora de IA con 5 entradas o más | revisión |
| RNF-09 | Cobertura de tests de alrededor de 80 % | `npm run test:coverage` |
| RNF-10 | React 19 y Node 24 | `package.json` y CI |

## Datos e integraciones

Colecciones `users`, `products`, `carts`, `orders` (detalle en [architecture.md](architecture.md)). Externos: Firebase Auth, Firestore, AWS S3, Vercel Functions.

## Riesgos, supuestos y preguntas

**Riesgos**
- La clave privada de Firebase Admin quedó expuesta en una sesión y debe rotarse (T01).
- S3 e IAM requieren cuenta de AWS; conviene crearla temprano.
- La orden se crea desde el navegador: un usuario malicioso podría alterarla por fuera de la app. Límite aceptado y documentado (ADR-009).
- La consigna pide React 18 y se usa 19 (ADR-001).
- Plazo corto: la entrega sería el 4/1/2027.

**Supuestos**
- `/cart` es privada, como en L6. Un visitante puede agregar productos y al ingresar los conserva.
- `/api/presign` verifica el token y el rol. Va más allá del texto de las lecturas: sin eso cualquiera podría subir archivos.

**Preguntas abiertas**
1. Confirmar en Henry la fecha de entrega (4/1/2027) y la de defensa (6 al 8/1).
2. ¿Ya tenés cuenta de AWS?
3. ¿Ya rotaste la clave de Firebase Admin?

## Plan de entrega

Ver [sprints.md](sprints.md) y [traceability.md](traceability.md).
