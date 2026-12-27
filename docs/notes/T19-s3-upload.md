# T19: subida de imágenes a S3

## Qué se hizo y en qué orden
`api/presign.ts`, `upload.service`, validación de la imagen, campo de archivo con vista previa en el formulario y tests (con MSW).

## Cómo lo explica el profe
Lectura 9. Video 7: flujo de URL firmada (m9), `api/presign.ts` (m30), servicio y CRUD (m48). Video 9: MSW.

## Líneas clave del código
- El navegador pide la URL a `/api/presign` y sube el archivo directo a S3: las claves de AWS no llegan al front.
- La función verifica el ID token de Firebase y el rol admin (el profe no lo hace).
- `ContentType` y `ContentLength` quedan firmados: S3 rechaza un archivo de otro tipo o tamaño declarado.
- `requestChecksumCalculation: "WHEN_REQUIRED"`: sin eso el SDK firma el checksum de un cuerpo vacío y la subida falla.
- Si la subida falla, el producto no se guarda.

## Errores que aparecieron y cómo se resolvieron
El test de la función corre en entorno node y `setup.ts` usaba `localStorage`: ahora lo limpia solo si existe.

En producción la función firmaba la URL, pero S3 respondía `403 SignatureDoesNotMatch`: el secreto cargado en Vercel no correspondía a la access key. Se creó un par nuevo y se cargaron los dos valores juntos.

## Límites conocidos
- S3 no revisa el contenido: se valida el tipo declarado.
- Si falla el guardado en Firestore después de subir, queda una imagen huérfana.
- Borrar un producto no borra su imagen.

## Preguntas para repasar
1. ¿Qué es una URL firmada y por qué vence?
2. ¿Por qué la validación del navegador no alcanza?
