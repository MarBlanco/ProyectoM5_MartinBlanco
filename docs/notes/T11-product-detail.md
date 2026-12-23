# T11: detalle de producto

## Qué se hizo y en qué orden
`getProduct` en el servicio, página de detalle, ruta `/products/:productId`, enlace desde la tarjeta y tests de AC-18 y AC-19.

## Cómo lo explica el profe
Lecturas 3 y 4. Minuto del video: _completar en el repaso_.

## Líneas clave del código
- `useParams()` lee el id de la URL.
- `getDoc` + `snapshot.exists()`: si no existe, el servicio devuelve `null`.
- `active = false` en la limpieza del efecto ignora respuestas viejas.
- `requestId` compara lo cargado con lo pedido: si no coinciden, se está cargando.

## Errores que aparecieron y cómo se resolvieron
Ninguno en la app.

## Preguntas para repasar
1. ¿Qué diferencia hay entre `getDoc` y `getDocs`?
2. ¿Por qué "no existe" y "falló la carga" se muestran distinto?
3. ¿Para qué sirve la función de limpieza de `useEffect`?
