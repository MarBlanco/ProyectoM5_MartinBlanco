# T23: preparación del deploy

## Qué se hizo y en qué orden
`vercel.json`, carga de rutas bajo demanda, librerías en archivos separados, versión de Node y checklist. El deploy se hizo después: la URL está en el README.

## Cómo lo explica el profe
Lectura 9. Video 9: `vercel.json`, variables y prueba en ventana privada.

## Líneas clave del código
- El rewrite manda cualquier ruta a `index.html` para que React Router la resuelva.
- `lazy` y `Suspense`: cada página se descarga al visitarla.
- `codeSplitting.groups` separa Firebase y React.

## Errores que aparecieron y cómo se resolvieron
Con rutas bajo demanda un test de rutas miraba la pantalla antes de tiempo: ahora espera el contenido.

## Preguntas para repasar
1. ¿Por qué sin `vercel.json` falla recargar `/products`?
2. ¿Qué gana el usuario con la división por rutas?

## Problema en el primer deploy

`/api/presign` respondía 500 con `ERR_REQUIRE_ESM`. `firebase-admin` 14 trae `jose` 6, que es solo ESM, y la función de Vercel lo carga con `require`. Se volvió a `firebase-admin` 13, que usa `jose` 4. Localmente no se veía: los tests y el build no ejecutan la función en el entorno de Vercel.
