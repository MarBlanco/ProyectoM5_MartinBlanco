# T10: cierre del catálogo

## Qué se hizo y en qué orden
Skeletons, reintentar, limpiar búsqueda, conservar la lista si falla "Cargar más", índice compuesto y tests de AC-12 a AC-17.

## Cómo lo explica el profe
Lectura 4. Minuto del video: _completar en el repaso_.

## Líneas clave del código
- `useDebounce(searchText, 400)`: la consulta sale cuando dejás de escribir.
- `error && products.length === 0`: la pantalla de error solo aparece si no hay nada para mostrar.
- `requestIdRef` descarta respuestas de búsquedas viejas.
- `startAfter(cursor)` + `limit`: pide la página siguiente.

## Errores que aparecieron y cómo se resolvieron
- El filtro por categoría fallaba: `where` + `orderBy` en campos distintos necesita un índice compuesto (`firestore.indexes.json`).
- Si fallaba "Cargar más" se perdía la lista.

## Preguntas para repasar
1. ¿Por qué el filtro por categoría pide un índice y la búsqueda sola no?
2. ¿Qué pasa si una respuesta vieja llega después de una nueva?
3. ¿Qué diferencia hay entre `loading` y `loadingMore`?
