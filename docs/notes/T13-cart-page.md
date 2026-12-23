# T13: página del carrito y persistencia

## Qué se hizo y en qué orden
Página del carrito, número en el header, guardado en `localStorage` y en `carts/{uid}`, reglas y tests. "Vaciar carrito" pasó del catálogo a la página del carrito.

## Cómo lo explica el profe
Lectura 5. Minuto del video: _completar en el repaso_.

## Líneas clave del código
- El ítem es `{ product, quantity }`; en la nube se guardan solo `productId` y cantidad (video 6).
- `ready` evita guardar un carrito vacío antes de terminar de cargar.
- `cloud: false` evita pisar la nube si la lectura falló.
- Al ingresar, el carrito de visitante se une al del usuario (queda la cantidad mayor).

## Errores que aparecieron y cómo se resolvieron
Ninguno.

## Preguntas para repasar
1. ¿Por qué `localStorage` y además Firestore?
2. ¿Qué pasaría si se guardara antes de terminar de cargar?
3. ¿Por qué no se guarda el precio en el carrito?
