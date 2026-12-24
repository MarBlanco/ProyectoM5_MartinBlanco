# Checklist de producción

Marcar cada punto al hacerlo.

## Antes del deploy
- [ ] Rotar la clave de la cuenta de servicio de Firebase (T01) y borrar la anterior.
- [ ] Bucket, política, CORS y usuario IAM según [aws-setup.md](aws-setup.md).
- [ ] Reglas e índices de Firestore publicados y en estado "Habilitado".
- [ ] `npm run lint`, `npm run test:coverage` y `npm run build` en verde.
- [ ] Revisar `npm audit`.
- [ ] Ningún secreto en el repositorio ni en `dist/`.

## Vercel
- [ ] Importar el repositorio (framework Vite, Node 24).
- [ ] Cargar las variables `VITE_FIREBASE_*`.
- [ ] Cargar `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`, `S3_BUCKET` y `FIREBASE_SERVICE_ACCOUNT`, sin prefijo `VITE_`.

## Después del deploy
- [ ] Firebase → Authentication → Settings → Dominios autorizados: agregar el dominio de Vercel.
- [ ] S3 → CORS: agregar el dominio de Vercel.
- [ ] Comprobar que la URL firmada use la región del bucket (Vercel también define `AWS_REGION`).

## Prueba en ventana privada
- [ ] Recargar una ruta interna (`/products`) no da 404.
- [ ] Registro, ingreso con email y con Google, salida.
- [ ] Filtrar, buscar, paginar y ver un detalle.
- [ ] Agregar al carrito, recargar, comprar y ver la orden.
- [ ] Como admin: crear un producto con imagen, editarlo, borrarlo y cambiar el estado de una orden.
- [ ] Como customer: `/admin` vuelve al inicio.
- [ ] Anotar la URL en el README.
