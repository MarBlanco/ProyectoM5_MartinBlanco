# T18: alta y edición de productos

## Qué se hizo y en qué orden
`createProduct` y `updateProduct`, validación, `AdminProductForm` para crear y editar, y tests.

## Cómo lo explica el profe
Lectura 7. Video 7: CRUD (m48) y formulario (m96).

## Líneas clave del código
- `useParams()`: con `id` edita, sin `id` crea.
- El servicio agrega `nameLower`, `category` y las fechas.
- La validación es una función pura aparte.

## Errores que aparecieron y cómo se resolvieron
Ninguno.

## Preguntas para repasar
1. ¿Por qué los números se guardan como texto en el formulario?
2. ¿Cómo se evita un precio negativo por fuera del formulario? (Con reglas; hoy solo el admin escribe.)
