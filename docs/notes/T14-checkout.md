# T14: checkout

## Qué se hizo y en qué orden
`orders.service` con transacción, `OrdersContext`, páginas de checkout y confirmación, reglas de `orders` y tests.

## Cómo lo explica el profe
Lectura 8. Minuto del video: _completar en el repaso_.

## Líneas clave del código
- `runTransaction`: o se crea la orden y baja el stock, o no pasa nada.
- Primero todas las lecturas y después las escrituras.
- El precio sale del producto leído en la transacción.
- `busyRef` frena el doble clic; el id se guarda para reintentar.

## Errores que aparecieron y cómo se resolvieron
Ninguno.

## Preguntas para repasar
1. ¿Qué pasa si dos personas compran la última unidad?
2. ¿Por qué el id se genera antes de escribir?
3. ¿Qué límite de seguridad tiene crear la orden desde el navegador? (ADR-009)
