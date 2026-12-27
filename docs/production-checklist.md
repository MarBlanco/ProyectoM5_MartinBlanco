# Checklist de producción

Marcar cada punto al hacerlo.

## Antes del deploy
- [ ] Rotar la clave de la cuenta de servicio de Firebase (T01) y borrar la anterior.
- [x] Bucket, política, CORS y usuario IAM según [aws-setup.md](aws-setup.md).
- [ ] Reglas e índices de Firestore publicados y en estado "Habilitado".
- [ ] `npm run lint`, `npm run test:coverage` y `npm run build` en verde.
- [ ] Revisar `npm audit`.
- [ ] Ningún secreto en el repositorio ni en `dist/`.

## Vercel
- [x] Importar el repositorio (framework Vite, Node 24).
- [x] Cargar las variables `VITE_FIREBASE_*`.
- [x] Cargar `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `S3_BUCKET` y `FIREBASE_SERVICE_ACCOUNT`, sin prefijo `VITE_`. `AWS_REGION` la define Vercel.

## Después del deploy
- [x] Firebase → Authentication → Settings → Dominios autorizados: agregar el dominio de Vercel.
- [x] S3 → CORS: agregar el dominio de Vercel.
- [x] Comprobar que la URL firmada use la región del bucket (Vercel también define `AWS_REGION`).

## Prueba en ventana privada
- [ ] Recargar una ruta interna (`/products`) no da 404.
- [ ] Registro, ingreso con email y con Google, salida.
- [ ] Filtrar, buscar, paginar y ver un detalle.
- [ ] Agregar al carrito, recargar, comprar y ver la orden.
- [ ] Como admin: crear un producto con imagen, editarlo, borrarlo y cambiar el estado de una orden.
- [ ] Como customer: `/admin` vuelve al inicio.
- [x] Anotar la URL en el README.
