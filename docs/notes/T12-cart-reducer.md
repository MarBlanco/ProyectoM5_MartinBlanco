# T12: reducer del carrito

## Qué se hizo y en qué orden
`cartReducer` puro, `CartContext`/`CartProvider`/`useCart` en archivos separados, límite por stock y tests.

## Cómo lo explica el profe
Lectura 5. Minuto del video: _completar en el repaso_.

## Líneas clave del código
- El reducer devuelve un array nuevo; si nada cambia, devuelve el mismo.
- `Math.min(cantidad, stock)` impide pasar el stock.
- `useCart` falla si se usa fuera del provider.

## Errores que aparecieron y cómo se resolvieron
Ninguno.

## Preguntas para repasar
1. ¿Por qué un reducer y no varios `useState`?
2. ¿Qué significa que el reducer sea puro?
3. ¿El límite de stock del carrito alcanza? (No: la transacción del checkout lo vuelve a validar.)
