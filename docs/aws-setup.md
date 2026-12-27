# Configuración de AWS S3

Pasos manuales, una sola vez. Los valores van en `.env.local` (nunca en el repo, nunca con prefijo `VITE_`).

## 1. Bucket
Crear un bucket en S3 y anotar el nombre y la región. En "Block public access" desactivar solo las dos opciones de políticas de bucket (las de ACL quedan activas).

## 2. Lectura pública de las imágenes
Permissions → Bucket policy (reemplazar `NOMBRE-DEL-BUCKET`):

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::NOMBRE-DEL-BUCKET/products/*"
    }
  ]
}
```

## 3. CORS
Permissions → CORS. Agregar el dominio de Vercel después del deploy.

```json
[
  {
    "AllowedOrigins": ["http://localhost:3000"],
    "AllowedMethods": ["PUT", "GET"],
    "AllowedHeaders": ["content-type"]
  }
]
```

## 4. Usuario IAM
Crear un usuario sin acceso a la consola, con esta política, y generar una access key:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "s3:PutObject",
      "Resource": "arn:aws:s3:::NOMBRE-DEL-BUCKET/products/*"
    }
  ]
}
```

## 5. Variables

| Variable | Valor |
|---|---|
| `AWS_ACCESS_KEY_ID` | De la access key del usuario IAM |
| `AWS_SECRET_ACCESS_KEY` | De la access key del usuario IAM |
| `AWS_REGION` | Región del bucket, en este proyecto `us-east-2` |
| `S3_BUCKET` | Nombre del bucket |
| `FIREBASE_SERVICE_ACCOUNT` | JSON de la cuenta de servicio de Firebase, en una sola línea |

Vercel define `AWS_REGION` en sus funciones según dónde corren y no deja cargarla a mano. Por eso el bucket está en `us-east-2` y `vercel.json` ejecuta las funciones en `cle1`, que es esa misma región. En local, `AWS_REGION=us-east-2` va en `.env.local`.

## 6. Probar en local
`npm run dev` no ejecuta la carpeta `api/`. Usar `npx vercel dev` (puerto 3000). En Windows hay que activar el modo de desarrollador.
