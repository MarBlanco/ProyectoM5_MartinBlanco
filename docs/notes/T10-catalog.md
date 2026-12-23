# T10: cierre del catálogo

## Qué se hizo y en qué orden
Skeletons, reintentar, limpiar filtros, paginado Anterior/Siguiente, índice compuesto y tests de AC-12 a AC-17. `ProductToolbar` captura eventos, `ProductList` muestra y el provider decide.

## Cómo lo explica el profe
Lectura 4. Video 4: servicio (m42), provider (m66), toolbar (m93), debounce (m102).

## Líneas clave del código
- `useDebounce(searchText, 400)` vive en el provider.
- `limit(pageSize + 1)`: el producto de más dice si hay página siguiente.
- `pageCursors` guarda el último documento de cada página para poder volver.
- `cancelled` en la limpieza del efecto descarta respuestas viejas.

## Errores que aparecieron y cómo se resolvieron
- El filtro por categoría fallaba: `where` + `orderBy` en campos distintos necesita un índice compuesto (`firestore.indexes.json`).

## Preguntas para repasar
1. ¿Por qué el filtro por categoría pide un índice y la búsqueda sola no?
2. ¿Qué pasa si una respuesta vieja llega después de una nueva?
3. ¿Por qué se guardan los cursores de todas las páginas?
