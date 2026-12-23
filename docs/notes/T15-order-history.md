# T15: historial y detalle de órdenes

## Qué se hizo y en qué orden
Lista y detalle de órdenes propias, enlace en el header, índice compuesto y tests.

## Cómo lo explica el profe
Lectura 8. Minuto del video: _completar en el repaso_.

## Líneas clave del código
- `where("userId", "==", ...)` + `orderBy("createdAt", "desc")` necesita índice.
- Las reglas rechazan la consulta si no filtra por el propio usuario.
- El detalle usa los precios guardados en la orden.

## Errores que aparecieron y cómo se resolvieron
Ninguno.

## Preguntas para repasar
1. ¿Por qué las reglas no filtran resultados y hay que repetir el `where`?
2. ¿Qué pasa si alguien escribe la URL de una orden ajena?
3. ¿Por qué no se cargan las órdenes al abrir la app?
