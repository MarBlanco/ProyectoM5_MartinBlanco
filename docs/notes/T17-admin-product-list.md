# T17: tabla de productos y borrado

## Qué se hizo y en qué orden
`deleteProduct` en el servicio, `AdminProductList` (contenedor), `AdminProductCard` (fila) y tests.

## Cómo lo explica el profe
Lectura 7. Video 7: tabla de productos (m78).

## Líneas clave del código
- Reutiliza `useProducts` y `ProductToolbar` de la tienda.
- `deletingId` marca solo la fila que se está borrando.
- `retryProducts()` vuelve a consultar después de borrar.

## Errores que aparecieron y cómo se resolvieron
Ninguno.

## Preguntas para repasar
1. ¿Qué diferencia hay entre `AdminProductList` y `AdminProductCard`?
2. ¿Qué impide que un customer borre un producto? (Las reglas, no el botón oculto.)
