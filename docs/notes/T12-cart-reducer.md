# T12: reducer del carrito

## Qué se hizo y en qué orden
`cartReducer` puro, `CartContext`/`CartProvider`/`useCart` en archivos separados, límite por stock y tests.

## Cómo lo explica el profe
Lectura 5. Video 5: tipos (m15), reducer (m24), función pura (m51).

## Líneas clave del código
- `ADD_ITEM_TO_CART`, `DECREMENT_QUANTITY`, `REMOVE_ITEM_FROM_CART`, `CLEAR_CART`; `default` devuelve el estado.
- El reducer devuelve un estado nuevo con `...state`.
- No deja pasar el stock (la consigna lo pide; en clase no se controla).
- `useCart` falla si se usa fuera del provider.

## Errores que aparecieron y cómo se resolvieron
Ninguno.

## Preguntas para repasar
1. ¿Por qué un reducer y no varios `useState`?
2. ¿Qué significa que el reducer sea puro?
3. ¿El límite de stock del carrito alcanza? (No: la transacción del checkout lo vuelve a validar.)
